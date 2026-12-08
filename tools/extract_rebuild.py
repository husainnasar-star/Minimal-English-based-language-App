from pathlib import Path
import json,re,hashlib,shutil,csv,collections
import os
ROOT=Path(__file__).resolve().parents[1]
SRC=Path(os.environ.get('LANGUAGE_APP_SOURCE', str(ROOT/'reference/source')))
# Set LANGUAGE_APP_SOURCE to import another source copy; default uses preserved snapshot.
for d in ['content/raw-units','content/normalized','design','pedagogy','spec','engineering','reference/source','tools','validation','locales']: (ROOT/d).mkdir(parents=True,exist_ok=True)
def dump(rel,data):
 p=ROOT/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
def table(rel,rows):
 if not rows:return
 with (ROOT/rel).open('w',newline='') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
manifest=[]
for f in sorted(SRC.rglob('*')):
 if f.is_file():
  rel=f.relative_to(SRC); dest=ROOT/'reference/source'/rel;dest.parent.mkdir(parents=True,exist_ok=True);
  if f.resolve()!=dest.resolve():shutil.copy2(f,dest)
  manifest.append({'path':str(rel),'bytes':f.stat().st_size,'sha256':hashlib.sha256(f.read_bytes()).hexdigest()})
dump('reference/source-manifest.json',manifest)
units=[];lessons=[];cards=[];dialogues=[];lines=[];activities=[];issues=[];lexicon=[];raw=[]
def issue(kind,eid,detail,source):issues.append({'kind':kind,'entityId':eid,'detail':detail,'source':source})
for f in sorted((SRC/'data').glob('*.js')):
 s=f.read_text();d=json.loads(s[s.index('=')+1:].strip().rstrip(';'));raw.append(d);uid=d['unit_id'];source='src/data/'+f.name
 dump('content/raw-units/'+uid+'.json',d)
 units.append({'id':uid,'title':{'en':d.get('unit_title','')},'grammarFocus':d.get('grammar_focus'),'scalabilityLevel':d.get('scalability_level'),'lessonIds':list(d['lessons']),'dialogueIds':list(d.get('dialogues',{})),'mission':d.get('mission'),'contrastiveTurns':d.get('contrastive_turns',[]),'recycling':d.get('recycling'),'source':source,'contentStatus':'imported-needs-review'})
 if not d.get('bridge_card'):issue('missing_optional_bridge',uid,'No authored bridge card; do not fabricate it.',source)
 if not d.get('grammar_tool'):issue('missing_optional_grammar_tool',uid,'No authored grammar tool; skip until authored.',source)
 for did,dl in d.get('dialogues',{}).items():
  dialogues.append({'id':did,'unitId':uid,'title':dl.get('title',''),'setting':dl.get('setting',''),'characters':dl.get('characters',[]),'context':dl.get('wsww',{}),'lineIds':[f'{did}:line:{j}' for j in range(len(dl.get('lines',[])))],'source':source})
  for j,line in enumerate(dl.get('lines',[])):
   lid=f'{did}:line:{j}'
   lines.append({'id':lid,'dialogueId':did,'index':j,'speaker':line.get('speaker',''),'text':{'en':line.get('line',''),'uz':line.get('line_uz',''),**{k[5:]:v for k,v in line.items() if k.startswith('line_') and k!='line_uz'}},'mirror':line.get('mirror'),'targets':line.get('target',[]),'masteryKey':line.get('mastery_key'),'audioRef':line.get('audio_id'),'raw':line})
   if not line.get('target'):issue('empty_dialogue_targets',lid,'Review generation cannot rely on this target array.',source)
 for lessonid,le in d['lessons'].items():
  items=le.get('items',[])
  lessons.append({'id':lessonid,'unitId':uid,'title':{'en':le.get('title',''),'uz':le.get('title_uz','')},'grammarTarget':le.get('grammar_target'),'function':{'en':le.get('function_en',''),'uz':le.get('function_uz','')},'cardIds':[i['id'] for i in items],'dialogueIds':le.get('source_dialogues',[]),'flowModel':le.get('flow_model'),'grammarCoverage':le.get('grammar_coverage'),'recyclingStats':le.get('recycling_stats'),'source':source})
  for card in items:
   cid=card['id'];phases={};aids=[]
   for j,slide in enumerate(card.get('slides',[])):
    stage=slide.get('type') if slide.get('type') in ['concept_check','discovery','drill_list','personalization'] else slide.get('phase');stage='drill' if stage=='drill_list' else stage
    aid=f'{cid}:{stage}';aids.append(aid)
    a={'id':aid,'cardId':cid,'lessonId':lessonid,'stage':stage,'ordinal':j,'source':source,'raw':slide,'contentStatus':'imported-needs-review'}
    if stage=='presentation':a.update(prompt={'uz':slide.get('uz_context','')},model=slide.get('en_canonical',''),mirror=slide.get('uz_mirror_answer'),hybrid=slide.get('hybrid_answer'),scaffold=slide.get('syntax_scaffold'),audioRef=slide.get('audio'))
    elif stage=='concept_check':
     ex=slide.get('exercise',{});ed=ex.get('data',ex);opts=ed.get('options',[]) if isinstance(ed,dict) else []
     a.update(kind='choice' if ex.get('type')=='mcq' else ex.get('type'),legacyKind=ex.get('type'),prompt=ed.get('sentence','') if isinstance(ed,dict) else '',instruction=slide.get('instruction',''),options=[{'id':str(o.get('value',k)),'label':o.get('label',''),'correct':bool(o.get('correct'))} for k,o in enumerate(opts)])
     if ex.get('type')=='mcq':issue('legacy_renderer_mismatch',aid,'Normalized mcq to choice and unwrapped exercise.data; original preserved.',source)
    elif stage=='discovery':a.update(prompt=slide.get('why_prompt',slide.get('instruction','')),sentence=slide.get('sentence'),highlightTokens=slide.get('highlight_tokens',[]),grammarToken=slide.get('grammar_token'),formFocus=slide.get('form_focus'),explanation={'uz':slide.get('explanation_uz','')},miniRule=slide.get('mini_rule'),options=slide.get('options',[]))
    elif stage=='drill':
     examples=slide.get('en_examples',[]);a.update(anchors=[x for x in examples if x.get('is_anchor')],practiceItems=[x for x in examples if not x.get('is_anchor')]);a['contentStatus']='needs-authoring' if not a['practiceItems'] else 'imported-needs-review'
     if not a['practiceItems']:issue('empty_drill',aid,'Only reference anchor(s); no scored drill until authored.',source)
    elif stage=='production':a.update(prompt={'uz':slide.get('uz_prompt',slide.get('prompt_uz',''))},model=slide.get('model_answer',slide.get('model_sentence','')),acceptedAnswers=slide.get('accepted_answers',[]),hints=slide.get('hints',[]),trap=slide.get('trap'),success=slide.get('on_success'))
    elif stage=='personalization':a.update(prompt={'uz':slide.get('uz_prompt',slide.get('prompt_uz',''))},focusPattern=slide.get('focus_pattern',slide.get('model_frame','')),acceptedPatterns=slide.get('accepted_patterns',[]),success=slide.get('on_success'),failureMessage=slide.get('fail_msg'))
    activities.append(a)
   cards.append({'id':cid,'unitId':uid,'lessonId':lessonid,'headword':card.get('headword',card.get('en','')),'chunk':card.get('chunk',card.get('en','')),'text':{'en':card.get('en',''),'uz':card.get('uz','')},'pos':card.get('pos'),'category':card.get('category'),'priority':card.get('priority'),'type':card.get('type'),'introducedIn':card.get('introduced_in'),'tags':card.get('tags',[]),'dialogueRef':card.get('dialogue_ref'),'grammarTable':card.get('grammar_table'),'activityIds':aids,'source':source,'raw':card})
   lexicon.append({'unitId':uid,'lessonId':lessonid,'cardId':cid,'en':card.get('en',''),'uz':card.get('uz',''),'pos':card.get('pos','')})
 for st in (d.get('mission') or {}).get('stages',[]):
  for key in ['dialogue_id','pressure_id']:
   ref=st.get(key)
   if ref and ref not in d.get('dialogues',{}):issue('unresolved_mission_'+key,uid,ref,source)
 ref=(d.get('mission') or {}).get('mastery_dialogue_id')
 if ref and ref not in d.get('dialogues',{}):issue('unresolved_mastery_dialogue',uid,ref,source)
for name,obj in [('units',units),('lessons',lessons),('cards',cards),('dialogues',dialogues),('dialogue-lines',lines),('activities',activities)]:dump('content/normalized/'+name+'.json',obj)
table('content/lexicon.csv',lexicon);table('validation/content-issues.csv',issues)
# Cross-reference card dialogue links without guessing repairs.
refs=[];known={x['id']:x for x in dialogues}
for c in cards:
 r=c.get('dialogueRef') or {};did=r.get('dialogue_id');idx=r.get('line_index');status='unlinked'
 if did is not None:
  status='valid' if did in known and isinstance(idx,int) and 0<=idx<len(known[did]['lineIds']) else 'invalid'
 refs.append({'cardId':c['id'],'dialogueId':did,'lineIndex':idx,'status':status})
dump('validation/dialogue-reference-check.json',refs)
# Static trace maps. These are evidence, not inferred runtime coverage.
transitions=[];events=[];storage=[];assets=[];functions=[]
for f in sorted(SRC.rglob('*.js')):
 if 'data' in f.relative_to(SRC).parts:continue
 txt=f.read_text();rel='src/'+str(f.relative_to(SRC))
 for i,line in enumerate(txt.splitlines(),1):
  for kind,pattern,rows in [
   ('navigation',r'(?:transitionToTile|setState|goToTile)\(([^\n]+)',transitions),
   ('event',r'(?:CustomEvent|addEventListener|dispatchEvent)\([^\n]+',events),
   ('storage',r'(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem|clear)\([^\n]*',storage),
   ('asset',r'''(?:["'`])([^"'`\n]*\.(?:png|jpg|jpeg|webp|svg|mp3|wav|ogg|woff2?))''',assets)]:
   for m in re.finditer(pattern,line):rows.append({'source':rel,'line':i,'expression':m.group(0)})
  m=re.match(r'\s*(?:export\s+(?:default\s+)?)?(?:async\s+)?function\s+([\w$]+)\s*\(',line)
  if m:functions.append({'source':rel,'line':i,'function':m[1]})
for name,rows in [('navigation-trace',transitions),('event-trace',events),('storage-trace',storage),('asset-reference-trace',assets),('function-trace',functions)]:dump('engineering/'+name+'.json',rows)
# CSS variable blocks preserve selectors and values; do not pretend CSS is directly portable to RN.
blocks=[]
for f in sorted((SRC/'styles').rglob('*.css')):
 text=f.read_text();text=re.sub(r'/\*.*?\*/','',text,flags=re.S)
 for m in re.finditer(r'([^{}]+)\{([^{}]*)\}',text):
  variables=dict(re.findall(r'(--[\w-]+)\s*:\s*([^;]+);',m[2]))
  if variables:blocks.append({'source':'src/'+str(f.relative_to(SRC)),'selector':m[1].strip(),'variables':{k:v.strip() for k,v in variables.items()}})
dump('design/css-token-blocks.json',blocks)
summary={'units':len(units),'lessons':len(lessons),'cards':len(cards),'dialogues':len(dialogues),'dialogueLines':len(lines),'activities':len(activities),'sourceFiles':len(manifest),'issueCounts':dict(collections.Counter(i['kind'] for i in issues)),'cardDialogueLinks':dict(collections.Counter(r['status'] for r in refs))}
dump('validation/extraction-summary.json',summary)
print(json.dumps(summary,indent=2))
