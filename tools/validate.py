"""Checks extraction integrity, not lesson readiness or app runtime behavior."""
from pathlib import Path
import json,hashlib,collections
R=Path(__file__).resolve().parents[1]
def read(p):return json.loads((R/p).read_text())
checks=[]
def check(name,condition,detail=''):
 checks.append({'check':name,'passed':bool(condition),'detail':detail})
manifest=read('reference/source-manifest.json')
check('All source snapshot SHA-256 hashes match',all(hashlib.sha256((R/'reference/source'/x['path']).read_bytes()).hexdigest()==x['sha256'] for x in manifest),str(len(manifest))+' source files')
raw=[]
for f in sorted((R/'reference/source/data').glob('*.js')):
 s=f.read_text();d=json.loads(s[s.index('=')+1:].strip().rstrip(';'));raw.append(d)
 check('Lossless raw unit '+d['unit_id'],d==read('content/raw-units/'+d['unit_id']+'.json'))
entities={k:read('content/normalized/'+k+'.json') for k in ['units','lessons','cards','activities','dialogues','dialogue-lines']}
expected={'units':14,'lessons':37,'cards':220,'activities':1320,'dialogues':37,'dialogue-lines':305}
for k,rows in entities.items():
 check('Expected count '+k,len(rows)==expected[k],str(len(rows)))
 check('Unique IDs '+k,len({x['id'] for x in rows})==len(rows))
lookup={k:{x['id']:x for x in rows} for k,rows in entities.items()}
check('Unit lesson links',all(l in lookup['lessons'] for u in entities['units'] for l in u['lessonIds']))
check('Lesson card links',all(c in lookup['cards'] and lookup['cards'][c]['lessonId']==l['id'] for l in entities['lessons'] for c in l['cardIds']))
check('Card activity links',all(a in lookup['activities'] and lookup['activities'][a]['cardId']==c['id'] for c in entities['cards'] for a in c['activityIds']))
check('Dialogue line links',all(l in lookup['dialogue-lines'] and lookup['dialogue-lines'][l]['dialogueId']==d['id'] for d in entities['dialogues'] for l in d['lineIds']))
check('All 220 card dialogue references valid',all(x['status']=='valid' for x in read('validation/dialogue-reference-check.json')))
originalCards={c['id']:c for u in raw for l in u['lessons'].values() for c in l['items']}
check('All original cards preserved exactly',all(c['raw']==originalCards[c['id']] for c in entities['cards']))
check('All original slide payloads preserved exactly',all(a['raw']==originalCards[a['cardId']]['slides'][a['ordinal']] for a in entities['activities']))
check('Concept checks normalized to usable choice shape',all(a.get('kind')=='choice' and len(a.get('options',[]))>=2 and any(o['correct'] for o in a['options']) for a in entities['activities'] if a['stage']=='concept_check'))
check('Missing drills remain explicitly unapproved',all(a['contentStatus']=='needs-authoring' and not a['practiceItems'] for a in entities['activities'] if a['stage']=='drill'))
const=read('validation/constant-extraction.json')
check('Locale and rule extraction had no unresolved errors',not const['errors'])
check('Six locale dictionaries present',all((R/'locales'/f'{l}.json').exists() for l in ['uz','en','ar','ru','id','zh']))
# All JSON artifacts must parse, including machine trace exports.
files=list(R.rglob('*.json'))
check('All JSON files parse',all(json.loads(f.read_text()) is not None for f in files),str(len(files))+' JSON files')
issues=list(__import__('csv').DictReader((R/'validation/content-issues.csv').open()))
report={'integrityPassed':all(c['passed'] for c in checks),'checks':checks,'knownContentIssueCounts':dict(collections.Counter(x['kind'] for x in issues)),'contentPublicationReady':False,'runtimeTested':False,'limits':['No runnable shell/config/media supplied','No original screenshots or live student data','No educational content approval','No future React Native implementation tested']}
(R/'validation/validation-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'integrityPassed':report['integrityPassed'],'checks':len(checks),'failed':[c for c in checks if not c['passed']],'contentPublicationReady':False},indent=2))
raise SystemExit(0 if report['integrityPassed'] else 1)
