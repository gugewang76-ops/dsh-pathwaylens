"""Optional independent cross-check, Python >=3.10 and SciPy >=1.11.

From the project root run: python test/reference.py
Only deterministic synthetic inputs are used. No network or files are needed.
"""
from itertools import combinations
from math import comb, fsum, log, log10
from pathlib import Path
import json
import random
import subprocess

import scipy
from scipy.stats import false_discovery_control, hypergeom


def javascript(payload):
    """Exercise public ESM functions in a clean Node process with JSON input."""
    source = """
      import {readFileSync} from 'node:fs'
      import {hypergeomLogP, ora, gsea, runningES} from './src/stats.js'
      const {tables, family, ranks, library, weights} = JSON.parse(readFileSync(0,'utf8'))
      const result = {
        tails: tables.map(t => hypergeomLogP(...t)),
        ora: ora(family).rows,
        gsea: weights.map(weight => {
          const config = {ranked:ranks, terms:library, weight, minSize:1, seed:147, permutations:10000}
          return gsea(config).rows.map(r => ({
            ...r,
            curve:runningES(ranks, library.find(t => t.id === r.id).genes, weight).points
          }))
        })
      }
      process.stdout.write(JSON.stringify(result))
    """
    return json.loads(subprocess.run(
        ["node", "--input-type=module", "--eval", source],
        cwd=Path(__file__).resolve().parents[1], input=json.dumps(payload),
        text=True, encoding="utf-8", check=True, stdout=subprocess.PIPE
    ).stdout)


def dense_walk(ranks, genes, exponent):
    """Scan all ranks, no bitsets, shortcuts, or calls into the JS implementation."""
    weights = {g: abs(v) ** exponent for g, v in ranks if g in genes}
    if not any(weights.values()):
        weights = dict.fromkeys(genes, 1)
    total = fsum(weights.values())
    penalty = 1 / (len(ranks) - len(genes))
    walk = [0.]
    for gene, _ in ranks:
        step = weights[gene] / total if gene in genes else -penalty
        walk.append(walk[-1] + step)
    es = max(walk) if max(walk) + min(walk) >= -1e-12 else min(walk)
    peak = next(i for i, x in enumerate(walk) if abs(es - x) <= 1e-12)
    region = ranks[:peak] if es > 0 else ranks[peak:]
    edge = [g for g, _ in region if g in genes]
    return es, peak, edge, walk


def validate_prerank(rows, ranks, library, weight):
    # Exhaustively enumerate the exact same-size null. Compare Monte Carlo
    # estimates against it, not against a second implementation of the RNG.
    walks = {t["id"]: dense_walk(ranks, t["genes"], weight) for t in library}
    nulls = {k: [walks[t["id"]][0] for t in library if len(t["genes"]) == k]
             for k in range(1, len(ranks))}
    max_walk = max_p = max_nes = max_sign = 0.
    assert len(rows) == len(library)
    for row in rows:
        es, peak, edge, dense = walks[row["id"]]
        assert (row["peak"], row["genes"]) == (peak, edge)
        assert abs(row["es"] - es) < 1e-12
        for (a, y0), (b, y1) in zip(row["curve"], row["curve"][1:]):
            for x in range(a, b + 1):
                estimated = y0 + (x - a) * (y1 - y0) / (b - a)
                max_walk = max(max_walk, abs(estimated - dense[x]))
        null = nulls[row["size"]]
        same = [abs(x) for x in null if es * x > 0]
        exact_p = sum(x >= abs(es) - 1e-12 for x in same) / len(same)
        exact_nes = es * len(same) / fsum(same)
        max_sign = max(max_sign, abs(row["sameSign"] / 10000 - len(same) / len(null)))
        max_p = max(max_p, abs(row["p"] - exact_p))
        max_nes = max(max_nes, abs(row["nes"] - exact_nes))
        assert row["p"] == (row["extreme"] + 1) / (row["sameSign"] + 1)
    max_q = check_bh(rows, [r["p"] for r in rows])
    print(f"Prerank weight {weight}, {len(rows)} subsets, max errors: "
          f"walk {max_walk:.3g}, sign fraction {max_sign:.4g}, p {max_p:.4g}, "
          f"NES {max_nes:.4g}, BH {max_q:.3g}")
    assert max_walk < 1e-12 and max_sign < 0.025 and max_p < 0.04 and max_nes < 0.045


def check_bh(rows, ps):
    expected = false_discovery_control(ps, method="bh")
    delta = max(abs(row["q"] - q) for row, q in zip(rows, expected))
    assert delta < 1e-12
    return delta


def main():
    print(f"SciPy {scipy.__version__}")
    rng = random.Random(20261227)
    tables = []
    for _ in range(500):
        N = rng.randint(20, 25000)
        K = rng.randint(1, min(N, 900))
        n = rng.randint(1, N)
        k = rng.randint(max(0, n + K - N), min(n, K))
        tables.append([N, K, n, k])
    universe = [f"G{i}" for i in range(1000)]
    family = {
        "genes": universe[:60],
        "background": universe,
        "terms": [{"id": str(i), "genes": rng.sample(universe, rng.randint(5, 150))}
                  for i in range(300)]
    }
    ranks = list(zip("ABCDEFGH", [7, 5, 3, 1, -2, -3, -5, -8]))
    library = [{"id": "".join(subset), "genes": subset}
               for k in range(1, len(ranks)) for subset in combinations("ABCDEFGH", k)]
    weights = [0, 1, 2]
    tables.append([10000, 500, 500, 500])
    result = javascript(dict(tables=tables, family=family, ranks=ranks,
                             library=library, weights=weights))
    maximum = 0.
    for lp, (N, K, n, k) in zip(result["tails"], tables):
        sf = hypergeom.sf(k - 1, N, K, n)
        expected = log(sf) if sf > 1e-280 else hypergeom.logsf(k - 1, N, K, n)
        maximum = max(maximum, abs(lp - expected))
    print(f"Hypergeometric {len(tables)} tables, max absolute log P error {maximum:.3g}")
    assert maximum < 1e-8
    # An independent exact integer check beyond the binary64 probability range.
    assert abs(log10(comb(10000, 500)) + result["tails"][-1] / log(10)) < 1e-9
    ps = []
    for r in result["ora"]:
        group = family["terms"][int(r["id"])]["genes"]
        hits = set(family["genes"]).intersection(group)
        assert set(r["genes"]) == hits
        ps.append(hypergeom.sf(len(hits) - 1, len(universe), len(group), len(family["genes"])))
    p_err = max(abs(r["p"] - p) for r, p in zip(result["ora"], ps))
    q_err = check_bh(result["ora"], ps)
    print(f"ORA {len(ps)} hypotheses, max absolute errors: p {p_err:.3g}, BH {q_err:.3g}")
    assert p_err < 1e-12
    for w, rows in zip(weights, result["gsea"]):
        validate_prerank(rows, ranks, library, w)
    print("All independent comparisons passed.")


if __name__ == "__main__":
    main()
