#!/bin/bash
set -e
cd "$(dirname "$0")/.."
echo "== Build =="
npm run build >/tmp/memorial-build.log 2>&1 || { tail -30 /tmp/memorial-build.log; exit 1; }
echo "== Media count =="
echo "images: $(find assets/images -type f \( -name '*.jpg' -o -name '*.png' -o -name '*.jpeg' -o -name '*.webp' \) | wc -l | tr -d ' ')"
echo "videos: $(find assets/videos -name '*.mp4' | wc -l | tr -d ' ')"
echo "== Broken links in _site =="
python3 - <<'PY'
from pathlib import Path
import re
site=Path('_site')
bad=[]
for html in site.rglob('*.html'):
  t=html.read_text(errors='ignore')
  for m in re.findall(r'(?:src|poster|href)="(/assets/[^"#?]+)"', t):
    if not (site/m.lstrip('/')).exists():
      bad.append((str(html),m))
print('broken', len(bad))
for b in bad[:20]: print(b)
raise SystemExit(1 if bad else 0)
PY
echo "OK memorial verify"
