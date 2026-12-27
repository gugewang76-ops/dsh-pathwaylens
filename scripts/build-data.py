"""Build PathwayLens reference sets from pinned releases (Python 3.10+, stdlib).

Only --fetch permits downloads. Data sources are kept separate from plugin files.
"""
import argparse
from collections import Counter, defaultdict
from functools import lru_cache
import gzip
import hashlib
import json
from pathlib import Path
import re
import tempfile
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
RAW = ROOT / "data-src"
IDENTITIES = ROOT / "ids" / "identities.tsv.gz"
IDENTITY_HASH = "a603cf6d4203edd4727f657b3665dd5c5e1468dc44bb22de41eb82526c6820b0"
REACTOME = "NCBI2Reactome_All_Levels.txt"
OBO = "go-basic.obo"
SPECIES = {"human": "Homo sapiens", "mouse": "Mus musculus"}
TAXID = {"human": "9606", "mouse": "10090"}
GAF = {"human": "HUMAN-uniprot.gaf.gz", "mouse": "MOUSE-mod.gaf.gz"}
WIKI = {s: "wikipathways-20261210-gmt-" + name.replace(" ", "_") + ".gmt"
        for s, name in SPECIES.items()}
GO_RELEASE = "https://release.geneontology.org/2026-08-05/"
DOI = "10.5281/zenodo.21844811"
WP_ARCHIVES = {"human": "25265151", "mouse": "25265156"}
WP_URLS = {s: f"https://zenodo.org/records/{n}/files/{WIKI[s]}" for s, n in WP_ARCHIVES.items()}
# The 20261210 published GMTs were generated with an internal 20261211 stamp.
PINS = {
    REACTOME: ("https://reactome.org/download/99/" + REACTOME,
               "09ab89374eaf19f5998f23c3c5fa02fffb89c231390ea5926c2a8867d3d04278"),
    OBO: (GO_RELEASE + "ontology/" + OBO,
          "b08d45b268b8c24ccb2513dbbbc7d4df9f6521c099b413f79eb31e06e0fa3bcc"),
    GAF["human"]: (GO_RELEASE + "annotations/gaf/" + GAF["human"],
                   "a0afba19dfb1f8fa996bc1bdcd61fd0c9bd4cf0d2bf2509d09ac86993c0e70a2"),
    GAF["mouse"]: (GO_RELEASE + "annotations/gaf/" + GAF["mouse"],
                   "6cbefce3a2efd9862f102a2732e923fde525c8fa59a3e5ce22e8178c3ebb0093"),
    WIKI["human"]: (WP_URLS["human"],
                    "1266d03c6e1ec2db52a36d06d82c3679b63482c1cfb4eafebf7ef2f16c478c18"),
    WIKI["mouse"]: (WP_URLS["mouse"],
                    "403ec8da939169137ca219286667e4393af169c5f9b4314383b1fea616bf3a24"),
}
ASPECTS = {"biological_process": "BP", "molecular_function": "MF", "cellular_component": "CC"}
ROOTS = {"GO:0008150", "GO:0003674", "GO:0005575"}


def require(value, msg):
    if not value:
        raise ValueError(msg)


def sha256(path):
    digest = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            digest.update(block)
    return digest.hexdigest()


def encode(value, pretty=False):
    options = {"indent": 2} if pretty else {"separators": (",", ":")}
    return (json.dumps(value, ensure_ascii=False, **options) + "\n").encode("utf-8")


def inputs(fetch):
    for name, (url, expected) in PINS.items():
        path = RAW / name
        if fetch and not path.exists():
            RAW.mkdir(exist_ok=True)
            print("Downloading", url, flush=True)
            with tempfile.TemporaryDirectory(dir=RAW) as tmp:
                tmpfile = Path(tmp) / name
                with urlopen(url, timeout=180) as response, tmpfile.open("wb") as handle:
                    for chunk in iter(lambda: response.read(1 << 20), b""):
                        handle.write(chunk)
                require(sha256(tmpfile) == expected, "Different source bytes: " + name)
                tmpfile.replace(path)
        require(path.is_file(), "Missing " + name + " in data-src. Restore the pinned input or run with --fetch.")
        require(sha256(path) == expected, "Check failed for " + name)


class Symbols:
    """Use unambiguous, species-specific IDs. No free-text or orthology joins."""
    def __init__(self, species):
        pref = "HGNC:" if species == "human" else "MGI:"
        self.by_id = {}
        self.official = set()
        self.entrez = {}
        self.uniprot = {}
        with gzip.open(IDENTITIES, "rt", encoding="utf-8") as f:
            for line in f:
                fields = line.rstrip("\r\n").split("\t")
                uid, gene = fields[:2]
                if not uid.startswith(pref):
                    continue
                self.by_id[uid] = gene
                self.official.add(gene)
                for target, col in ((self.entrez, 6), (self.uniprot, 8)):
                    for value in fields[col].split("|"):
                        if value and target.setdefault(value, gene) != gene:
                            target[value] = None

    def resolve_gaf(self, species, database, uid, symbol):
        if species == "mouse":
            return self.by_id.get(uid) if database == "MGI" else None
        if database == "UniProtKB" and uid in self.uniprot:
            return self.uniprot[uid]
        if database in ("UniProtKB", "RNAcentral") and symbol in self.official:
            return symbol
        return None


def read_reactome():
    rows = {name: {} for name in SPECIES.values()}
    with (RAW / REACTOME).open(encoding="utf-8") as fp:
        for row in fp:
            gene, term, _, name, evidence, organism = row.rstrip("\r\n").split("\t")
            if organism not in rows:
                continue
            name = name.strip()
            label, members = rows[organism].setdefault(term, (name, set()))
            require(label == name, "Reactome ID conflict: " + term)
            members.add(gene)
    return rows


def read_wiki(species):
    rows = {}
    with (RAW / WIKI[species]).open(encoding="utf-8") as fp:
        for row in fp:
            header, _, *genes = row.rstrip("\r\n").split("\t")
            name, version, term, organism = header.rsplit("%", 3)
            require(organism == SPECIES[species] and version == "WikiPathways_20261211", header)
            require(term not in rows and re.fullmatch(r"WP\d+", term), "Unexpected WikiPathways ID: " + term)
            rows[term] = (name.strip(), set(genes))
    return rows


def convert_entrez(rows, symbols, stats):
    all_ids = {gene for _, genes in rows.values() for gene in genes}
    mapped = {gene: symbols.entrez[gene] for gene in all_ids if symbols.entrez.get(gene)}
    result = {term: (name, {mapped[i] for i in ids if i in mapped})
              for term, (name, ids) in rows.items()}
    stats.update(sourceTerms=len(rows), sourceDistinctIDs=len(all_ids),
                 mappedDistinctIDs=len(mapped), emptyAfterMapping=sum(not genes for _, genes in result.values()))
    return result


def read_ontology():
    terms, alt = {}, {}
    for block in (RAW / OBO).read_text(encoding="utf-8").split("\n\n"):
        if not block.startswith("[Term]\n") or "\nis_obsolete: true" in block:
            continue
        attrs = defaultdict(list)
        for row in block.splitlines()[1:]:
            key, _, val = row.partition(": ")
            attrs[key].append(val)
        term = attrs["id"][0]
        aspect = ASPECTS[attrs["namespace"][0]]
        parents = {line.split()[0] for line in attrs["is_a"]}
        parents.update(line.split()[1] for line in attrs["relationship"] if line.startswith("part_of "))
        terms[term] = (attrs["name"][0], aspect, parents)
        for key in attrs["alt_id"]:
            alt[key] = term
    require(ROOTS <= terms.keys(), "Missing GO root")
    return terms, alt


def go_sets(species, symbols, terms, alt, stats):
    @lru_cache(maxsize=None)
    def ancestors(term):
        result = {term}
        _, aspect, parents = terms[term]
        for parent in parents:
            parent = alt.get(parent, parent)
            require(parent in terms and terms[parent][1] == aspect, "Invalid GO parent: " + parent)
            result.update(ancestors(parent))
        return result - ROOTS

    # Collapse duplicate references and overlapping evidence before propagating.
    direct, propagated = defaultdict(set), defaultdict(set)
    counters = Counter()
    with gzip.open(RAW / GAF[species], "rt", encoding="utf-8") as f:
        for row in f:
            if row.startswith("!"):
                continue
            r = row.rstrip("\r\n").split("\t")
            require(len(r) == 17, "Unexpected GAF row")
            if r[12].split("|")[0].split(":")[-1] != TAXID[species]:
                counters["differentTaxon"] += 1
                continue
            if "NOT" in r[3].split("|") or r[6] == "ND":
                counters["notOrND"] += 1
                continue
            term = alt.get(r[4], r[4])
            if term not in terms or term in ROOTS:
                counters["missingObsoleteOrRoot"] += 1
                continue
            symbol = symbols.resolve_gaf(species, *r[:3])
            if not symbol:
                counters["unresolvedOrNonGene"] += 1
                continue
            counters["usedRows"] += 1
            direct[term].add(symbol)
    for term, genes in direct.items():
        for ancestor in ancestors(term):
            propagated[ancestor].update(genes)
    stats.update(sorted(counters.items()))
    stats.update(directAssociations=sum(map(len, direct.values())), propagatedAssociations=sum(map(len, propagated.values())))
    return {aspect: {term: (terms[term][0], genes) for term, genes in propagated.items()
                     if terms[term][1] == aspect} for aspect in ASPECTS.values()}


def save(out, catalog, code, species, sets, name, version, url, license_code, **extra):
    key = code + "-" + species
    terms = [[term, title, sorted(genes)] for term, (title, genes) in sorted(sets.items()) if genes]
    universe = {gene for _, _, genes in terms for gene in genes}
    blob = encode(terms)
    path = out / (key + ".json.gz")
    with path.open("wb") as f, gzip.GzipFile(filename="", mode="wb", fileobj=f, mtime=0, compresslevel=7) as z:
        z.write(blob)
    catalog.append(dict(id=key, name=name, species=species, version=version, source=url,
                        terms=len(terms), genes=len(universe), license=license_code,
                        sha256=sha256(path), jsonSha256=hashlib.sha256(blob).hexdigest(), **extra))
    print(key, len(terms), "terms,", len(universe), "genes,", path.stat().st_size, "bytes", flush=True)


def build(out):
    catalog, stats = [], {}
    reactome = read_reactome()
    terms, alt = read_ontology()
    for species, latin in SPECIES.items():
        symbols = Symbols(species)
        stats[species] = {"reactome": {}, "wikipathways": {}, "go": {}}
        records = stats[species]
        r = convert_entrez(reactome[latin], symbols, records["reactome"])
        save(out, catalog, "reactome", species, r, "Reactome", "v99",
             "https://reactome.org/download-data/", "CC0-1.0",
             evidence="IEA" if species == "mouse" else "TAS, IEA")
        w = convert_entrez(read_wiki(species), symbols, records["wikipathways"])
        wp_doi = "10.5281/zenodo." + WP_ARCHIVES[species]
        save(out, catalog, "wikipathways", species, w, "WikiPathways", "2026-12-10",
             "https://doi.org/" + wp_doi, "CC0-1.0", doi=wp_doi)
        for aspect, genes in go_sets(species, symbols, terms, alt, records["go"]).items():
            save(out, catalog, "go-" + aspect.lower(), species, genes, "GO " + aspect, "2026-08-05",
                 "https://doi.org/" + DOI, "CC-BY-4.0", doi=DOI)
    provenance = dict(inputs=[dict(file=name, url=url, sha256=digest) for name, (url, digest) in PINS.items()],
                      identitiesSha256=IDENTITY_HASH, stats=stats)
    (out / "provenance.json").write_bytes(encode(provenance, pretty=True))
    (out / "catalog.json").write_bytes(encode(catalog, pretty=True))


def verify(folder):
    catalog = json.loads((folder / "catalog.json").read_bytes())
    provenance = json.loads((folder / "provenance.json").read_bytes())
    expected = {code + "-" + species for species in SPECIES
                for code in ("reactome", "wikipathways", "go-bp", "go-mf", "go-cc")}
    require(provenance["identitiesSha256"] == IDENTITY_HASH, "Identity snapshot mismatch")
    require({s["file"]: (s["url"], s["sha256"]) for s in provenance["inputs"]} == PINS, "Input pins mismatch")
    require(len(catalog) == len(expected) and {d["id"] for d in catalog} == expected, "Unexpected catalog")
    for species in SPECIES:
        symbols = Symbols(species)
        for meta in catalog:
            code = meta["id"]
            if not code.endswith("-" + species):
                continue
            path = folder / (code + ".json.gz")
            require(species == meta["species"] and sha256(path) == meta["sha256"], code)
            blob = gzip.decompress(path.read_bytes())
            require(hashlib.sha256(blob).hexdigest() == meta["jsonSha256"], "JSON mismatch: " + code)
            rows = json.loads(blob)
            ids = [row[0] for row in rows]
            require(len(rows) == meta["terms"] and len(rows) > 100 and ids == sorted(set(ids)), code)
            prefix = ("R-HSA-" if species == "human" else "R-MMU-") if code.startswith("reactome") else (
                "GO:" if code.startswith("go-") else "WP")
            universe = set()
            for term, name, genes in rows:
                require(term.startswith(prefix) and term not in ROOTS and name and genes and genes == sorted(set(genes)), term)
                universe.update(genes)
            require(len(universe) == meta["genes"] and universe <= symbols.official, "Symbols: " + code)
    print("Verified", len(catalog), "libraries,", sum(item["terms"] for item in catalog), "terms")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    actions = parser.add_mutually_exclusive_group()
    actions.add_argument("--fetch", action="store_true", help="fetch missing raw data with SHA-256 pins before rebuilding")
    actions.add_argument("--verify", action="store_true", help="verify packaged data without raw inputs or network access")
    opt = parser.parse_args()
    require(sha256(IDENTITIES) == IDENTITY_HASH, "Wrong identity table. See DATA.md.")
    if opt.verify:
        verify(DATA)
    else:
        inputs(opt.fetch)
        DATA.mkdir(exist_ok=True)
        with tempfile.TemporaryDirectory(dir=DATA.parent) as tmp:
            build(Path(tmp))
            verify(Path(tmp))
            for path in sorted(Path(tmp).iterdir(), key=lambda f: f.name == "catalog.json"):
                path.replace(DATA / path.name)
