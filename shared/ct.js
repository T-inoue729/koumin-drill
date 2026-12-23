/* 共通テスト形式の問題（資料を読む／正誤の組合せ／図表を読む／会話文・探究）を作る共通部品。
   問題は各ドリルの ctdata/○○.js に「項目」として書き、ここで問題（Q）に変換します。
   項目の書き方は README.md の「共通テスト形式の問題の書き方」を参照。 */
const CT_T={
 ctsrc:{name:'資料を読む',desc:'史料・条文・文章を読んで、読み取れることを選ぶ',ic:'資'},
 ctab:{name:'正誤の組合せ',desc:'a・bの文の正誤の組合せを選ぶ',ic:'組'},
 ctfig:{name:'図表を読む',desc:'グラフ・表を読み取って答える',ic:'表'},
 cttalk:{name:'会話文・探究',desc:'生徒と先生の会話から考える',ic:'話'}};
const CT_TYPES=['ctsrc','ctab','ctfig','cttalk'];
const CT_NCOL=6; /* 系列の色の数（core.css の --c1〜--c6）。増やすときは両方を直す */
function ctFig(s){
 const E=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const col=k=>`var(--c${k%CT_NCOL+1})`;
 const head=s.title?`<div class="ctft">${s.title}</div>`:'';
 const note=`<div class="ctfn">${s.note||'図は学習用に作成したものです。'}</div>`;
 /* 短い見出しは、途中で折り返さない */
 const nw=c=>String(c).length<=6?' class="nw"':'';
 if(s.type==='table'){
  return `<div class="ctfig">${head}<div class="ctscroll"><table class="ctt"><thead><tr>${s.head.map(h=>`<th${nw(h)}>${h}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th${nw(c)}>${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>${note}</div>`;
 }
 if(s.type==='stack'){
  return `<div class="ctfig">${head}${s.labels.map((lb,i)=>`<div class="ctsr"><span class="ctsl">${lb}</span><span class="ctsb">${s.series.map((x,k)=>x.v[i]>0?`<i style="width:${x.v[i]}%;background:${col(k)}">${x.v[i]}</i>`:'').join('')}</span></div>`).join('')}<div class="ctleg">${s.series.map((x,k)=>`<span><i style="background:${col(k)}"></i>${x.name}</span>`).join('')}</div>${s.unit?`<div class="ctfn">単位：${s.unit}</div>`:''}${note}</div>`;
 }
 const line=s.type!=='bar',n=s.labels.length,ns=s.series.length;
 const W=320,L=32,R=6,Tp=18,PH=160,pw=(W-L-R)/n;
 /* 横軸の項目名が長いときは、2行に分ける */
 const FS=10.5,tw=t=>[...t].reduce((a,c)=>a+(c.charCodeAt(0)<256?.58:1),0)*FS;
 const wrap=t=>{if(tw(t)<=pw-3)return [t];const c=[...t];let i=c.findIndex((x,j)=>'〜・歳'.includes(x)&&j<c.length-1)+1;if(!i)i=Math.ceil(c.length/2);return [c.slice(0,i).join(''),...wrap(c.slice(i).join(''))]};
 const labs=s.labels.map(l=>wrap(String(l))),B=10+13*Math.max(...labs.map(l=>l.length)),H=Tp+PH+B;
 /* 目盛り：マイナスの値があるときは、0より下まで軸をのばす */
 const all=s.series.flatMap(x=>x.v),lo=s.min!=null?s.min:Math.min(0,...all),hi=s.max!=null?s.max:Math.max(0,...all);
 const nice=v=>{const p=Math.pow(10,Math.floor(Math.log10(v||1))),u=v/p;return (u<=1?1:u<=2?2:u<=2.5?2.5:u<=5?5:10)*p};
 const step=nice((hi-lo)/4),mn=s.min!=null?lo:Math.floor(lo/step)*step,mx=s.max!=null?hi:Math.ceil(hi/step-1e-9)*step||step;
 const Y=v=>Tp+PH*(1-(v-mn)/(mx-mn)),base=Math.min(mx,Math.max(mn,0));
 const txt=(x,y,t,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||FS}" text-anchor="${(o&&o.an)||'middle'}" fill="${(o&&o.c)||'currentColor'}"${o&&o.halo?' class="hl"':''}>${t}</text>`;
 let g='';
 for(let v=mn;v<=mx+step*1e-6;v+=step){const y=Y(v);g+=`<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".15"/>`+txt(L-4,y+3.5,+v.toFixed(2),{an:'end',fs:10})}
 g+=`<line x1="${L}" x2="${W-R}" y1="${Y(base)}" y2="${Y(base)}" stroke="currentColor" opacity=".55"/>`;
 const X=i=>L+pw*i+pw/2,DASH=['','6 3','2 3','8 3 2 3'];
 const mark=(k,x,y)=>k%3===1?`<rect x="${x-3}" y="${y-3}" width="6" height="6" style="fill:${col(k)}"/>`:k%3===2?`<path d="M${x} ${y-4}L${x+4} ${y+3}H${x-4}Z" style="fill:${col(k)}"/>`:`<circle cx="${x}" cy="${y}" r="3.2" style="fill:${col(k)}"/>`;
 if(!line){
  const bw=Math.min(28,pw*0.84/ns);
  s.series.forEach((x,k)=>x.v.forEach((v,i)=>{const cx=X(i)-(ns*bw)/2+k*bw,y=Math.min(Y(v),Y(base));g+=`<rect x="${cx}" y="${y}" width="${bw-1}" height="${Math.abs(Y(v)-Y(base))}" style="fill:${col(k)}"/>`+(s.vals===false?'':txt(cx+(bw-1)/2,v<0?Y(v)+11:y-3,v,{fs:bw<15?9:FS}))}));
 }else{
  s.series.forEach((x,k)=>{g+=`<polyline fill="none" style="stroke:${col(k)}" stroke-width="2.2" stroke-dasharray="${DASH[k%4]}" points="${x.v.map((v,i)=>`${X(i)},${Y(v)}`).join(' ')}"/>`+x.v.map((v,i)=>mark(k,X(i),Y(v))).join('')});
  /* 数値は、同じ位置の点どうしで重ならないように上下にずらす */
  if(s.vals!==false)s.labels.forEach((_,i)=>{
   const at=[];s.series.forEach((x,k)=>{const v=x.v[i],same=at.find(o=>o.v===v);if(same)same.c='currentColor';else at.push({v,c:ns>1?col(k):'currentColor',y:Y(v)-6})});
   at.sort((a,b)=>b.y-a.y);at.forEach((o,j)=>{if(j&&at[j-1].y-o.y<11)o.y=at[j-1].y-11;g+=txt(X(i),o.y,o.v,{c:o.c,halo:true})});
  });
 }
 g+=labs.map((ls,i)=>ls.map((t,j)=>txt(X(i),Tp+PH+(mn<0?17:14)+13*j,E(t))).join('')).join('');
 const sw=k=>line?`<svg width="22" height="10" viewBox="0 0 22 10" aria-hidden="true"><path d="M0 5H22" style="stroke:${col(k)}" stroke-width="2.2" stroke-dasharray="${DASH[k%4]}"/>${mark(k,11,5)}</svg>`:`<i style="background:${col(k)}"></i>`;
 const leg=ns>1?`<div class="ctleg">${s.series.map((x,k)=>`<span>${sw(k)}${x.name}</span>`).join('')}</div>`:'';
 return `<div class="ctfig">${head}<svg class="ctchart" viewBox="0 0 ${W} ${H+(mn<0?3:0)}" role="img" aria-label="${E(s.title||'グラフ')}">${g}</svg>${s.unit?`<div class="ctfn">縦軸の単位：${s.unit}</div>`:''}${leg}${note}</div>`;
}
/* items → Q。opt:{areas:{A:'名前'}} */
function ctCompile(items,opt){
 const areas=(opt&&opt.areas)||{},tr=b=>b?'正':'誤';
 return items.map(it=>{
  const t='ct'+it.k,T=CT_T[t];let o,ans,why=it.why||'',fixed=!!it.fixed,x={};
  if(it.k==='ab'){
   const [a,b]=it.s;o=['a　正　b　正','a　正　b　誤','a　誤　b　正','a　誤　b　誤'];ans=o[(a[1]?0:2)+(b[1]?0:1)];fixed=true;
   why=`<b>a：${tr(a[1])}　b：${tr(b[1])}</b><br>`+why;
  }else{o=it.o.slice();ans=o[it.ans];if(it.x)for(const k in it.x)x[o[+k]]=it.x[k]}
  const dlg=it.dlg?`<div class="ctdlg">${it.dlg.map(d=>`<p><b>${d[0]}</b>${d[1]}</p>`).join('')}</div>`:'';
  const ctx=it.ctx?`<div class="ctx">${it.ctx}</div>${it.src?`<div class="ctsrc">${it.src}</div>`:''}`:'';
  const sts=it.k==='ab'?`<div class="ctab">${it.s.map((s,i)=>`<p><b>${'ab'[i]}</b>　${s[0]}</p>`).join('')}</div>`:'';
  const p=`<div class="sub">${T.name}${areas[it.a]?'｜'+areas[it.a]:''}</div>${it.lead?`<div class="ctlead">${it.lead}</div>`:''}${dlg}${ctx}${it.fig?ctFig(it.fig):''}${sts}<div class="ctq">${it.q}</div>`;
  return {id:it.id,t,th:it.a,ct:true,p,a:ans,d:o.filter(v=>v!==ans),x,why,fixed,o};
 });
}
