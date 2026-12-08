const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..');
const src=process.env.LANGUAGE_APP_SOURCE || path.join(root,'reference/source');
const outputs=[];
function extract(file,name,out){
 const text=fs.readFileSync(path.join(src,file),'utf8');
 const start=new RegExp('(?:export\\s+)?const\\s+'+name+'\\s*=\\s*','m').exec(text);
 if(!start)throw Error('No declaration '+name);
 const rest=text.slice(start.index+start[0].length);
 const end=(rest.split('\n')[0].trim().endsWith(';')) ? rest.indexOf(';') : rest.search(/^[}\]];/m)+1;
 if(end<1)throw Error('No literal end '+name);
 const expr=rest.slice(0,end).trim();
 const STATES={HOME:'home',INTRO:'intro',QUICK_RECALL:'quick_recall',BRIDGE_CARD:'bridge_card',GRAMMAR_TOOL:'grammar_tool',VOCAB:'vocab',DIALOGUE:'dialogue',DONE:'done'};
 const value=vm.runInNewContext('('+expr+')',{STATES,uz:(key)=>({translationKey:key,locale:'uz',note:'Symbolic call preserved; not resolved'}),en:(key)=>({translationKey:key,locale:'en',note:'Symbolic call preserved; not resolved'})},{timeout:1000});
 const serialized=JSON.stringify(value,(k,v)=>typeof v==='function'?{sourceCode:v.toString(),executable:false}:v,2);
 const dest=path.join(root,out);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,serialized+'\n');outputs.push({file,name,out,entries:Object.keys(value).length});
}
const errors=[];
for(const lang of ['uz','en','ar','ru','id','zh'])try{extract('i18n/locales/'+lang+'.js',lang.toUpperCase(),'locales/'+lang+'.json')}catch(e){errors.push(String(e))}
for(const [file,names] of [
 ['core/chunk-system.js',['CHUNK_TYPES','UNIT_CHUNK_PROGRESSION','POSITION_RULES']],
 ['core/semantic-tags.js',['SEMANTIC_CATEGORIES','UNIT_SEMANTIC_POOLS','SEMANTIC_COMPATIBILITY','ANIMACY_RULES','TRANSITIVITY_RULES','SEMANTIC_SWAP_GROUPS']],
 ['core/example-variation-engine.js',['SUBJECT_LIBRARY','VERB_CONJUGATION','ExampleVariationEngine']],
 ['core/badge-catalog.js',['BADGE_CATALOG']],
 ['state/app-state.js',['XP_LEVELS']],
 ['components/activity-context-card.js',['ACTIVITY_METADATA','TILE_ORDER']],
 ['core/classroom-mode.js',['classroomState','PACE_MULTIPLIERS']],
 ['games/pos-speed-game.js',['DEFAULT_STRINGS','ALL_CATEGORIES','CATEGORY_TO_KEY']],
 ['utils/fuzzy.js',['CONTRACTION_MAP']]
])for(const name of names)try{extract(file,name,'pedagogy/extracted/'+name+'.json')}catch(e){errors.push(file+' '+name+' '+e.message)}
fs.writeFileSync(path.join(root,'validation/constant-extraction.json'),JSON.stringify({outputs,errors},null,2)+'\n');console.log(JSON.stringify({outputs,errors},null,2));
