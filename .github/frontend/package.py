"""Called in a disposable hosted runner. No deployment credentials are used."""
from pathlib import Path
import hashlib, json, os, re, subprocess, sys
from shutil import copyfile

env = os.environ
def git(*args):
    return subprocess.check_output(['git', *args], timeout=30)

def check(value, message):
    if not value:
        raise ValueError(message)

def subdir(value):
    check(value == '.' or re.fullmatch(r'[\w.-]+(?:/[\w.-]+)*', value) and
          not any(p in ('..', '.git', '.') for p in value.split('/')), 'Unsafe directory')
    return value

def inputs():
    sha = env['GITHUB_SHA']
    check(git('rev-parse', 'HEAD').decode().strip() == sha and env['GITHUB_REF']=='refs/heads/master' and
          env['GITHUB_EVENT_NAME']=='push', 'A master push is required')
    ignore = [subdir(p) for p in env.get('BACKEND_ONLY','').split(',') if p]
    check(all(re.fullmatch(r'[a-zA-Z0-9_-]+',p) for p in ignore),'Only top-level backend folders may be excluded')
    d = hashlib.sha256()
    for row in git('ls-tree','-z',sha).split(b'\0'):
        if row:
            mode,name = row.split(b'\t',1)
            if mode.startswith(b'040000 tree ') and name.decode() in ignore:
                continue
            d.update(row+b'\0')
    return d.hexdigest()

def mode():
    before=env.get('BEFORE','')
    if not env.get('BACKEND_ONLY') or not re.fullmatch('[0-9a-f]{40}',before) or before=='0'*40:
        return 'build'
    if git('rev-list','--parents','-1','HEAD').decode().split()[1:2] != [before]:
        return 'build'
    ignored=set(env['BACKEND_ONLY'].split(','))
    diff=git('diff','--name-only','-z','--no-renames',before,'HEAD').decode().split('\0')
    return 'reuse' if all('/' in p and p.split('/')[0] in ignored for p in diff if p) else 'build'

def package():
    root=Path('frontend-package')
    root.mkdir()
    action=mode()
    data={'version':1,'repo':env['GITHUB_REPOSITORY'],'site':env['SITE'],'sha':env['GITHUB_SHA'],
          'run':int(env['GITHUB_RUN_ID']),'attempt':int(env['GITHUB_RUN_ATTEMPT']),
          'inputs':inputs(),'mode':action,'output':subdir(env['OUTPUT']),'project':subdir(env['PROJECT'])}
    if action=='build':
        base=Path(data['project']).resolve(strict=True)
        dest=(base/data['output']).resolve(strict=True)
        check(dest.is_relative_to(base) and base.is_relative_to(Path.cwd()) and dest!=base,'Invalid public root')
        for p in dest.rglob('*'):
            rel=p.relative_to(dest)
            check(not p.is_symlink() and not any(i.startswith('.') for i in rel.parts),'Hidden file or symlink')
            if p.is_dir():
                continue
            check(p.is_file() and p.suffix.lower() not in ('.pem','.key','.map') and
                  rel.as_posix()!='version.json', 'Private or reserved file')
            out=root/'public'/rel
            out.parent.mkdir(exist_ok=True,parents=True)
            copyfile(p,out)
        check((root/'public/index.html').is_file(),'Missing index.html')
        if env.get('RENDER')=='vue':
            entry=base/'build/render.mjs'
            check(entry.is_file() and not entry.is_symlink() and entry.resolve().is_relative_to(base),'Missing bundled renderer')
            copyfile(entry,root/'render.mjs')
    (root/'release.json').write_text(json.dumps(data,sort_keys=True)+'\n')

if __name__=='__main__':
    if sys.argv[1:] == ['mode']:
        inputs()
        print(mode())
    elif sys.argv[1:] == ['package']:
        package()
    else:
        raise SystemExit('Expected mode or package')
