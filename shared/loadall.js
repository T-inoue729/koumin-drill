/* 3科目（公共・倫理・政治経済）の問題を読み込む。総合ドリルと模擬テストで共通。
   学習記録は各科目のドリルと共有する（loadP / saveP）。 */
async function loadAll(root){
const SUBJ=[['kokyo','公共'],['rinri','倫理'],['seikei','政治・経済']];
const EK=e=>'koumin-'+e+'-v1';
const txt=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(u);return r.text()};
const gen=await txt(root+'shared/gen-koumin.js');
const Q=[],AREAS={};let T=null;
for(const [e,name] of SUBJ){
 const d=await txt(root+e+'/data.js');
 const r=new Function(d+'\n'+gen+'\nreturn {Q,T,AREA}')();
 AREAS[e]=r.AREA;
 T=T||r.T;
 r.Q.forEach(q=>Q.push({...q,id:e+':'+q.id,th:q.f,f:e,ek:name}));
}
const CTL=new Function((await txt(root+'shared/ct.js'))+'\nreturn {CT_T,ctCompile}')();
T={...T,...CTL.CT_T};
for(const [e,name] of SUBJ){let d='';try{d=await txt(root+'ctdata/'+e+'.js')}catch(_){continue}
 const items=new Function(d+'\nreturn CT')();
 CTL.ctCompile(items,{areas:AREAS[e]||{}}).forEach(q=>Q.push({...q,id:e+':'+q.id,f:e,ek:name}))}
const split=id=>{const i=id.indexOf(':');return [id.slice(0,i),id.slice(i+1)]};
const loadP=()=>{const P={};SUBJ.forEach(([e])=>{let o={};try{o=JSON.parse(localStorage.getItem(EK(e)))||{}}catch(_){}
 for(const k of Object.keys(o))P[e+':'+k]=o[k]});return P};
const saveP=P=>{const by={};for(const k of Object.keys(P)){const [e,i]=split(k);(by[e]=by[e]||{})[i]=P[k]}
 SUBJ.forEach(([e])=>{try{localStorage.setItem(EK(e),JSON.stringify(by[e]||{}))}catch(_){}
  const qs=Q.filter(q=>q.f===e&&!q.ct);try{localStorage.setItem('koumin-hub-'+e,JSON.stringify({m:qs.filter(q=>(P[q.id]?.s||0)>=2).length,n:qs.length}))}catch(_){}})};
return {Q,T,SUBJ,loadP,saveP};
}
