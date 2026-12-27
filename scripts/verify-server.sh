#!/usr/bin/env bash
# Install an offline release into PathwayLens's own DSH profile. No model account needed.
set -euo pipefail
umask 077
project="$(cd "$(dirname "$0")/.." && pwd -P)"
work="${PATHWAYLENS_WORKSPACE:-$HOME/workspace/dsh-pathwaylens}"
runtime="$work/runtime-0.3.0-rc.5"
node_bin="$work/node-distribution/node-v24.22.3-linux-x64/bin"
dsh="$runtime/node_modules/.bin/dsh"
version="$(python3 -I -c 'import json, sys; print(json.load(open(sys.argv[1], encoding="utf8"))["version"])' "$project/package.json")"
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+([-+][0-9a-zA-Z.+-]+)?$ ]] || { echo 'Invalid package version' >&2; exit 1; }
# Keep earlier release profiles available for comparison.
profile="${PATHWAYLENS_PROFILE:-pathwaylens-linux-${version//[^a-zA-Z0-9-]/-}}"
[[ "$profile" =~ ^[A-Za-z0-9][A-Za-z0-9._-]*$ ]] || { echo 'Invalid QA profile name' >&2; exit 1; }
release="${PATHWAYLENS_RELEASE:-$project/build/PathwayLens-$version}"
package="dsh-pathwaylens-$version.tgz"
test -f "$release/$package"
test -x "$node_bin/node"
test -x "$dsh"
mkdir -p "$work"/{linux-qa,dsh-home,runtime-tmp,runtime-home/{config,cache},runtime-npm-cache}
run_dir="$(mktemp -d "$work/linux-qa/check.XXXXXXXX")"
printf 'PathwayLens %s Linux verification · %s\nEvidence: %s\n' "$version" "$(date -Is)" "$run_dir"

isolated() {
  env -i PATH="$node_bin:/usr/local/bin:/usr/bin:/bin" LANG=C.UTF-8 TZ=Asia/Shanghai \
    HOME="$work/runtime-home" DSH_HOME="$work/dsh-home" TMPDIR="$work/runtime-tmp" \
    PATHWAYLENS_RUNTIME="$runtime" PATHWAYLENS_PROFILE="$profile" \
    XDG_CONFIG_HOME="$work/runtime-home/config" XDG_CACHE_HOME="$work/runtime-home/cache" \
    npm_config_offline=true npm_config_update_notifier=false npm_config_cache="$work/runtime-npm-cache" \
    "$@"
}

# A new build may reuse its version during development. Keep each tarball under
# its digest, so a cached file: spec can never silently stand for another build.
hash="$(sha256sum "$release/$package" | cut -d' ' -f1)"
if [[ -f "$release/SHA256SUMS" ]]; then
  expected="$(awk -v p="$package" '$2 == p || $2 == "./"p || $2 == "*"p {print $1}' "$release/SHA256SUMS")"
  [[ "${expected,,}" == "$hash" ]] || { echo "Release checksum missing or inconsistent" >&2; exit 1; }
fi
store="$work/packages/$hash"
mkdir -p "$store"
if [[ ! -e "$store/$package" ]]; then cp "$release/$package" "$store/$package"; fi
printf '%s  %s\n' "$hash" "$store/$package" | sha256sum -c -
cd "$run_dir"
test "$(isolated node --version)" = v24.22.3
isolated node --version
isolated "$dsh" --version

isolated python3 - "$store/$package" <<'PY'
import csv, hashlib, json, sys, tarfile, zipfile
from pathlib import Path, PurePosixPath

archive = Path(sys.argv[1])
files = {}
manifest = {}
with tarfile.open(archive, 'r:gz') as tgz:
    for item in tgz:
        if item.isdir():
            continue
        parts = PurePosixPath(item.name).parts
        assert item.isfile() and len(parts) > 1 and parts[0] == 'package' and '..' not in parts
        path = '/'.join(parts[1:])
        assert path not in files
        contents = tgz.extractfile(item).read()
        files[path] = hashlib.sha256(contents).hexdigest()
        if path == 'package.json':
            manifest = json.loads(contents)
assert {'package.json', 'index.js', 'cordis.patch.yml', 'lib/client.js'} <= files.keys()
assert manifest['name'] == 'dsh-pathwaylens'
assert archive.name == f"{manifest['name']}-{manifest['version']}.tgz", 'Archive and manifest disagree'
Path('payload.json').write_text(json.dumps(dict(
    sha256=hashlib.sha256(archive.read_bytes()).hexdigest(), files=files, version=manifest['version']
), indent=2) + '\n', encoding='utf8')

# Minimal, independent Office Open XML fixtures. All identifiers and scores
# below are literal synthetic values, with no formulas or external links.
query = 'CDK1 CCNB1 CCNB2 CDC20 MKI67 BUB1 AURKA AURKB PLK1 TOP2A'.split()
genes = query + ('BRCA1 TP53 PTEN MDM2 CDKN1A MYC PCNA BAX ACTB ACAT2 '
                 'ACACA FASN SCD ACLY GAPDH LDHA HK1 GPI ENO1 ALDOA '
                 'PFKP PGK1 PKM TPI1 PFKL G6PD GYS1 GSK3B PGM1 HK2').split()
assert len(set(genes)) == len(genes) == 40
ns = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
pkg = 'http://schemas.openxmlformats.org/package/2006'
ctype = 'application/vnd.openxmlformats-officedocument.spreadsheetml.'
def relationships(kind, target):
    return (f'<Relationships xmlns="{pkg}/relationships"><Relationship Id="rId1" '
            f'Type="{rel}/{kind}" Target="{target}"/></Relationships>')
def fixture(name, rows):
    with open(name + '.csv', 'w', newline='', encoding='utf8') as stream:
        csv.writer(stream).writerows(rows)
    sheet = []
    for i, row in enumerate(rows, 1):
        cells = []
        for col, value in zip('ABC', row):
            if isinstance(value, (int, float)):
                cells.append(f'<c r="{col}{i}"><v>{value}</v></c>')
            else:
                cells.append(f'<c r="{col}{i}" t="inlineStr"><is><t>{value}</t></is></c>')
        sheet.append(f'<row r="{i}">{"".join(cells)}</row>')
    with zipfile.ZipFile(name + '.xlsx', 'w', zipfile.ZIP_DEFLATED) as xlsx:
        xlsx.writestr('[Content_Types].xml',
            f'<Types xmlns="{pkg}/content-types"><Default Extension="rels" '
            'ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
            '<Default Extension="xml" ContentType="application/xml"/>'
            f'<Override PartName="/xl/workbook.xml" ContentType="{ctype}sheet.main+xml"/>'
            f'<Override PartName="/xl/worksheets/sheet1.xml" ContentType="{ctype}worksheet+xml"/></Types>')
        xlsx.writestr('_rels/.rels', relationships('officeDocument', 'xl/workbook.xml'))
        xlsx.writestr('xl/_rels/workbook.xml.rels', relationships('worksheet', 'worksheets/sheet1.xml'))
        xlsx.writestr('xl/workbook.xml', f'<workbook xmlns="{ns}" xmlns:r="{rel}"><sheets>'
                      '<sheet name="Input" sheetId="1" r:id="rId1"/></sheets></workbook>')
        xlsx.writestr('xl/worksheets/sheet1.xml',
                      f'<worksheet xmlns="{ns}"><sheetData>{"".join(sheet)}</sheetData></worksheet>')
fixture('ora', [['gene']] + [[g] for g in query])
fixture('ranked', [['gene', 'score']] + [[g, 39 - i * 2] for i, g in enumerate(genes)])
# Up and down hits, tested background and one untested row with missing padj.
de = [['gene', 'log2FoldChange', 'padj']]
for i, gene in enumerate(genes):
    effect, padj = (2.5, 0.002) if i < 10 else (-2.5, 0.002) if i < 20 else (0.25, 0.6)
    de.append([gene, effect, 'NA' if i == 39 else padj])
fixture('de', de)
PY

instance="$work/dsh-home/profiles/$profile"
if [[ ! -e "$instance/package.json" ]]; then
  isolated "$dsh" --profile "$profile" --from-default-profile headless --dump-config >/dev/null
fi
if [[ ! -e "$instance/node_modules/dsh-pathwaylens" || ! -f "$instance/.pathwaylens-installed" ||
      "$(cat "$instance/.pathwaylens-installed" 2>/dev/null || true)" != "$hash" || "${1:-}" == --reinstall ]]; then
  isolated "$dsh" plugin --profile "$profile" add --offline "$store/$package"
fi
isolated "$dsh" --profile "$profile" --dump-config | grep -F dsh-pathwaylens >/dev/null
isolated node "$project/scripts/host-test.mjs"

isolated python3 - <<'PY'
import hashlib, json, math, zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

receipt = json.loads(Path('host.json').read_bytes())
print('Host', receipt['hostVersion'], receipt['profile'], '·', receipt['plugin'], receipt['version'])
print('Skill', receipt['skill'], '· tools', ', '.join(receipt['registered']))
print('Verified packaged files:', receipt['payloadFiles'])
for method in ['ora', 'de', 'gsea']:
    result = receipt[method]
    meta, top = result['meta'], result['top']
    print(method, 'tested', meta['tested'], 'top', top[0]['id'], 'q', top[0]['q'])
    workbook = Path(result['path'])
    svg = Path(result['plot'])
    assert hashlib.sha256(svg.read_bytes()).hexdigest() == result['plotSha256']
    assert ET.parse(svg).getroot().tag == '{http://www.w3.org/2000/svg}svg'
    assert hashlib.sha256(workbook.read_bytes()).hexdigest() == result['sha256']
    with zipfile.ZipFile(workbook) as book:
        assert book.testzip() is None and 'xl/workbook.xml' in book.namelist()
        sheets, found = 0, False
        for name in book.namelist():
            if name.endswith(('.xml', '.rels')):
                root = ET.fromstring(book.read(name))
                if name.startswith('xl/worksheets/') and name.endswith('.xml'):
                    sheets += 1
                if name.startswith('xl/worksheets/') or name == 'xl/sharedStrings.xml':
                    found |= any(top[0]['id'] in t for t in root.itertext())
        assert sheets > 0 and found, 'First result missing from workbook'
        print('Workbook', workbook, '· sheets', sheets)
    if method in ('ora', 'de'):
        N, n = meta['N'], meta['n']
        for row in top:
            K, k = row['size'], row['hits']
            total = sum(math.comb(K, x) * math.comb(N - K, n - x) for x in range(k, min(n, K) + 1))
            assert math.isclose(total / math.comb(N, n), row['p'], rel_tol=1e-10)
        print('Independent hypergeometric checks:', len(top))
PY
sha256sum host.json payload.json *.csv *.xlsx *.svg > SHA256SUMS
sha256sum -c SHA256SUMS
printf '%s\n' "$hash" > "$instance/.pathwaylens-installed"
echo "Linux DSH host verification passed · $run_dir"
