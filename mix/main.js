/* 総合ドリル：公共・倫理・政治経済の問題をまぜて出題。学習記録は各科目のドリルと共有。 */
(async()=>{
const app=document.getElementById('app');
app.innerHTML='<p class="sub" style="margin:40px 0;text-align:center">問題を準備しています…</p>';
let A;try{A=await loadAll('../')}catch(e){app.innerHTML='<p class="sub" style="margin:40px 0">読み込めませんでした。通信できる場所で、いちど開いてください。</p>';return}
const {Q,T,SUBJ,loadP,saveP}=A;
Drill({key:'koumin-mix-v1',app:'mix',prefix:'koumin',title:'公民 総合',hubName:'公民ドリル一覧',
 sub:'公共・倫理・政治経済をまぜて解く',
 rule:'<b>科目をまたいで復習</b>　3科目の問題をまぜて出題します。科目でしぼることもできます。学習記録は、各科目のドリルと共通です。',
 src:'範囲：公共・倫理・政治・経済（各科目のドリルと同じ問題）。問題と解説は新しく作成しています。',
 T,MODES:['term','who','cause','case','cls','diff','seigo','flow','fig','shiryo','people','calc','ctsrc','ctab','ctfig','cttalk'],Q,
 loadP,saveP,resetMsg:'3科目すべての学習記録を消します（各科目のドリルの記録も消えます）。よろしいですか？',
 filterLabel:'科目でしぼる',
 filters:[['all','全部'],...SUBJ.map(x=>[x[0],x[1]])]});
})();
