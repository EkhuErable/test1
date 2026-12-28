// 操作問題：並べる・分ける・組み立てる・設定する・見つける・対応する（タップだけで動く）
// データは各試験の ops:[{t:種類,d:分野,q:問題文,x:解説,…}]。番号で成績を保存するので、追加は末尾に足す
//  order  s:[正しい順の手順]            n:[使わない手順]
//  sort   b:[分け先]                    s:[[項目,分け先の番号,理由],…]
//  fill   c:"文 {0} 文 {1}"             a:[空欄の答え]  n:[使わない部品]  k:見出し
//  flow   f:["箱",["?空欄の答え","役割"],[["箱"],["?箱"]]]   n:[使わない部品]
//  form   h:画面名                      f:[[項目,[選べる値],正解の番号,理由],…]
//  spot   k:見出し                      l:[行,…]        a:[問題のある行の番号]
//  story  s:[[今の状況,[[選択肢,返事],…],正解の番号],…]
window.OPS=function(e,H){
const {$,esc,deco,load,put,up,near,shuf,sure}=H,L=e.ops,D=e.bars,K=e.key+'-ops';
const T={
 order:["並べ替え","最初にするものから順番にタップします。"],
 sort:["仕分け","1つずつ、当てはまるものをタップします。"],
 fill:["穴埋め","下の部品をタップすると、色のついた空欄に入ります。"],
 flow:["構成図","下の部品をタップすると、色のついた空欄に入ります。"],
 form:["設定画面","要件に合う設定を選んで、「作成」をタップします。"],
 spot:["間違い探し","問題のある行をタップします。"],
 story:["対応訓練","次にすることを選びます。違っていたら、もう一度選び直せます。"]
};
const no=k=>'①②③④⑤⑥⑦⑧'[k];
const idx0=a=>a.map((x,i)=>i);
// 空欄と部品（穴埋めと構成図で共通）
const bank={
 init:a=>n=>({p:shuf(a.concat(n||[])),v:a.map(()=>null),cur:0}),
 hole:(s,k,cl)=>{const v=s.v[k];return `<button type="button" class="${cl}${v==null?'':' in'}${s.cur==k?' cur':''}" data-b="${k}" aria-label="空欄${k+1}${v==null?'':'：'+esc(s.p[v])}">${v==null?no(k):esc(s.p[v])}</button>`},
 parts:(s,cl)=>`<div class="bank ${cl}">${s.p.map((x,i)=>`<button type="button" data-p="${i}"${s.v.includes(i)?' disabled':''}>${esc(x)}</button>`).join('')}</div>`,
 tap:(s,b)=>{
  if(b.dataset.b!=null){const k=+b.dataset.b;if(s.v[k]!=null)s.v[k]=null;s.cur=k;return}
  if(s.cur==null)return 'すべて埋まりました。直すときは、入れた部品をタップします。';
  s.v[s.cur]=+b.dataset.p;const n=s.v.length;let j=null;for(let q=1;q<=n;q++){const k=(s.cur+q)%n;if(s.v[k]==null){j=k;break}}s.cur=j},
 left:s=>s.v.filter(x=>x==null).length,
 good:(s,a,k)=>s.p[s.v[k]]===a[k],
 shown:(s,a,k,cl)=>{const g=bank.good(s,a,k);return `<span class="${cl} ${g?'ok':'ng'}">${esc(a[k])}</span>`},
 miss:(s,a)=>{const m=idx0(a).filter(k=>!bank.good(s,a,k));return m.length?`<p class="yours">${m.map(k=>`${no(k)} あなたの答え：<s>${esc(s.p[s.v[k]])}</s>`).join('<br>')}</p>`:''}
};
const lv=x=>Array.isArray(x)?(Array.isArray(x[0])?x:[x]):[[x]]; // 1段＝箱の配列
const holes=o=>o._a||(o._a=o.f.flatMap(lv).filter(n=>n[0][0]=='?').map(n=>n[0].slice(1)));
function chart(o,hole){let k=0;return '<div class="flw">'+o.f.map((x,i)=>`${i?'<i class="ar"></i>':''}<div class="flr">${lv(x).map(n=>{const bl=n[0][0]=='?';return `<div class="nd${bl?' bl':''}">${bl?hole(k++):`<b>${esc(n[0])}</b>`}${n[1]?`<small>${esc(n[1])}</small>`:''}</div>`}).join('')}</div>`).join('')+'</div>'}
// 途中で切れると読みにくいので、短い語は1まとまりのまま折り返す
const word=t=>t.replace(/\S+/g,w=>w.length<29&&/[-./:]/.test(w)?`\u0001${w}\u0002`:w);
const code=(o,hole)=>o.c.split(/((?:^ +)?\{\d\})/m).map(x=>{const m=x.match(/^( *)\{(\d)\}$/);return m?m[1]?`<span class="dn" style="padding-left:${m[1].length}ch">${hole(+m[2])}</span>`:hole(+m[2]):esc(word(x)).replace(/\u0001/g,'<span class="tk">').replace(/\u0002/g,'</span>')}).join('');
const pane=(k,b)=>`<div class="term">${k?`<div class="tk0">${esc(k)}</div>`:''}<div class="tb">${b}</div></div>`;

const M={
 order:{
  init(o){const n=o.s.length,all=idx0(o.s.concat(o.n||[]));let a;do a=shuf(all);while(a.filter(i=>i<n).every((x,i)=>x==i));return{a,v:[]}},
  draw:(o,s)=>s.a.map(i=>{const p=s.v.indexOf(i);return `<button type="button" class="ob${p<0?'':' on'}" data-i="${i}" aria-pressed="${p>=0}"><b>${p<0?'':p+1}</b><span>${esc(M.order.text(o,i))}</span></button>`}).join(''),
  text:(o,i)=>i<o.s.length?o.s[i]:o.n[i-o.s.length],
  tap(o,s,b){const i=+b.dataset.i,p=s.v.indexOf(i);if(p>=0)s.v.splice(p,1);else if(s.v.length<o.s.length)s.v.push(i);else return `順番をつけるのは${o.s.length}個までです。外すときは、もう一度タップします。`},
  left:(o,s)=>o.s.length-s.v.length,
  how:o=>o.n?`使うのは${o.s.length}個だけです。`:'',
  done(o,s){const g=i=>s.v[i]==i;return{n:o.s.length,ok:o.s.filter((x,i)=>g(i)).length,html:o.s.map((x,i)=>{const p=s.v.indexOf(i);return `<div class="ob ${g(i)?'ok':'ng'}"><b>${i+1}</b><span>${esc(x)}${g(i)?'':`<small>${p<0?'選びませんでした':`あなたは ${p+1}番目`}</small>`}</span></div>`}).join('')+(o.n||[]).map((x,k)=>{const p=s.v.indexOf(o.s.length+k);return `<div class="ob off0"><b>–</b><span>${esc(x)}<small>使わない${p<0?'':`（あなたは ${p+1}番目）`}</small></span></div>`}).join('')}}
 },
 sort:{
  init:o=>({a:shuf(idx0(o.s)),v:{}}),
  row:(o,i,btn,x)=>`<div class="srow"><p>${esc(o.s[i][0])}</p><div class="seg n${o.b.length}">${o.b.map((b,k)=>btn(b,k)).join('')}</div>${x||''}</div>`,
  draw:(o,s)=>s.a.map(i=>M.sort.row(o,i,(b,k)=>`<button type="button" data-i="${i}" data-k="${k}" aria-pressed="${s.v[i]===k}">${esc(b)}</button>`)).join(''),
  tap(o,s,b){s.v[b.dataset.i]=+b.dataset.k},
  left:(o,s)=>o.s.length-Object.keys(s.v).length,
  done(o,s){const g=i=>s.v[i]===o.s[i][1];return{n:o.s.length,ok:o.s.filter((x,i)=>g(i)).length,html:s.a.map(i=>M.sort.row(o,i,(b,k)=>`<span class="${k==o.s[i][1]?'ok':s.v[i]===k?'ng':''}">${esc(b)}</span>`,o.s[i][2]?`<small>${esc(o.s[i][2])}</small>`:'')).join('')}}
 },
 fill:{
  init:o=>bank.init(o.a)(o.n),
  draw:(o,s)=>pane(o.k,code(o,k=>bank.hole(s,k,'hl')))+bank.parts(s,'mono'),
  tap:(o,s,b)=>bank.tap(s,b),left:(o,s)=>bank.left(s),
  done:(o,s)=>({n:o.a.length,ok:o.a.filter((x,k)=>bank.good(s,o.a,k)).length,html:pane(o.k,code(o,k=>bank.shown(s,o.a,k,'hl')))+bank.miss(s,o.a)})
 },
 flow:{
  init:o=>bank.init(holes(o))(o.n),
  draw:(o,s)=>chart(o,k=>bank.hole(s,k,'hl'))+bank.parts(s,''),
  tap:(o,s,b)=>bank.tap(s,b),left:(o,s)=>bank.left(s),
  done(o,s){const a=holes(o);return{n:a.length,ok:a.filter((x,k)=>bank.good(s,a,k)).length,html:chart(o,k=>bank.shown(s,a,k,'hl'))+bank.miss(s,a)}}
 },
 form:{
  // 最初はどれも選ばれていない。並びは項目ごとに逆にすることがある（位置で正解が分からないように。大小の順は崩さない）
  init:o=>({v:o.f.map(()=>null),r:o.f.map(()=>Math.random()<.5)}),
  wrap:(o,row)=>`<div class="fmx"><h3>${esc(o.h)}</h3>${o.f.map(row).join('')}</div>`,
  draw:(o,s)=>M.form.wrap(o,(f,i)=>`<div class="fd" role="group" aria-label="${esc(f[0])}"><b><span>${esc(f[0])}</span></b><div class="ch">${(s.r[i]?idx0(f[1]).reverse():idx0(f[1])).map(k=>`<button type="button" data-i="${i}" data-k="${k}" aria-pressed="${s.v[i]===k}">${esc(f[1][k])}</button>`).join('')}</div></div>`),
  tap(o,s,b){s.v[b.dataset.i]=+b.dataset.k},
  left:(o,s)=>s.v.filter(x=>x==null).length,go:'作成',
  done(o,s){const g=(f,i)=>s.v[i]==f[2];return{n:o.f.length,ok:o.f.filter(g).length,html:M.form.wrap(o,(f,i)=>`<div class="fd ${g(f,i)?'ok':'ng'}"><b><span>${esc(f[0])}</span><em>${g(f,i)?'○':'×'}</em></b><div class="ch"><span class="ok">${esc(f[1][f[2]])}</span>${g(f,i)?'':`<span class="ng">${esc(f[1][s.v[i]])}</span>`}</div><small>${esc(f[3])}</small></div>`)}}
 },
 spot:{
  init:()=>({v:[]}),
  draw:(o,s)=>pane(o.k,o.l.map((x,i)=>`<button type="button" class="ln${s.v.includes(i)?' on':''}" data-i="${i}" aria-pressed="${s.v.includes(i)}"><i>${i+1}</i><span>${esc(x)}</span></button>`).join('')),
  how:o=>o.a.length>1?`問題のある行は${o.a.length}つあります。`:'問題のある行は1つです。',
  tap(o,s,b){const i=+b.dataset.i,p=s.v.indexOf(i);if(p>=0)s.v.splice(p,1);else if(o.a.length==1)s.v=[i];else if(s.v.length<o.a.length)s.v.push(i);else return `選べるのは${o.a.length}行までです。外すときは、もう一度タップします。`},
  left:(o,s)=>o.a.length-s.v.length,
  done:(o,s)=>({n:o.a.length,ok:o.a.filter(i=>s.v.includes(i)).length,html:pane(o.k,o.l.map((x,i)=>`<div class="ln${o.a.includes(i)?' ok':s.v.includes(i)?' ng':''}"><i>${i+1}</i><span>${esc(x)}</span></div>`).join(''))})
 },
 story:{
  init:o=>({i:0,miss:0,no:[],a:o.s.map(x=>shuf(idx0(x[1])))}),
  past:(x,k)=>`<div class="stp"><b>${k+1}手目</b><p>${esc(x[0])}</p><p class="did">${esc(x[1][x[2]][0])}</p><p class="rp">${esc(x[1][x[2]][1])}</p></div>`,
  draw(o,s){const x=o.s[s.i];return o.s.slice(0,s.i).map(M.story.past).join('')+(x?`<div class="stp now"><b>${s.i+1}手目<small> / ${o.s.length}</small></b><p>${esc(x[0])}</p>${s.a[s.i].map(k=>`<button type="button" class="opt${s.no.includes(k)?' ng':''}" data-k="${k}"${s.no.includes(k)?' disabled':''}>${esc(x[1][k][0])}</button>${s.no.includes(k)?`<p class="rp">${esc(x[1][k][1])}</p>`:''}`).join('')}</div>`:'')},
  tap(o,s,b){const k=+b.dataset.k;if(k==o.s[s.i][2]){if(s.no.length)s.miss++;s.i++;s.no=[]}else s.no.push(k)},
  left:(o,s)=>o.s.length-s.i,auto:1,
  done:(o,s)=>({n:o.s.length,ok:o.s.length-s.miss,html:o.s.map(M.story.past).join('')})
 }
};

let S=load(K),list=[],idx=0,mode='all',st=null,over=false;
const ALL=idx0(L),box=$('oBox');
const F={all:()=>true,new:i=>S[i]==null,wrong:i=>S[i]===false};
const pass=i=>F[mode]?F[mode](i):mode[0]=='t'?L[i].t==mode.slice(2):L[i].d==mode.slice(2);
function filters(){
 const n=f=>ALL.filter(f).length,op=(v,t)=>`<option value="${v}">${t}</option>`;
 $('oSel').innerHTML=op('all',`すべて（${L.length}問）`)+op('new',`まだ解いていない問題（${n(F.new)}問）`)+op('wrong',`できなかった問題（${n(F.wrong)}問）`)
  +'<optgroup label="種類ごと">'+Object.keys(T).filter(t=>n(i=>L[i].t==t)).map(t=>op('t:'+t,`${T[t][0]}（${n(i=>L[i].t==t)}問）`)).join('')+'</optgroup>'
  +'<optgroup label="分野ごと">'+D.map((d,k)=>[d,k]).filter(x=>n(i=>L[i].d==x[1])).map(x=>op('d:'+x[1],`${x[0][1]}（${n(i=>L[i].d==x[1])}問）`)).join('')+'</optgroup>';
 $('oSel').value=mode;
 const ok=n(i=>S[i]),dn=n(i=>S[i]!=null);
 $('oSum').textContent=`問題の一覧（${dn?`${dn}問に挑戦、${ok}問できた`:'まだ解いていません'}）`;
 $('oMap').innerHTML=ALL.map(i=>`<button type="button" data-i="${i}"><b class="${S[i]?'o':S[i]===false?'x':''}">${S[i]?'○':S[i]===false?'×':'・'}</b><span>${esc(L[i].q)}</span><small>${T[L[i].t][0]}</small></button>`).join('');
}
function build(at){
 list=ALL.filter(pass);
 if(!list.length){const w=mode=='wrong';mode='all';filters();build();$('oI').textContent=w?'できなかった問題はありません。すべてに戻しました。':'まだ解いていない問題はありません。すべてに戻しました。';return}
 idx=Math.max(0,list.indexOf(at??S.pos));show();
}
function show(){
 const i=list[idx],o=L[i],m=M[o.t];over=false;st=m.init(o);S.pos=i;put(K,S);
 box.innerHTML=`<div class="qmeta"><span>${idx+1} / ${list.length}${S[i]==null?'':` ・ 前回 ${S[i]?'○':'×'}`}</span><span>${D[o.d][1]}</span></div>
<b class="ct ty">${T[o.t][0]}</b><div class="qtext" id="oQ">${esc(o.q)}</div><p class="how">${T[o.t][1]}${m.how?m.how(o):''}</p><div id="oA"></div><p class="qinfo" id="oI" role="status"></p><div class="exp" id="oX"></div>
<div class="row qnav n3"><button type="button" class="b g" id="oP"${idx?'':' disabled'}>前へ</button><button type="button" class="b g" id="oR">やり直す</button><button type="button" class="b" id="oN"></button></div>`;
 deco($('oQ'));paint();
 $('oA').onclick=ev=>{const b=ev.target.closest('button');if(!b||over||b.classList.contains('ai'))return;
  const k=[...$('oA').querySelectorAll('button')].indexOf(b),msg=m.tap(o,st,b);$('oI').textContent=msg||'';
  if(m.auto&&!m.left(o,st))return finish();
  paint();const f=$('oA').querySelectorAll('button')[k];if(f&&!f.disabled)f.focus({preventScroll:true});
  if(m.auto){const w=$('oA').querySelector('.now');if(w)near(w)}};
 $('oP').onclick=()=>{idx--;show();up(box)};
 $('oR').onclick=()=>{show();up(box)};
 $('oN').onclick=()=>{if(!over)return finish();
  if(idx<list.length-1){idx++;show()}else if(F[mode]&&mode!='all'){S.pos=null;filters();build()}else{idx=0;show()}up(box)};
}
function paint(){
 const o=L[list[idx]],m=M[o.t],n=m.left(o,st);$('oA').innerHTML=m.draw(o,st);deco($('oA'));
 const b=$('oN');b.disabled=n>0;b.textContent=n?`あと${n}${m.auto?'手':'つ'}`:m.go||'答え合わせ';
}
function finish(){
 const i=list[idx],o=L[i],r=M[o.t].done(o,st),ok=r.ok==r.n;over=true;S[i]=ok;put(K,S);
 $('oA').innerHTML=r.html;deco($('oA'));$('oI').textContent='';
 const x=$('oX');x.className='exp on';x.textContent=(ok?'正解。':o.t=='story'?`${r.n}手のうち、${r.ok}手を1回目で正解。`:`${r.n}つのうち ${r.ok}つ正解。`)+o.x;deco(x);
 const b=$('oN');b.disabled=false;b.textContent=idx<list.length-1?'次へ':'最初から';
 filters();near(x);
}
$('oSel').addEventListener('change',ev=>{mode=ev.target.value;build()});
$('oMap').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;mode='all';filters();build(+b.dataset.i);box.scrollIntoView({block:'start'})});
sure($('oDel'),'もう一度タップで全部消す',()=>{S={};put(K,S);mode='all';filters();build()});
filters();build();
};
