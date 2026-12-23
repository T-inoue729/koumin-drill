/* 公民（公共・倫理・政治経済）の問題づくり（全科目で共通）
   data.js の AREA / TERMS / DIFF / CA / CAX / CASE / CLS / STMT / FLOW / SRC / PEOPLE / TBL / CALC から、12種類の問題を自動で作る。
   （CAX・CASE・CLS・STMT・FLOW・SRC・PEOPLE・TBL・CALC は、なくてもよい） */
const T={
 term:{name:'用語の説明',desc:'この用語の説明は？',ic:'用'},
 who:{name:'説明から用語',desc:'説明にあてはまる用語は？',ic:'語'},
 cause:{name:'理由・しくみ・影響',desc:'なぜ？どうなる？をたどる',ic:'因'},
 case:{name:'事例にあてはめる',desc:'具体的な場面で考える',ic:'例'},
 cls:{name:'分類',desc:'どの仲間？にあてはまるのは？',ic:'分'},
 diff:{name:'見分け',desc:'まぎらわしい組を区別する',ic:'辨'},
 seigo:{name:'正誤判断',desc:'文の正しい・誤りを見きわめる',ic:'正'},
 flow:{name:'手順・順序',desc:'しくみの流れを順に並べる',ic:'順'},
 fig:{name:'図・表で整理',desc:'流れ図・表の空欄を埋める',ic:'図'},
 shiryo:{name:'条文・資料',desc:'条文・宣言の空欄を補い、名前をあてる',ic:'資'},
 people:{name:'人物・思想',desc:'人物と主張・著作をむすぶ',ic:'人'},
 calc:{name:'計算・数値',desc:'数値を使って考える',ic:'算'}
};
const Q=[];
const AN=AREA;
const rng=s=>()=>(s=(s*1664525+1013904223)%4294967296)/4294967296;
const perm=(n,seed)=>{const r=rng(seed*7919+13),a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const uq=a=>[...new Set(a)];
const hs=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const LET='アイウエ';
const opt=(a,...pools)=>uq(pools.flatMap(p=>shuf(p))).filter(x=>x!==a).slice(0,3);
const O=typeof CAX!=='undefined'?CAX:[];
/* 用語 */
TERMS.forEach((t,i)=>{
 const same=TERMS.filter(o=>o!==t&&o[0]===t[0]&&o[2]!==t[2]),rest=TERMS.filter(o=>o!==t&&o[0]!==t[0]&&o[2]!==t[2]);
 const rows=[];[...shuf(same),...shuf(rest)].forEach(o=>{if(rows.length<3&&!rows.some(r=>r[2]===o[2]||r[1]===o[1]))rows.push(o)});
 const pick=f=>rows.map(f);
 Q.push({id:'t'+i,t:'term',f:t[0],p:`「<b>${t[1]}</b>」の説明として正しいものは？`,a:t[2],d:pick(o=>o[2]),x:Object.fromEntries(rows.map(o=>[o[2],`これは<b>${o[1]}</b>の説明です。`])),why:`<b>${t[1]}</b>：${t[2]}`});
 if(!t[2].includes(t[1]))Q.push({id:'w'+i,t:'who',f:t[0],p:`<div class="ex">${t[2]}</div><div class="sub">この説明にあてはまる用語は？</div>`,a:t[1],d:pick(o=>o[1]),x:Object.fromEntries(rows.map(o=>[o[1],`<b>${o[1]}</b>：${o[2]}`])),why:`<b>${t[1]}</b>：${t[2]}`});
});
/* 理由・しくみ・影響 */
CA.forEach((c,i)=>Q.push({id:'c'+i,t:'cause',f:c[0],p:c[1],a:c[2],d:c[3],x:O[i]?Object.fromEntries(c[3].map((o,j)=>[o,O[i][j]||''])):{},why:c[4]}));
/* 事例にあてはめる [theme,事例,問い,正解,[誤答3],解説,(誤答の説明3)] */
if(typeof CASE!=='undefined')CASE.forEach((c,i)=>Q.push({id:'e'+i,t:'case',f:c[0],p:`<div class="ex">${c[1]}</div><div class="sub">${c[2]}</div>`,a:c[3],d:c[4],x:c[6]?Object.fromEntries(c[4].map((o,j)=>[o,c[6][j]||''])):{},why:c[5]}));
/* 見分け */
DIFF.forEach((g,gi)=>{const f=g[0],items=g[1],all=items.map(it=>`<b>${it[0]}</b>：${it[1].join('／')}`).join('<br>');
 items.forEach((it,ii)=>it[1].forEach((st,si)=>{
  const others=items.filter((_,j)=>j!==ii);
  if(others.length<3){const pad=[];DIFF.forEach((h,hi)=>{if(hi!==gi)h[1].forEach(o=>{if(!items.some(x=>x[0]===o[0])&&!o[1].some(z=>z.includes(st.slice(0,3))||st.includes(z.slice(0,3)))&&!pad.some(r=>r[0]===o[0]))pad.push(o)})});
   const ps=[...shuf(pad.filter(o=>DIFF.some(h=>h[0]===f&&h[1].includes(o)))),...shuf(pad)];ps.forEach(o=>{if(others.length<3&&!others.some(r=>r[0]===o[0]))others.push(o)})}
  Q.push({id:'d'+gi+'-'+ii+'-'+si,t:'diff',f,p:`「${st}」にあてはまるのは？`,a:it[0],d:others.map(o=>o[0]),
   x:Object.fromEntries(others.map(o=>[o[0],`<b>${o[0]}</b>の特徴：${o[1].join('／')}`])),why:all});
 }))});
/* 分類 [theme,タイトル,[[分類名,[例…]],…]] */
if(typeof CLS!=='undefined')CLS.forEach((g,gi)=>{const [f,title,cats]=g,all=cats.map(c=>`<b>${c[0]}</b>：${c[1].join('、')}`).join('<br>');
 cats.forEach((c,ci)=>c[1].forEach((it,ii)=>{
  const oc=cats.filter((_,j)=>j!==ci);
  const ocx=oc.slice();
  if(ocx.length<3){const pad=[];CLS.forEach((h,hi)=>{if(hi!==gi)h[2].forEach(o=>{if(!cats.some(x=>x[0]===o[0])&&!o[1].some(z=>z.includes(it)||it.includes(z))&&!pad.some(r=>r[0]===o[0]))pad.push(o)})});
   shuf(pad).forEach(o=>{if(ocx.length<3)ocx.push(o)})}
  Q.push({id:'l'+gi+'-'+ci+'-'+ii+'a',t:'cls',f,p:`<div class="sub">【${title}】</div><div class="ex">${it}</div><div class="sub">これは、どの分類にあてはまる？</div>`,a:c[0],d:ocx.map(o=>o[0]).slice(0,3),
   x:Object.fromEntries(ocx.slice(0,3).map(o=>[o[0],`<b>${o[0]}</b>の例：${o[1].slice(0,3).join('、')}`])),why:all});
  const od=uq(oc.flatMap(o=>shuf(o[1]))).slice(0,3),by={};oc.forEach(o=>o[1].forEach(x=>by[x]=o[0]));
  if(od.length>=2)Q.push({id:'l'+gi+'-'+ci+'-'+ii+'b',t:'cls',f,p:`<div class="sub">【${title}】</div><div class="ex">${c[0]}</div><div class="sub">この分類にあてはまるものは？</div>`,a:it,d:od,
   x:Object.fromEntries(od.map(o=>[o,`これは<b>${by[o]}</b>の例です。`])),why:all});
 }))});
/* 正誤判断 [theme,話題,[[文,true|false,解説],…]] */
if(typeof STMT!=='undefined')STMT.forEach((g,gi)=>{const [f,topic,ss]=g,N=ss.length;
 const mark=s=>s[1]?'<b class="ok">○</b>':'<b class="ng">×</b>';
 const whyAll=ss.map((s,k)=>`${mark(s)}　${s[0]}<br><span class="sub">${s[2]}</span>`).join('<br>');
 /* ア・イの組合せ */
 const pairs=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)pairs.push([i,j]);
 const pp=perm(pairs.length,gi*13+5).map(k=>pairs[k]);
 const want=Math.min(pairs.length,Math.max(3,Math.ceil(N*0.8))),sel=[];
 [[1,1],[1,0],[0,1],[0,0]].forEach(([a,b])=>{const k=pp.find(([i,j])=>(+ss[i][1])===a&&(+ss[j][1])===b&&!sel.includes([i,j].join()));if(k&&sel.length<want)sel.push(k.join())});
 pp.forEach(k=>{if(sel.length<want&&!sel.includes(k.join()))sel.push(k.join())});
 const OPT=['ア正　イ正','ア正　イ誤','ア誤　イ正','ア誤　イ誤'];
 sel.forEach((key,si)=>{let [i,j]=key.split(',').map(Number);if(perm(2,gi*7+si)[0]===1)[i,j]=[j,i];
  const A=ss[i],B=ss[j],ans=OPT[(A[1]?0:2)+(B[1]?0:1)],wr=OPT.filter(o=>o!==ans);
  const xo={};wr.forEach(o=>{const m=[];[[A,'ア',o[1]==='正'],[B,'イ',o[4]==='正']].forEach(([s,l,sayT])=>{if(!!s[1]!==sayT)m.push(`${l}は<b>${s[1]?'正しい':'誤り'}</b>です。${s[2]}`)});xo[o]=m.join('<br>')});
  Q.push({id:'g'+gi+'-p'+si,t:'seigo',f,fixed:true,o:OPT,p:`<div class="sub">【${topic}】次のア・イの記述の正誤の組合せとして、正しいものは？</div><div class="ex">ア　${A[0]}<br>イ　${B[0]}</div>`,a:ans,d:wr,x:xo,why:`ア：${mark(A)} ${A[2]}<br>イ：${mark(B)} ${B[2]}`});
 });
 /* 1つ選ぶ（正しいもの／誤っているもの） */
 const trues=ss.filter(s=>s[1]),falses=ss.filter(s=>!s[1]);
 const poolT=STMT.filter(o=>o!==g&&o[0]===f).flatMap(o=>o[2].filter(s=>s[1])),poolF=STMT.filter(o=>o!==g&&o[0]===f).flatMap(o=>o[2].filter(s=>!s[1]));
 ss.forEach((s,k)=>{
  if(s[1]){const wr=[];shuf(falses).concat(shuf(poolF)).forEach(w=>{if(wr.length<3&&!wr.some(x=>x[0]===w[0]))wr.push(w)});if(wr.length<3)return;
   Q.push({id:'g'+gi+'-s'+k,t:'seigo',f,p:`<div class="sub">【${topic}】次のうち、<b>正しい</b>ものは？</div>`,a:s[0],d:wr.map(w=>w[0]),x:Object.fromEntries(wr.map(w=>[w[0],`<b class="ng">×</b>　${w[2]}`])),why:whyAll});
  }else{const wr=[];shuf(trues).concat(shuf(poolT)).forEach(w=>{if(wr.length<3&&!wr.some(x=>x[0]===w[0]))wr.push(w)});if(wr.length<3)return;
   Q.push({id:'g'+gi+'-s'+k,t:'seigo',f,p:`<div class="sub">【${topic}】次のうち、<b>誤っている</b>ものは？</div>`,a:s[0],d:wr.map(w=>w[0]),x:Object.fromEntries(wr.map(w=>[w[0],`<b class="ok">○</b>　これは正しい記述です。${w[2]}`])),why:whyAll});}
 });
});
/* 手順・順序：4つずつの窓／流れ図の空欄 [theme,タイトル,[[名前,補足],…]] */
const flowSvg=(nodes,hide,reveal)=>{
 const wd=(t,f)=>[...String(t||'')].reduce((a,c)=>a+(c.charCodeAt(0)<256?.6:1),0)*f;
 const two=nodes.some(n=>wd(n[0],15)+wd(n[1],11)>272);
 const W=320,H=two?52:44,G=20,h=nodes.length*(H+G)-G+4;
 let s=`<svg class="fig" viewBox="0 0 ${W} ${h}" role="img" aria-label="流れ図">`;
 nodes.forEach((n,i)=>{const y=i*(H+G)+2,q=i===hide,cls=q?(reveal?'na':'nq'):'nb';
  s+=`<rect class="${cls}" x="4" y="${y}" width="${W-8}" height="${H}" rx="9"/>`;
  if(q&&!reveal)s+=`<text class="qm" x="${W/2}" y="${y+H/2+8}" text-anchor="middle">？</text>`;
  else{const d=two&&n[1];s+=`<text class="nm" x="16" y="${y+H/2+(d?-3:5)}"${wd(n[0],15)>292?' textLength="292" lengthAdjust="spacingAndGlyphs"':''}>${n[0]}</text><text class="pt" x="${W-14}" y="${y+H/2+(d?17:4)}" text-anchor="end">${n[1]||''}</text>`}
  if(i<nodes.length-1){const x=W/2,y1=y+H+2,y2=y+H+G-3;s+=`<path class="ar" d="M${x} ${y1} V${y2-4}"/><path class="ah" d="M${x-5} ${y2-6} L${x} ${y2} L${x+5} ${y2-6} Z"/>`}
 });return s+'</svg>'};
const FL=typeof FLOW!=='undefined'?FLOW:[];
const FN={};FL.forEach(f=>f[2].forEach((n,i)=>FN[n[0]]=[f[1],i,n[1]]));
FL.forEach((f,fi)=>{const list=f[2],M=list.length;
 for(let s=0;s+4<=M;s++){
  const w=list.slice(s,s+4);let p=perm(4,s+fi*5+3);if(p.every((v,i)=>v===i))p=[1,2,3,0];
  const show=p.map(i=>w[i]),L=i=>LET[p.indexOf(i)],ans=w.map((_,i)=>L(i)).join(' → '),wr=[];
  for(let k=1;wr.length<3&&k<80;k++){const q=perm(4,s*31+k+fi*3).map(i=>LET[i]).join(' → ');if(q!==ans&&!wr.includes(q))wr.push(q)}
  const xo={};wr.forEach(sq=>{const ev=sq.split(' → ').map(l=>show[LET.indexOf(l)]);let m='';for(let k=0;k<3;k++)if(w.indexOf(ev[k])>w.indexOf(ev[k+1])){m=`この並びでは「${ev[k][0]}」が「${ev[k+1][0]}」より前ですが、実際は<b>後</b>の段階です。`;break}xo[sq]=m});
  Q.push({id:'o'+fi+'-'+s,t:'flow',f:f[0],x:xo,p:`<div class="sub">【${f[1]}】次の段階を、正しい順に並べたものは？</div><div class="ex">${show.map((e,k)=>LET[k]+'　'+e[0]).join('<br>')}</div>`,a:ans,d:wr,
   why:`正しい順：<b>${ans}</b><br>${f[2].map((x,k)=>`${k+1}. <b>${x[0]}</b>${x[1]?`（${x[1]}）`:''}`).join('<br>')}`});
 }
 list.forEach((n,i)=>{
  const names=list.map(x=>x[0]),inArea=FL.filter(g=>g!==f&&g[0]===f[0]).flatMap(g=>g[2].map(x=>x[0])),others=FL.filter(g=>g!==f).flatMap(g=>g[2].map(x=>x[0]));
  const d=uniq([...shuf(names.filter(x=>x!==n[0])).slice(0,3),...shuf(inArea),...shuf(others)]).filter(x=>x!==n[0]).slice(0,3);
  Q.push({id:'f'+fi+'-'+i,t:'fig',f:f[0],p:`<div class="sub">【${f[1]}】図の「？」にあてはまるのは？</div>`,pf:flowSvg(list,i,false),a:n[0],d,
   x:Object.fromEntries(d.map(o=>[o,FN[o]?`<b>${o}</b>は「${FN[o][0]}」の${FN[o][1]+1}番目です。`:''])),fig:flowSvg(list,i,true),why:`<b>${f[1]}</b>：${names.join(' → ')}<br>「？」は<b>${n[0]}</b>です。`});
 });
});
/* 条文・資料 [theme,資料名,'原文'|'要約',本文,空欄の答え,[誤答3],解説] */
if(typeof SRC!=='undefined'){
 const SRCT=[...new Set(SRC.map(s=>s[1]))],SRCW={};SRC.forEach(s=>{SRCW[s[1]]=SRCW[s[1]]||s[6]});
 SRC.forEach((s,i)=>{const [f,title,kind,text,blank,wr,why]=s,lab=kind==='原文'?'条文・資料（原文の一部）':'資料（内容を要約）';
  const bold=text.replace('（　　）',`<b>${blank}</b>`).replace('（　　　）',`<b>${blank}</b>`),plain=text.replace('（　　）',blank).replace('（　　　）',blank);
  Q.push({id:'s'+i+'a',t:'shiryo',f,p:`<div class="sub">${lab}｜${title}　空欄にあてはまる語句は？</div><div class="ex">${text}</div>`,a:blank,d:wr,x:{},why:`<b>${title}</b>：${bold}<br>${why}`});
  const od=shuf(SRCT.filter(x=>x!==title)).slice(0,3);
  if(od.length>=2)Q.push({id:'s'+i+'b',t:'shiryo',f,p:`<div class="sub">${lab}　この資料の名称は？</div><div class="ex">${plain}</div>`,a:title,d:od,x:Object.fromEntries(od.map(o=>[o,`<b>${o}</b>：${SRCW[o]}`])),why:`これは<b>${title}</b>の一部です。<br>${why}`});
 });
}
/* 人物・思想 [theme,人物,立場・学派,主張,著作(空でも可)] */
if(typeof PEOPLE!=='undefined'){
 const PN={};PEOPLE.forEach(p=>PN[p[1]]=p);
 PEOPLE.forEach((p,i)=>{const [f,name,grp,claim,work]=p;
  const oth=PEOPLE.filter(o=>o!==p&&o[3]!==claim),sg=o=>o[2]===grp?0:o[0]===f?1:2,ord=oth.slice().sort((a,b)=>sg(a)-sg(b)||Math.random()-.5);
  const dn=opt(name,ord.filter(o=>sg(o)===0).map(o=>o[1]),ord.filter(o=>sg(o)===1).map(o=>o[1]),ord.map(o=>o[1]));
  const dc=opt(claim,ord.filter(o=>sg(o)===0).map(o=>o[3]),ord.filter(o=>sg(o)===1).map(o=>o[3]),ord.map(o=>o[3]));
  const info=`<b>${name}</b>（${grp}）：${claim}${work?`　著作：${work}`:''}`;
  if(dn.length>=3)Q.push({id:'p'+i+'a',t:'people',f,p:`<div class="ex">${claim}</div><div class="sub">この主張・考え方の人物は？</div>`,a:name,d:dn,x:Object.fromEntries(dn.map(n=>[n,PN[n]?`<b>${n}</b>（${PN[n][2]}）：${PN[n][3]}`:''])),why:info});
  if(dc.length>=3)Q.push({id:'p'+i+'b',t:'people',f,p:`<b>${name}</b>（${grp}）の主張・考え方として正しいものは？`,a:claim,d:dc,x:Object.fromEntries(dc.map(c=>{const o=PEOPLE.find(r=>r[3]===c);return [c,o?`これは<b>${o[1]}</b>の主張です。`:'']})),why:info});
  if(work){const dw=opt(name,ord.filter(o=>sg(o)===0&&o[4]).map(o=>o[1]),ord.filter(o=>sg(o)===1&&o[4]).map(o=>o[1]),ord.filter(o=>o[4]).map(o=>o[1]));
   if(dw.length>=3)Q.push({id:'p'+i+'c',t:'people',f,p:`<div class="ex">${work}</div><div class="sub">この著作・提唱で知られる人物は？</div>`,a:name,d:dw,x:Object.fromEntries(dw.map(n=>[n,PN[n]?`<b>${n}</b>：${PN[n][4]}`:''])),why:info});}
 });
}
/* 表の空欄 [theme,タイトル,[列見出し],[[行見出し,[セル…]],…]] */
if(typeof TBL!=='undefined'){
 const tbHtml=(tb,hr,hc,reveal)=>`<table class="mx"><thead><tr><th></th>${tb[2].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${tb[3].map((r,i)=>`<tr><th>${r[0]}</th>${r[1].map((c,j)=>{const hid=i===hr&&j===hc;return `<td${hid?` class="${reveal?'rv':'hq'}"`:''}>${hid&&!reveal?'？':c}</td>`}).join('')}</tr>`).join('')}</tbody></table>`;
 TBL.forEach((tb,ti)=>tb[3].forEach((r,i)=>r[1].forEach((cell,j)=>{
  const col=tb[3].filter((_,k)=>k!==i).map(x=>x[1][j]),row=r[1].filter((_,k)=>k!==j),rest=TBL.filter(o=>o!==tb&&o[0]===tb[0]).flatMap(o=>o[3].flatMap(x=>x[1]));
  const d=opt(cell,col,row,rest);if(d.length<3)return;
  const where={};tb[3].forEach(x=>x[1].forEach((c,k)=>where[c]=`${x[0]}の${tb[2][k]}`));
  Q.push({id:'b'+ti+'-'+i+'-'+j,t:'fig',f:tb[0],p:`<div class="sub">【${tb[1]}】表の「？」にあてはまるのは？</div>`,pf:tbHtml(tb,i,j,false),a:cell,d,x:Object.fromEntries(d.map(o=>[o,where[o]?`これは<b>${where[o]}</b>です。`:''])),fig:tbHtml(tb,i,j,true),why:`【${tb[1]}】${r[0]}の${tb[2][j]}：<b>${cell}</b>`});
 })));
}
/* 計算・数値：関数が、乱数から問題を作る。fn(R)→{p,a,d:[誤答3],why,x?} */
if(typeof CALC!=='undefined')CALC.forEach((c,ci)=>{const seen=new Set();
 for(let s=1;s<=8;s++){const r=rng(hs(c[1])+s*977),R={int:(a,b)=>a+Math.floor(r()*(b-a+1)),pick:a=>a[Math.floor(r()*a.length)],sh:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}};
  let g;try{g=c[2](R)}catch(e){continue}if(!g||seen.has(g.p))continue;seen.add(g.p);
  Q.push({id:'k'+ci+'-'+s,t:'calc',f:c[0],p:g.p,a:g.a,d:g.d,x:g.x||{},why:g.why});
 }});
/* 用語集（一覧画面用） */
const tl=()=>Object.keys(AREA).filter(k=>TERMS.some(x=>x[0]===k)).map(k=>({t:AREA[k]+TERMS.filter(x=>x[0]===k).map(x=>x[1]+x[2]).join(''),h:`<div class="wh"><b>${AREA[k]}</b></div><div class="wm">${TERMS.filter(x=>x[0]===k).map(x=>`<span><b>${x[1]}</b>　${x[2]}</span>`).join('')}</div>`}));
