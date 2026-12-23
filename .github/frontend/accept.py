"""Check the exact built root before publication. Ship the transfer page separately from app bundles."""
from pathlib import Path
import json, re, shutil, sys

def check(condition,message):
    if not condition: raise ValueError(message)

def run():
    here=Path(__file__).resolve().parent
    cfg=json.loads((here/'checks.json').read_bytes())
    root=(Path(cfg['project'])/cfg['out']).resolve(strict=True)
    check(root.is_relative_to(Path.cwd()) and root!=Path.cwd(),'unexpected build path')
    home=(root/'index.html').read_text(encoding='utf8')
    check(cfg['title'] in home and 'https://'+cfg['host']+'/' in home,'unexpected application or canonical host')
    check(not re.search(r'<(?:img|source|video|audio|script)\b[^>]+https://[^/"]+\.netlify\.app/',home,re.I),'Netlify delivery left in homepage')
    for relative in cfg['required']:
        path=root/relative
        check(path.is_file() and path.stat().st_size>0,'missing '+relative)
    if cfg['transfer']:
        incoming=here/'move-saves'
        check(set(f.name for f in incoming.iterdir())=={'index.html','transfer.js'},'incomplete import page')
        for f in incoming.iterdir():
            dest=root/'move-saves'/f.name
            dest.parent.mkdir(exist_ok=True)
            if dest.exists(): check(dest.read_bytes()==f.read_bytes(),'conflicting import page')
            else: shutil.copyfile(f,dest)
    for f in root.rglob('*'):
        check(not f.is_symlink() and not any(i.startswith('.') for i in f.relative_to(root).parts),'unexpected hidden entry')
        check(f.suffix.lower() not in ('.pem','.key','.map','.env'),'unexpected output')
        if f.is_file(): check(f.stat().st_size<=64*1024**2,'oversized file')
    rules=root/'_redirects'
    if rules.exists():
        for rule in rules.read_text(encoding='utf8').splitlines():
            if not rule or rule.startswith('#'): continue
            src,dest,status=rule.split()
            check(src.startswith('/') and '..' not in src,'invalid route')
            if status=='200':
                check(dest.startswith('/') and '..' not in dest and (root/dest[1:]).is_file(),'invalid rewrite '+dest)
            else:
                check(status=='301' and re.fullmatch(r'https://drewwalsh-frontend-media\.t3\.tigrisfiles\.io/objects/[a-f0-9]{64}\.[a-z0-9]+',dest),'unexpected media redirect')
    print('Validated',cfg['host'])

if __name__=='__main__': run()
