from pathlib import Path
import json,collections,re,csv
R=Path(__file__).resolve().parents[1]
def load(p):return json.loads((R/p).read_text())
def dump(p,x):(R/p).write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n')
units=load('content/normalized/units.json');lessons=load('content/normalized/lessons.json');cards=load('content/normalized/cards.json');acts=load('content/normalized/activities.json');dls=load('content/normalized/dialogues.json');lines=load('content/normalized/dialogue-lines.json')
# Complete readable content register. Machine exports remain authoritative originals.
out=['# Curriculum and teaching-content handbook','','Every imported lesson, dialogue, target, and activity is listed below. Text is preserved as supplied; no pedagogical repairs are silently authored. Exact original fields are in raw-unit JSON. “UZ” is the source field label and does not guarantee the value is translated.','']
for u in units:
 out+=['## '+u['id']+' — '+u['title']['en'],'','Grammar focus: '+str(u['grammarFocus']),'']
 for l in [x for x in lessons if x['unitId']==u['id']]:
  out+=['### '+l['id']+' — '+l['title']['en'],'','Grammar target: '+str(l['grammarTarget']),'']
  for d in [x for x in dls if x['id'] in l['dialogueIds']]:
   out+=['#### Dialogue '+d['id'],'','Setting: '+d['setting'],'','Context: '+json.dumps(d['context'],ensure_ascii=False),'']
   for line in [x for x in lines if x['dialogueId']==d['id']]:
    out += [f"- **{line['index']}. {line['speaker']}** — {line['text']['en']}",f"  - UZ: {line['text'].get('uz','')}",f"  - Mirror: {line.get('mirror')}",f"  - Audio ID: {line.get('audioRef')}"]
   out+=['']
  for c in [x for x in cards if x['lessonId']==l['id']]:
   out+=['#### Target '+c['id'],'',c['text']['en']+' — '+c['text'].get('uz',''),'','Dialogue reference: '+json.dumps(c['dialogueRef'],ensure_ascii=False),'']
   for a in [x for x in acts if x['cardId']==c['id']]:
    out+=['**'+a['stage']+'**','', '```json',json.dumps(a['raw'],ensure_ascii=False,indent=2),'```','']
(R/'content/curriculum-handbook.md').write_text('\n'.join(out)+'\n')
# Source-addressable assets/media register, no invented media resolution.
media=[]
def walk(v,path,unit):
 if isinstance(v,dict):
  for k,x in v.items():
   if isinstance(x,str) and re.search('audio|image|mascot|font',k,re.I):media.append({'unitId':unit,'fieldPath':path+'.'+k,'value':x,'fileAvailability':'not-supplied' if x else 'empty'})
   walk(x,path+'.'+k,unit)
 elif isinstance(v,list):
  for j,x in enumerate(v):walk(x,path+f'[{j}]',unit)
for f in sorted((R/'content/raw-units').glob('*.json')):walk(json.loads(f.read_text()),f.stem,f.stem)
dump('design/content-media-register.json',media)
base=load('locales/uz.json');coverage={}
for lc in ['uz','en','ar','ru','id','zh']:
 d=load('locales/'+lc+'.json');coverage[lc]={'keys':len(d),'missingComparedToUz':sorted(set(base)-set(d)),'extraComparedToUz':sorted(set(d)-set(base)),'note':'Key presence only; no semantic quality guarantee'}
dump('validation/locale-coverage.json',coverage)
# Resolve source token aliases for portable reference; keep source originals separately.
blocks=load('design/css-token-blocks.json');themes={}
for b in blocks:
 if b['source']=='src/styles/tokens.css' and b['selector'] in [':root','html.dark']:themes[b['selector']]=b['variables']
def resolve(k,vals,seen=None):
 seen=set() if seen is None else seen
 if k in seen:return vals.get(k)
 seen.add(k);v=vals.get(k)
 if not isinstance(v,str):return v
 return re.sub(r'var\((--[\w-]+)\)',lambda m: str(resolve(m[1],vals,seen.copy()) or m[0]),v)
resolved={}
for key in [':root','html.dark']:
 vals={**themes.get(':root',{}),**(themes.get(key,{}) if key!=':root' else {})};resolved['light' if key==':root' else 'dark']={k:resolve(k,vals) for k in vals}
dump('design/resolved-token-reference.json',{'status':'extracted-reference-not-approved-native-theme','themes':resolved,'note':'CSS lengths, shadows, curves, gradients and fonts require explicit RN mapping; do not paste CSS strings as native style values.'})
# Machine-readable routing and policy ledger.
dump('engineering/flow-model.json',{'schemaVersion':'proposed-v1','target':'React Native + TypeScript + Expo','legacyLessonOrder':['intro','quick_recall','bridge_card','grammar_tool','vocab','dialogue','done'],'legacyCardOrder':['presentation','concept_check','discovery','drill','production','personalization'],'proposedRootScreens':['onboarding','home','lesson','review','settings','teacher','classes'],'evidenceKinds':['viewed','practiced','assisted','independent','retained','legacyPracticed'],'completionGuards':['not teacherPreview','valid required assessment plan','all required tasks resolved','coreScorePct >= configured threshold','independent exit evidence','completion transaction not previously committed'],'transitionsAreProposals':True})
dump('pedagogy/rule-ledger.json',{'sourceValues':{'presentationViewMs':3000,'choicePoints':10,'legacyDiscoveryChoicePoints':5,'drillPoints':8,'productionPoints':15,'personalizationPoints':10,'quickRecallPerItem':3,'lineReproductionPoints':8,'pressurePerLinePoints':5,'listeningPoints':5,'finalReviewMaxPoints':10,'finalReviewAssistedPoints':3,'pressureCueMs':800,'pressureDeadlineMs':2000,'pressureMaxRetries':2,'fuzzyThreshold':0.85,'passThresholdPct':60,'microReviewEveryNewCards':3,'xpTiers':[{'minPct':90,'xp':100},{'minPct':75,'xp':75},{'minPct':60,'xp':50},{'minPct':0,'xp':25}],'bonusEligibilityPct':40,'bonusProbability':0.33},'proposedCorrections':['No awards from render or content-free stage','Core and optional points separated','Assistance tagged before reveal','Pass and reward commit once','Protected grammar tokens checked before similarity','Local learner-day timezone policy','Resume exact activity and mode'],'approvedForImplementation':False})
print('Content handbook and machine registers generated.')
