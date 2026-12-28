{
const AWS=[
 ["EC2","Compute Engine","ほぼ同じ。Spot VM も同名の考え方"],
 ["Lambda","Cloud Run functions","イベントで動くサーバーレス関数"],
 ["Fargate / App Runner","Cloud Run","コンテナをサーバーレスで実行"],
 ["EKS","GKE","Kubernetes を生んだのは Google、という点が問われやすい"],
 ["S3 / S3 Glacier","Cloud Storage（Standard〜Archive）","Archive でも取り出しはミリ秒単位"],
 ["RDS","Cloud SQL","MySQL・PostgreSQL・SQL Server"],
 ["Aurora（PostgreSQL）","AlloyDB","AlloyDB Omni でオンプレや他クラウドでも動く"],
 ["Aurora DSQL（近い）","Spanner","グローバル分散かつ強整合のリレーショナル DB。実績の長さが Google の強み"],
 ["DynamoDB","Firestore / Bigtable","アプリ向けは Firestore、超大量分析系は Bigtable"],
 ["Redshift","BigQuery","BigQuery はクラスタ管理が不要なサーバーレス"],
 ["Kinesis","Pub/Sub ＋ Dataflow","取り込みと処理が別製品"],
 ["QuickSight","Looker","セマンティックレイヤーでデータ定義を統一"],
 ["SageMaker / Bedrock","Gemini Enterprise Agent Platform","モデル構築とエージェント構築が1つの基盤"],
 ["API Gateway","Apigee","Apigee は API の収益化・分析まで含む"],
 ["Shield / WAF","Cloud Armor","DDoS と Web 攻撃対策"],
 ["Security Hub / GuardDuty","Security Command Center","設定ミス・脅威の発見と優先順位付け"],
 ["CloudWatch","Cloud Monitoring / Cloud Logging","まとめて Google Cloud Observability"],
 ["アカウント / Organizations の OU","プロジェクト / フォルダ","組織→フォルダ→プロジェクトの階層でポリシーを継承"]
];
const CERTS=[
 ["Foundational","Cloud Digital Leader","cloud-digital-leader","$99","90分","3年","技術者と協働した経験","試験 $60 / Google Skills",1,"cdl"],
 ["Foundational","Generative AI Leader","generative-ai-leader","$99","90分","3年","技術経験は不要","Google Skills",1,"gail"],
 ["Associate","Associate Data Practitioner","data-practitioner","$125","2時間","3年","Google Cloud でのデータ業務 6か月以上","Google Skills",2,"adp"],
 ["Associate","Associate Google Workspace Administrator","associate-google-workspace-administrator","$125","2時間","3年","Workspace 特権管理者の経験 6か月","Google Skills",2,"agwa"],
 ["Associate","Associate Cloud Engineer","cloud-engineer","$125","2時間","3年","Google Cloud の実務 6か月以上","試験 $75 / Google Skills",3,"ace"],
 ["Professional","Cloud Architect","cloud-architect","$200","2時間","2年","業界3年以上（うち Google Cloud 1年以上）","試験 $100 / Google Skills",4,"pca"],
 ["Professional","Cloud Developer","cloud-developer","$200","2時間","2年","業界3年以上（うち Google Cloud 1年以上）","Google Skills",4,"pcd"],
 ["Professional","Cloud DevOps Engineer","cloud-devops-engineer","$200","2時間","2年","業界3年以上（うち Google Cloud での本番運用1年以上）","Google Skills",4,"pdoe"],
 ["Professional","Data Engineer","data-engineer","$200","2時間","2年","業界3年以上（うち Google Cloud 1年以上）","試験 $100 / Google Skills",4,"pde"],
 ["Professional","Machine Learning Engineer","machine-learning-engineer","$200","2時間","2年","業界3年以上（うち Google Cloud 1年以上）","Google Skills",4,"pmle"],
 ["Professional","Cloud Security Engineer","cloud-security-engineer","$200","2時間","2年","業界3年以上（うち Google Cloud 1年以上）","Google Skills",4,"pcse"],
 ["Professional","Security Operations Engineer","security-operations-engineer","$200","2時間","2年","セキュリティ3年以上（うち Google Cloud のツール1年以上）","Google Skills",4,"psoe"],
 ["Professional","Cloud Database Engineer","cloud-database-engineer","$200","2時間","2年","DB・IT 5年以上（うち Google Cloud の DB 2年）","Google Skills",5,"pdbe"],
 ["Professional","Cloud Network Engineer","cloud-network-engineer","$200","2時間","2年","業界3年以上（うち Google Cloud 1年以上）","Google Skills",5,"pcne"],
 ["Professional","Agentic Architect","agentic-architect","$200","2時間","1年","業界3年以上（うちエージェント開発1年以上）","公式ページに記載なし",5,"paa"]
];
const ROUTES=[
 ["営業・企画・管理部門","CDL → GAIL","技術経験なしで受けられる2つ。CDL でクラウド全般、GAIL で生成 AI を押さえると、社内で AI とクラウドの話ができるようになります。"],
 ["インフラ・アプリ開発","CDL（任意）→ ACE → Cloud Architect / Developer / DevOps Engineer","ACE が実務の土台。Professional はどれも設計判断を問うので、ACE の範囲を手で動かしてから進みます。"],
 ["データ分析・データ基盤","ADP → Data Engineer → Machine Learning Engineer","BigQuery 中心の ADP から。SQL が書ければ ACE を経由しなくても始められます。"],
 ["セキュリティ","ACE → Cloud Security Engineer / Security Operations Engineer","IAM とネットワークの基礎は ACE で固めます。SOC 業務なら Security Operations Engineer。"],
 ["AI エージェント開発","GAIL → ACE → Agentic Architect","Agentic Architect は有効期間が1年と、ほかの資格より短い点に注意。"],
 ["社内 IT（Workspace 管理）","Associate Google Workspace Administrator","Google Cloud ではなく Google Workspace の管理者向け。Business Plus エディションでの実機経験が推奨されています。"]
];
const DEAL=[
 ["y","いちばん効果大","無料研修＋バウチャー（¥0）","Google Cloud Japan 主催の2日間オンライン研修。参加と指定学習パスの修了でバウチャー1回分。2026年は3月と9月に開催（いずれも Generative AI Leader 向け）。告知は @googlecloud_jp と Cloud OnAir。"],
 ["y","会社員なら","勤務先がパートナー企業か確認","Google Cloud パートナー企業の社員向けに、無料バウチャーを先着配布するキャンペーンが過去に何度もありました。社内のクラウド担当や Partner Advantage の窓口に聞く価値があります。資格取得補助制度もあわせて確認を。"],
 ["y","学生なら","Career Launchpad で50%オフ","教員がファシリテーターを務める Google Cloud Career Launchpad プログラムを修了すると、CDL または ACE の受験料が50%オフ。大学が参加しているか要確認。"],
 ["y","受験せずに更新","Google Skills で更新","多くの資格は、有効期限の1年前から Google Skills の指定コースやスキルバッジを修了すると、試験を受けずに有効期間が1年延びます。CM Connect と Google Skills を同じメールで連携しておきます。一部のコンテンツは有料です。"],
 ["m","合格後","更新試験は短く安い","合格すると再認定用の50%割引コードが届きます。短い更新試験は CDL $60、ACE $75、Cloud Architect と Data Engineer が $100。"],
 ["m","教材費","学習は無料で完結","Google Skills の学習パスと公式サンプル問題は無料。ACE は無料トライアル（$300 分のクレジット）、ADP は BigQuery サンドボックスで実機練習も無料でできます。"],
 ["n","使えなくなった","Developer Program Premium","以前は年額プランに認定バウチャーが付いていましたが、2026年9月18日で新規・更新を終了。Google AI Pro / Ultra にはバウチャーは付きません。"]
];
const VOICE=[
 ["場面を読んで選ぶ問題が中心","用語を答えるだけの問題より、「この会社の、この条件なら、どの製品・どの進め方か」を選ぶ問題が多めです。CDL は IT の基本用語も出ます。"],
 ["決め手は、文の中の1つの条件","「手間を減らしたい」「費用を抑えたい」「止められない」など。似た選択肢が残ったら、問題文に戻って条件を探します。"],
 ["迷ったら、マネージドで権限は最小","手作業より自動化、自前より Google に任せる製品、広い権限より必要な分だけ。ADP と PCA の体験記に、この向きで絞れたという声がありました。"],
 ["印を付けて先に進む","わからない問題には見直しの印を付け、最後まで解いてから戻ります。このページの「本番形式」も同じ操作で練習できます。"],
 ["日本語が少し硬いことがある","英語から訳した文に戸惑った、という声が何件もあります。意味が取れないときは、製品名と条件だけを拾って読みます。"],
 ["問題数は50問か、それより少なめ","公式は多くの試験で50〜60問ですが、体験記では40〜50問でした。時間は余る人が多めです。"]
];
// 学習ページのある資格：id:[短い名前, どんな資格か, 模擬問題の数, 操作問題の数]（数は validate.js が確かめる）
const PACK={
cdl:["CDL","クラウドの基礎。技術職でない人向け",139,70],
gail:["GAIL","生成 AI の基礎。技術職でない人向け",123,73],
ace:["ACE","構築と運用の基本",154,84],
adp:["ADP","データ活用の基本",125,75],
agwa:["Workspace","Google Workspace の管理",122,71],
pca:["PCA","システム全体の設計",138,93],
pde:["Data","データ基盤の設計",108,50],
pcd:["Developer","アプリの開発",104,80],
pdoe:["DevOps","CI/CD と SRE",108,60],
pcse:["Security","セキュリティの設計",106,52],
pcne:["Network","ネットワークの設計",109,55],
pdbe:["Database","データベースの設計と移行",109,57],
pmle:["ML","機械学習の開発と運用",115,61],
psoe:["SecOps","脅威の検知と対応",117,62],
paa:["Agentic","エージェントの設計",127,73]
};
const PACKS=Object.keys(PACK);
const $=id=>document.getElementById(id);
const app=$('app');
document.querySelectorAll('[data-until]').forEach(x=>{if(Date.now()>=Date.parse(x.dataset.until+'T00:00:00+09:00'))x.remove()});
$('dealList').innerHTML=DEAL.map(d=>`<div><span class="tag ${d[0]}">${d[1]}</span><h3>${d[2]}</h3><p>${d[3]}</p></div>`).join('');
const tok=x=>x.replace(/<code>(.*?)<\/code>/g,(m,c)=>'<code>'+c.split(' ').map(t=>`<span class="tk">${t}</span>`).join(' ')+'</code>');
const cls=x=>/<code>/.test(x)?' class="c"':'';
const dots=n=>'●'.repeat(n)+'○'.repeat(5-n);
const ul=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
const isCase=q=>q[1][0]=='【';
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent};
const AB=window.ABBR||{};
const AKEYS=Object.keys(AB).sort((a,b)=>b.length-a.length);
const ARE=new RegExp('(?<![A-Za-z0-9])('+AKEYS.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-z0-9]| Server\\b|\\.[A-Za-z])','g');
const SKIP='a,button,summary,code,input,select,textarea,.ab,.nod,.term,.seg,.ch,.hl,#tip,nav';
const BLOCK='p,li,td,th,small,h1,h2,h3,h4,.qtext,.exp,.one,.gl div,.r,.dqt';
// 行の終わりで割れると読みにくいものを、つないでおく（コマンドの枠の中は、写して使えるようにそのまま）
// 1) 「--flag」の「--」と、「10 MB」「100 件」の数字だけが残るもの  2) 「方｜法」のように、言葉の途中で割れやすいもの
const WORDS=/方法|といいます|といった|という|として|によって|により|による|について|に対[しす]|もう一度|割り当て|切り替[えわ]|作り替え|問い合わせ|読み書き|書き込み|読み込み|やり取り|取り組み|そのもの|手がかり|間違い|食い違|部署|部門|部品|部屋|部長|方式|(?:双|一)?方向|上書き|下書き|はっきり|(?<=「)はい|はい(?=・)|いくつか|いくつ|ときどき|もうすぐ|もっとも|まとまり|まるごと|まとめ|つなぐ|そろう|なお|すぐ|たとえ|でたらめ|さかのぼ|今日|世の中|役に立|身につけ|引き続き|長続き|結び付|時間切れ|(?:かまい|なり|しれ)?ません|させたい|減らす|がち|体験|そもそも|いつの間にか|(?:ます|です)(?=[。、])|だけ|ずつ|はず|グループ|リソース|リージョン|プロジェクト|ポリシー|オープン|フォルダ|オブジェクト/g;
const JOIN=/--[a-z]|\d (?:[KMGTP]i?[Bb]|[件円人回台行秒分日倍社本年時週つ])/;
function tie(root){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>(JOIN.test(n.data)||n.data.search(WORDS)>=0)&&!n.parentElement.closest('.term,.mono,code')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP});
 while(w.nextNode())w.currentNode.data=w.currentNode.data.replace(/--(?=[a-z])/g,'-\u2060-\u2060').replace(/(\d) (?=[KMGTP]i?[Bb]|[件円人回台行秒分日倍社本年時週つ])/g,'$1\u00a0').replace(WORDS,m=>[...m].join('\u2060'));
}
function deco(root){
 if(!root)return;
 tie(root);if(!AKEYS.length)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest(SKIP))return NodeFilter.FILTER_REJECT;ARE.lastIndex=0;return ARE.test(n.data)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 const seen=new Map();
 for(const n of nodes){
  const blk=n.parentElement.closest(BLOCK)||n.parentElement;
  let set=seen.get(blk);if(!set){set=new Set();seen.set(blk,set)}
  const txt=blk.textContent,t=n.data,f=document.createDocumentFragment();let last=0,hit=false;
  ARE.lastIndex=0;let m;
  while(m=ARE.exec(t)){
   const k=m[1];if(set.has(k)||txt.includes(AB[k][0]))continue;
   set.add(k);hit=true;
   f.append(t.slice(last,m.index));
   const s=document.createElement('span');s.className='ab';s.textContent=k;
   const b=document.createElement('button');b.type='button';b.className='ai';b.dataset.a=k;b.textContent='i';b.setAttribute('aria-label',k+' の正式名を見る');
   s.append(b);f.append(s);last=m.index+k.length;
  }
  if(hit){f.append(t.slice(last));n.replaceWith(f)}
 }
}
const initials=full=>esc(full).replace(/(^|[\s\-\/(,])([A-Za-z])/g,'$1<b>$2</b>');
function tip(k,btn){
 const t=$('tip'),a=AB[k];if(!a)return;
 $('tipK').textContent=k;$('tipF').innerHTML=initials(a[0]);$('tipJ').textContent=a[1];
 t.hidden=false;t.dataset.k=k;tip.from=btn;$('tipX').focus({preventScroll:true});
}
function untip(){const t=$('tip');if(t.hidden)return;t.hidden=true;if(tip.from&&document.contains(tip.from))tip.from.focus({preventScroll:true})}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('.ai');
 if(b){ev.preventDefault();ev.stopPropagation();const t=$('tip');if(!t.hidden&&t.dataset.k==b.dataset.a){untip();return}tip(b.dataset.a,b);return}
 if(ev.target.closest('#tipX')||!ev.target.closest('#tip'))untip();
},true);
document.addEventListener('keydown',ev=>{if(ev.key=='Escape')untip()});

function cases(e){
 return `
<section id="x-case"><div class="w">
  <h2>ケーススタディ</h2>
  <p class="lead">${e.caseLead}</p>
  <div class="dom">${e.cases.map((c,i)=>`<details${i==0?' open':''}><summary><span class="p">${String(i+1).padStart(2,'0')}</span><h3>${c.n}<span class="ct">${c.tag}</span>${c.renew?'<span class="ct n">更新試験にも出る</span>':''}</h3></summary><div class="cols"><p class="one">${c.sum}</p><div><h4>現状</h4>${ul(c.now)}</div><div><h4>主な要件</h4>${ul(c.req)}</div><div class="full"><h4>ケースの言葉から設計を考える</h4><div class="scroll"><table class="stack"><thead><tr><th>ケースの言葉</th><th>設計の方向性</th></tr></thead><tbody>${c.map.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div><p class="src"><a href="${c.pdf}">原文を読む（英語 PDF）</a></p></div></div></details>`).join('')}</div>
</div></section>`;
}

const VLEAD='公開されている合格体験記を読み、共通していた点をまとめました。個人の感想なので、回によって違うことがあります。問題の書き起こしや、流出した問題を載せたサイトは使っていません。';
function voice(e){
 const v=e.voice;
 return `
<section id="x-voice"><div class="w">
  <h2>受けた人の声：実際はどんな試験？</h2>
  <p class="lead">${VLEAD}</p>
  <p class="one vn">${v.note}</p>
  <div class="routes">${v.pts.map(p=>`<div><b>${p[0]}</b><p>${p[1]}</p></div>`).join('')}</div>
  <details class="aws" style="margin-top:12px"><summary>読んだ記事（${v.src.length}件）</summary><ul class="srcs">${v.src.map(s=>`<li><a href="${s[1]}">${s[0]}</a><span>${s[2]}</span></li>`).join('')}</ul></details>
</div></section>
`;
}

function tabs(cur){
 const t=$('tabs');t.innerHTML=[["list","資格一覧"]].concat(PACKS.map(k=>[k,PACK[k][0]])).map(([k,l])=>`<a href="#${k}"${k==cur?' aria-current="page"':''}>${l}</a>`).join('');
 const a=t.querySelector('[aria-current]');if(a)t.scrollLeft=cur=='list'?0:a.offsetLeft-t.offsetLeft-(t.clientWidth-a.offsetWidth)/2;
}

const sum=j=>PACKS.reduce((a,k)=>a+PACK[k][j],0);
// これまでに解いた問題の数（模擬問題＋操作問題）
const doneOf=k=>['','-ops'].reduce((a,x)=>a+Object.keys(load(k+'-quiz-v1'+x)).filter(i=>/^\d+$/.test(i)).length,0);
function hub(){
 tabs('list');
 const lv=[["Foundational","$99",99,"CDL・GAIL"],["Associate","$125",125,"ACE・ADP・Workspace 管理者"],["Professional","$200",200,"Cloud Architect など10資格"]];
 app.innerHTML=`
<header class="hero">
  <div class="t">
    <h1>Google Cloud 認定資格、どれから受ける？</h1>
    <p>Google Cloud の認定資格は全15種類。易しい順に Foundational・Associate・Professional の3段階です。最初の1つなら、技術経験が要らない <strong>Cloud Digital Leader</strong> か <strong>Generative AI Leader</strong>。そこから職種に合わせて Associate、Professional へ進みます。${PACKS.length==CERTS.length?'15資格すべてに学習ページがあり':`下の${PACKS.length}資格には学習ページがあり`}、合わせて <strong>模擬問題 ${sum(2)}問</strong> と、タップで動かして解く <strong>操作問題 ${sum(3)}問</strong> を収録しています。</p>
    ${["Foundational","Associate","Professional"].map(l=>[l,PACKS.filter(k=>CERTS.find(c=>c[9]==k)[0]==l)]).filter(x=>x[1].length).map(([l,ks])=>`<h3 class="ph">${l}</h3><div class="packs">${ks.map(k=>{const p=PACK[k],d=doneOf(k),n=p[2]+p[3];return `<a href="#${k}"><b>${p[0]}</b><span>${p[1]}</span><i class="pg"><i style="width:${d/n*100}%"></i></i><small>${d?`${d} / ${n}問`:`${n}問`}</small></a>`}).join('')}</div>`).join('')}
  </div>
  <div class="chart" aria-label="レベルと受験料">
    <h3>レベルと受験料（税別）</h3>
    <div class="bar">${lv.map(l=>`<div><i style="width:${l[2]/200*92}%">${l[1]}</i><small>${l[0]} ・ ${l[3]}</small></div>`).join('')}</div>
    <h3 style="margin-top:18px">有効期間</h3>
    <div class="bar"><div><i style="width:92%">3年</i><small>Foundational と Associate</small></div><div><i style="width:61%">2年</i><small>Professional</small></div><div><i style="width:31%">1年</i><small>Agentic Architect</small></div></div>
  </div>
</header>
<section id="routes"><div class="w">
  <h2>職種別のおすすめ順</h2>
  <p class="lead">受験に前提条件はなく、どれからでも受けられます。ただし Associate と Professional は実務経験が推奨されているので、下の順で積み上げると無駄がありません。</p>
  <div class="routes">${ROUTES.map(r=>`<div><b>${r[0]}</b><div class="r">${r[1]}</div><p>${r[2]}</p></div>`).join('')}</div>
</div></section>
<section id="voices"><div class="w">
  <h2>受けた人の声に共通すること</h2>
  <p class="lead">${VLEAD}試験ごとのくわしい内容と、読んだ記事の一覧は、各資格のページの「受験者の声」にあります。X の投稿も探しましたが、多くは合格の報告だけで、中身にふれたものはわずかでした。</p>
  <div class="routes">${VOICE.map(p=>`<div><b>${p[0]}</b><p>${p[1]}</p></div>`).join('')}</div>
</div></section>
<section id="all"><div class="w">
  <h2>全15資格の一覧</h2>
  <p class="lead">すべて日本語で受験でき、50〜60問（Data Engineer は40〜50問）の選択式です。難易度は推奨経験と出題範囲からの目安（●が多いほど難しい）。学習ページがある資格は名前から開けます。</p>
  <div class="scroll"><table class="stack"><thead><tr><th>レベル</th><th>資格</th><th>受験料</th><th>時間</th><th>有効</th><th>推奨経験</th><th>更新方法</th><th>難易度</th></tr></thead><tbody>${CERTS.map(c=>`<tr><td>${c[0]}</td><td>${c[9]?`<a href="#${c[9]}">${c[1]}</a> <small class="off">学習ページ</small>`:`<strong>${c[1]}</strong> <a class="off" href="https://cloud.google.com/learn/certification/${c[2]}">公式ページ</a>`}</td><td class="nw">${c[3]}</td><td class="nw">${c[4]}</td><td class="nw">${c[5]}</td><td>${c[6]}</td><td>${c[7]}</td><td><span class="dots" role="img" aria-label="難易度 5段階中${c[8]}">${dots(c[8])}</span></td></tr>`).join('')}</tbody></table></div>
</div></section>`;
 $('exLinks').innerHTML='';
 deco(app);
}

function exam(e){
 tabs(e.id);
 const wd=s=>s.split(/[ \/（）()]+/).filter(Boolean),xw=(e.awsExtra||[]).map(r=>wd(r[0]));/* 追加分と同じ行は、共通の表から外す */
 const aws=(e.aws?AWS.filter(r=>{const w=wd(r[0]);return !w.every(a=>xw.some(x=>x.includes(a)&&x.every(b=>w.includes(b))))}):[]).concat(e.awsExtra||[]),cmp=e.cmp||["AWS","Google Cloud"];/* cmp は対応表の見出し（元の製品, Google 側） */
 const max=Math.max(...e.bars.map(b=>b[2]));
 app.innerHTML=`
<header class="hero">
  <div class="t">
    <span class="lv" style="align-self:flex-start">${e.level} ・ ${e.name}</span>
    <h1>${e.title}</h1>
    <p>${e.lead}</p>
    <div class="facts">${e.facts.map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
    <div class="row cta"><button type="button" class="b" data-go="x-quiz">模擬問題（${e.q.length}問）</button>${e.ops?`<button type="button" class="b" data-go="x-ops">操作問題（${e.ops.length}問）</button>`:''}<button type="button" class="b g" data-go="x-drill">10問ドリル</button></div>
  </div>
  <div class="chart" aria-label="出題比率">
    <h3>出題比率（試験ガイド ${e.guide}）</h3>
    <div class="bar">${e.bars.map(b=>`<div><i style="width:${b[2]/max*92}%">${b[2]}%</i><small>${b[1]}</small></div>`).join('')}</div>
  </div>
</header>
<div class="w"><div class="sub scroll">${[["x-start","用語"],["x-plan","学習プラン"],["x-voice","受験者の声"],["x-dom","分野別の要点"]].concat(e.cases?[["x-case","ケーススタディ"]]:[],[["x-prod","早見表"],["x-drill","ドリル"]],e.ops?[["x-ops","操作問題"]]:[],[["x-quiz","模擬問題"],["save","お得に受験"],["apply","申し込み"]]).map(s=>`<button data-go="${s[0]}">${s[1]}</button>`).join('')}</div></div>

<section id="x-start"><div class="w">
  <h2>はじめての人は、用語から押さえる</h2>
  <p class="lead">${e.startLead}</p>
  <div class="steps">
    <div><h3>下の用語を一通り読む</h3><p>${e.gl.length}語ほど。意味がぼんやり分かれば十分です（30分）。</p></div>
    <div><h3>模擬問題を5問だけ解く</h3><p>今の実力と、試験の「問われ方」を先に体験します。間違えて当然です。</p></div>
    <div><h3>学習プランに沿って進める</h3><p>公式の無料教材（Google Skills）で1分野ずつ。分からない言葉はこの用語集に戻ります。</p></div>
  </div>
  <label for="gq" style="font-weight:700;display:block;margin-bottom:4px">用語ミニ辞典</label>
  <input type="search" id="gq" placeholder="用語をさがす" autocomplete="off">
  <div class="gl short" id="gloss">${e.gl.map(g=>`<div data-k="${(g[0]+g[1]+g[2]).toLowerCase()}"><b>${g[0]}</b><p>${g[1]}</p><small>${g[2]}</small></div>`).join('')}</div>
  <div class="row"><button class="b g" id="glMore">すべての用語を見る（${e.gl.length}語）</button></div>
</div></section>

<section id="x-plan"><div class="w">
  <h2>学習プラン</h2>
  <p class="lead">${e.planLead}</p>
  <div class="plan">${e.plan.map(p=>`<div><b>${p[0]}</b><h3 style="margin-top:6px">${p[1]}</h3><p>${p[2]}</p></div>`).join('')}</div>
</div></section>

${voice(e)}
<section id="x-dom"><div class="w">
  <h2>分野別の要点</h2>
  <p class="lead">${e.domLead}</p>
  <div class="dom">${e.dom.map((d,i)=>`<details${i==0?' open':''}><summary><span class="p">${d.p}</span><h3>${d.t}</h3></summary><div class="cols"><p class="one">${e.one[i]}</p>${d.c.map(c=>`<div><h4>${c[0]}</h4>${ul(c[1])}</div>`).join('')}</div></details>`).join('')}</div>
</div></section>
${e.cases?cases(e):''}

<section id="x-prod"><div class="w">
  <h2>${e.prodTitle}</h2>
  <p class="lead">${e.prodLead}</p>
  <div class="scroll"><table class="stack"><thead><tr>${e.prodHead.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${e.prod.map(r=>`<tr><td>${r[0]}</td><td${cls(r[1])}><strong>${tok(r[1])}</strong></td><td${cls(r[2])}>${tok(r[2])}</td></tr>`).join('')}</tbody></table></div>
  ${aws.length?`<details class="aws" style="margin-top:24px"><summary>${cmp[0]} を知っている人向け：対応表（${aws.length}行）</summary>
    <p class="lead" style="margin:0 0 12px">${cmp[0]} の知識がある人は、名前を置き換えると覚えやすくなります。ただし機能が完全に一致するわけではありません。試験は Google 側の特徴を問うので、右の列を意識してください。</p>
    <div class="scroll"><table class="stack"><thead><tr><th>${cmp[0]}</th><th>${cmp[1]}</th><th>特徴・注意点</th></tr></thead><tbody>${aws.map(r=>`<tr><td>${r[0]}</td><td><strong>${r[1]}</strong></td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
  </details>`:''}
</div></section>

<section id="x-drill"><div class="w">
  <h2>ドリル：スキマ時間に1セット10問</h2>
  <p class="lead">用語集・早見表・略語から自動で作る練習です。片手で操作できるよう、答えるボタンと「次へ」は画面の下側にまとめました。単語カードは左右にスワイプしても進めます。</p>
  <div class="chips" id="dMode" role="group" aria-label="ドリルの種類"></div>
  <div class="dbox" id="dBox" aria-live="polite"></div>
</div></section>

${e.ops?`<section id="x-ops"><div class="w">
  <h2>操作問題（${e.ops.length}問）</h2>
  <p class="lead">手順を並べる、図を組み立てる、コマンドや設定画面を完成させる。すべてタップだけで動かせます。${e.lab?'本番では、選択式に受かったあとに、手を動かすラボ（実技）があります。':'本番は選択式だけですが、'}自分で組み立てると、理由と一緒に覚えられます。設定画面は学習用に簡単にしたもので、実際の画面とは並びや初めの値が違います。</p>
  <div class="opsw"><label class="flt"><span>出題範囲</span><select id="oSel"></select></label>
  <div class="qcard" id="oBox"></div>
  <details class="oall"><summary id="oSum"></summary><div id="oMap"></div><div class="row"><button type="button" class="b g" id="oDel">操作問題の成績を消す</button></div></details></div>
</div></section>
`:''}
<section id="x-quiz"><div class="w">
  <h2>模擬問題（${e.q.length}問）</h2>
  <p class="lead">試験ガイドの範囲から作ったオリジナル問題です。成績はこのブラウザにだけ保存され、閉じても続きから始められます。</p>
  <div class="chips" id="qMode" role="group" aria-label="問題の解き方"><button type="button" data-v="p">練習<small>1問ずつ解説が出る</small></button><button type="button" data-v="m">本番形式<small>時間つき・最後に採点</small></button></div>
  <div class="quiz" id="qPrac">
    <div>
      <label class="flt"><span>出題範囲</span><select id="filter"></select></label>
      <div class="qcard" id="qCard">
        <div class="qmeta"><span id="qNo"></span><span id="qDom"></span></div>
        <div class="qtext" id="qText"></div>
        <div id="qCase"></div>
        <div id="qOpts"></div>
        <p class="qinfo" id="qInfo" role="status"></p>
        <button type="button" class="b go" id="qGo" hidden>回答する</button>
        <div class="exp" id="qExp"></div>
        <div class="row qnav"><button type="button" class="b g" id="prev">前へ</button><button type="button" class="b" id="next">次へ</button></div>
      </div>
    </div>
    <aside>
      <div class="score"><b id="pct">0%</b><p id="cnt">まだ解いていません</p></div>
      <div class="sbar" id="sbar"></div>
      <label class="chk"><input type="checkbox" id="again"> 答えた問題も、答えを隠して解き直す</label>
      <div class="row"><button type="button" class="b g" id="wrongOnly">間違えた問題だけ</button><button type="button" class="b g" id="shuffle">順番をシャッフル</button><button type="button" class="b g" id="reset">成績をリセット</button></div>
    </aside>
  </div>
  <div class="mock" id="qMock" hidden></div>
</div></section>`;
 $('exLinks').innerHTML='<li><b>'+e.name+'</b>：'+e.links.map(l=>`<a href="${l[1]}">${l[0]}</a>`).join(' ・ ')+'</li>';
 app.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.go).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})));
 const gq=$('gq'),gl=$('gloss'),gm=$('glMore'),glab=`すべての用語を見る（${e.gl.length}語）`;
 gm.addEventListener('click',()=>{const s=gl.classList.toggle('short');gm.textContent=s?glab:'閉じる'});
 gq.addEventListener('input',()=>{const v=gq.value.trim().toLowerCase();if(v){gl.classList.remove('short');gm.textContent='閉じる'}gl.querySelectorAll('div').forEach(d=>d.classList.toggle('hide',!!v&&!d.dataset.k.includes(v)))});
 quiz(e);
 drill(e);
 if(e.ops)OPS(e,{$,esc,deco,load,put,up,near,shuf,sure});
 deco(app);
}

const isMulti=q=>Array.isArray(q[3]);
const ask=q=>q[1]+(/(か|は|ください|[？?])[。？?]?$/.test(q[1])?'':'最も適したものはどれですか？');
const right=(q,a)=>isMulti(q)?Array.isArray(a)&&a.length==q[3].length&&a.every(x=>q[3].includes(x)):a===q[3];
const hms=ms=>{const s=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),p=x=>String(x).padStart(2,'0');return (h?h+':'+p(m):m)+':'+p(s%60)};
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(x){return {}}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(x){}};
const up=el=>{if(el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start',behavior:reduce()?'auto':'smooth'})};
// 1回目のタップで確認の文に変わり、2回目で実行する（この画面では confirm() が使えないため）
function sure(btn,msg,fn){
 const off=()=>{clearTimeout(btn._t);btn._t=0;btn.textContent=btn._l};
 btn.addEventListener('click',()=>{
  if(btn._t){if(Date.now()-btn._a<400)return;off();fn();return}
  const m=typeof msg=='function'?msg():msg;if(!m)return fn();
  btn._l=btn.textContent;btn._a=Date.now();btn.textContent=m;btn._t=setTimeout(off,6000);
 });
}

function quiz(e){
 const Q=e.q,D=e.bars,K=e.key,ALL=Q.map((q,i)=>i);
 let S=load(K);
 const save=()=>put(K,S);
 const seed=[...e.id].reduce((a,c)=>a*31+c.charCodeAt(0),7)>>>0;
 const mk=t=>()=>{t=(t+0x6D2B79F5)>>>0;let x=Math.imul(t^t>>>15,1|t);x=(x+Math.imul(x^x>>>7,61|x))^x;return((x^x>>>14)>>>0)/4294967296};
 const mix=(a,r)=>{for(let k=a.length-1;k>0;k--){const j=Math.floor(r()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
 const slot=mix(Q.map((q,i)=>i%4),mk(seed));
 const perm=i=>{const q=Q[i],r=mk(seed+i*2654435761);
  if(isMulti(q))return mix(q[2].map((x,k)=>k),r);
  const o=mix(q[2].map((x,k)=>k).filter(k=>k!=q[3]),r);o.splice(Math.min(slot[i],o.length),0,q[3]);return o};
 const name=k=>'ABCDE'[k];
 const answer=i=>{const P=perm(i);return [].concat(Q[i][3]).map(k=>P.indexOf(k)).sort().map(name).join(' と ')};
 const opts=i=>perm(i).map((j,k)=>`<button type="button" class="opt${isMulti(Q[i])?' mu':''}" data-j="${j}">${name(k)}. ${esc(Q[i][2][j])}</button>`).join('');
 const caseOf=q=>{const m=/^【(.+?)】/.exec(q[1]);return m&&(e.cases||[]).find(c=>c.n.startsWith(m[1]))};
 const caseBox=(el,q)=>{const c=caseOf(q);el.innerHTML=c?`<details class="cd"><summary>${c.n} の要約を開く</summary><p>${c.sum}</p><h4>現状</h4>${ul(c.now)}<h4>主な要件</h4>${ul(c.req)}</details>`:'';deco(el)};
 const two=q=>isMulti(q)?'<b class="ct">2つ選ぶ</b>':'';
 // タップで選ぶ・外す。2つ選ぶ問題は2つまで
 function choose(wrap,b,q,sel,say){
  const j=+b.dataset.j;
  if(!isMulti(q))sel=[j];
  else if(sel.includes(j))sel=sel.filter(x=>x!=j);
  else if(sel.length<q[3].length)sel=sel.concat(j);
  else{say('選べるのは2つまでです。外すときは、もう一度タップします。');return sel}
  say('');paint(wrap,sel);return sel}
 const paint=(wrap,sel)=>wrap.querySelectorAll('.opt').forEach(b=>{const on=sel.includes(+b.dataset.j);b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});

 // ---- 練習 ----
 let list=[],idx=0,mode='all',set=[],sel=[],did={};
 const redo=()=>mode=='wrong'||mode=='set'||$('again').checked; // 前の答えを隠して解き直す
 const F={all:()=>true,new:i=>S[i]==null,wrong:i=>S[i]===false,multi:i=>isMulti(Q[i]),case:i=>isCase(Q[i]),set:i=>set.includes(i)};
 const info=t=>{$('qInfo').textContent=t};
 function filters(){
  const n=k=>ALL.filter(F[k]).length,o=(v,t)=>`<option value="${v}">${t}</option>`;
  $('filter').innerHTML=o('all',`全分野（${Q.length}問）`)+o('new',`まだ解いていない問題（${n('new')}問）`)+o('wrong',`間違えた問題（${n('wrong')}問）`)
   +(set.length?o('set',`本番形式で間違えた問題（${set.length}問）`):'')+(n('multi')?o('multi',`2つ選ぶ問題だけ（${n('multi')}問）`):'')+(n('case')?o('case',`ケース問題だけ（${n('case')}問）`):'')
   +'<optgroup label="分野ごと">'+D.map((d,k)=>o(k,`${d[1]}（${ALL.filter(i=>Q[i][0]==k).length}問）`)).join('')+'</optgroup>';
  $('filter').value=mode;
 }
 function build(rnd){
  list=ALL.filter(F[mode]||(i=>Q[i][0]==mode));
  if(!list.length){const w=mode=='wrong';mode='all';filters();build(rnd);info(w?'間違えた問題はありません。全分野に戻しました。':'まだ解いていない問題はありません。全分野に戻しました。');return}
  if(rnd)list=shuf(list);
  did={};idx=Math.max(0,list.indexOf(S.pos));show();
 }
 function show(){
  const i=list[idx],q=Q[i],a=redo()&&!did[i]?null:S[i+'a'];
  S.pos=i;save();sel=[];info('');
  $('qNo').textContent=`問 ${idx+1} / ${list.length}`;
  $('qDom').innerHTML=two(q)+D[q[0]][1];
  $('qText').textContent=ask(q);deco($('qText'));
  caseBox($('qCase'),q);
  $('qOpts').innerHTML=opts(i);tie($('qOpts'));
  $('qGo').hidden=!isMulti(q);goLabel(q);
  $('qExp').className='exp';$('qExp').textContent='';
  if(a!=null)mark(a,false);
  $('prev').disabled=idx==0;
  $('next').textContent=idx<list.length-1?'次へ':mode=='new'||mode=='wrong'?'残りを見る':'最初から';
 }
 const goLabel=q=>{const g=$('qGo'),n=isMulti(q)?q[3].length-sel.length:0;g.disabled=n>0;g.textContent=n?`あと${n}つ選ぶ`:'回答する'};
 function mark(a,rec){
  const i=list[idx],q=Q[i],ok=right(q,a),T=[].concat(q[3]),Y=[].concat(a);
  $('qOpts').querySelectorAll('.opt').forEach(b=>{const k=+b.dataset.j;b.disabled=true;b.classList.remove('sel');if(T.includes(k))b.classList.add('ok');else if(Y.includes(k))b.classList.add('ng')});
  $('qGo').hidden=true;info('');
  $('qExp').className='exp on';
  $('qExp').textContent=(ok?'正解。':`不正解。正解は ${answer(i)}。`)+q[4];deco($('qExp'));
  if(rec){did[i]=1;S[i]=ok;S[i+'a']=a;save();stats();near($('qExp'))}
 }
 function stats(){
  const done=ALL.filter(i=>S[i]!=null),ok=done.filter(i=>S[i]);
  $('pct').textContent=done.length?Math.round(ok.length/done.length*100)+'%':'0%';
  $('cnt').textContent=done.length?`${done.length}問中 ${ok.length}問正解（全${Q.length}問）`:'まだ解いていません';
  $('sbar').innerHTML=bars(ALL.filter(i=>S[i]!=null),i=>S[i]);
  filters();
 }
 const bars=(ids,good)=>D.map((d,k)=>{const a=ids.filter(i=>Q[i][0]==k),p=a.length?Math.round(a.filter(good).length/a.length*100):0;return `<div><span>${d[0]}</span><s><u style="width:${p}%"></u></s><span>${a.length?p+'%':'—'}</span></div>`}).join('');
 $('qOpts').addEventListener('click',ev=>{const b=ev.target.closest('.opt'),q=Q[list[idx]];if(!b||b.disabled)return;if(!isMulti(q))return mark(+b.dataset.j,true);sel=choose($('qOpts'),b,q,sel,info);goLabel(q)});
 $('qGo').addEventListener('click',()=>mark(sel,true));
 $('next').addEventListener('click',()=>{if(idx<list.length-1){idx++;show()}else if(mode=='new'||mode=='wrong'){S.pos=null;filters();build()}else{idx=0;show()}up($('qCard'))});
 $('prev').addEventListener('click',()=>{if(idx>0){idx--;show();up($('qCard'))}});
 $('filter').addEventListener('change',ev=>{mode=ev.target.value;build()});
 $('wrongOnly').addEventListener('click',()=>{mode='wrong';filters();build();up($('qCard'))});
 $('shuffle').addEventListener('click',()=>{S.pos=null;build(true);up($('qCard'))});
 $('again').addEventListener('change',()=>{did={};show()});
 sure($('reset'),'もう一度タップで全部消す',()=>{S={};save();mode='all';stats();build()});
 swipe($('qCard'),d=>{d<0?$('next').click():$('prev').click()});

 // ---- 本番形式 ----
 const MK=K+'-mock',box=$('qMock'),per=e.mins/50*60000,GOAL=.8;
 let M=load(MK),view='set',last=performance.now(),beat=0;
 for(const k of ['run','last'])if(M[k]&&M[k].ids.some(i=>!Q[i]))delete M[k];
 const msave=()=>put(MK,M);
 const answered=(r,i)=>r.a[i]!=null&&(!isMulti(Q[i])||r.a[i].length==Q[i][3].length);
 const min=ms=>Math.max(1,Math.round(ms/60000));
 // 出題比率どおりに選ぶ。まだ解いていない問題を先に使う
 function paper(n){
  const w=D.map(d=>n*d[2]/100),left=w.map(Math.floor),out=[];
  w.map((x,k)=>[x-left[k],k]).sort((a,b)=>b[0]-a[0]).slice(0,n-left.reduce((a,b)=>a+b,0)).forEach(x=>left[x[1]]++);
  const fresh=f=>{const a=shuf(ALL.filter(f));return a.filter(i=>S[i]==null).concat(a.filter(i=>S[i]!=null))};
  const take=(a,lim)=>{for(const i of a){if(lim<=0)return;if(left[Q[i][0]]>0){out.push(i);left[Q[i][0]]--;lim--}}};
  if(e.cases){const c=shuf(e.cases).slice(0,2),cap=Math.round(n/4);take(fresh(i=>caseOf(Q[i])==c[0]),Math.ceil(cap/2));take(fresh(i=>caseOf(Q[i])==c[1]),cap-out.length)}
  const nc=out.length;
  D.forEach((d,k)=>take(fresh(i=>Q[i][0]==k&&!isCase(Q[i])),left[k]));
  return out.slice(0,nc).concat(shuf(out.slice(nc)));
 }
 function draw(v){view=v;({set:vSet,q:vQ,grid:vGrid,res:vRes})[v]()}
 const clock=()=>`<small id="mT">残り ${hms(M.run.left)}</small>`;
 function vSet(){
  const r=M.run,log=M.log||[];
  box.innerHTML=(r?`<div class="qcard"><h3>途中の試験があります</h3><p>${r.ids.length}問中 ${r.ids.filter(i=>answered(r,i)).length}問に回答。残り時間 ${hms(r.left)}。</p><div class="row"><button type="button" class="b" id="mGo">続きから</button><button type="button" class="b g" id="mStop">やめる</button></div></div>`
   :`<p class="mlead">本番と同じ出題割合で選び、最後にまとめて採点します。${e.cases?'最初に、4社のうち2社のケース問題が続けて出ます。':''}まだ解いていない問題から先に使います。画面を閉じている間、時計は止まります。</p>
<div class="chips" id="mSize">${[[10,'すき間時間に'],[25,'本番の半分'],[50,'本番の長さ']].map(x=>`<button type="button" data-n="${x[0]}">${x[0]}問・${min(x[0]*per)}分<small>${x[1]}</small></button>`).join('')}</div>`)
   +(log.length?`<h3 class="mh">これまでの結果</h3><ul class="mlog">${log.map(l=>`<li><b>${Math.round(l.ok/l.n*100)}%</b><span>${l.n}問中 ${l.ok}問正解</span><span>${new Date(l.t).toLocaleDateString('ja-JP',{month:'numeric',day:'numeric'})} ・ ${min(l.s*1000)}分</span></li>`).join('')}</ul>${M.last?'<div class="row"><button type="button" class="b g" id="mLast">前回の結果と解説を見る</button></div>':''}`:'');
  if(r){$('mGo').onclick=()=>{draw('q');up(box)};sure($('mStop'),'もう一度タップでやめる',()=>{delete M.run;msave();draw('set')})}
  else $('mSize').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const n=+b.dataset.n,t=n*per;M.run={ids:paper(n),a:{},f:{},i:0,left:t,total:t};msave();last=performance.now();draw('q');up(box)};
  if($('mLast'))$('mLast').onclick=()=>{draw('res');up(box)};
 }
 function vQ(){
  const r=M.run,i=r.ids[r.i],q=Q[i];let s=[].concat(r.a[i]??[]);
  box.innerHTML=`<div class="qcard"><div class="dp"><i style="width:${(r.i+1)/r.ids.length*100}%"></i></div>
<div class="qmeta"><span>問 ${r.i+1} / ${r.ids.length}</span>${two(q)}</div><div class="qtext" id="mText"></div><div id="mCase"></div><div id="mOpts">${opts(i)}</div><p class="qinfo" id="mInfo" role="status"></p>
<label class="chk"><input type="checkbox" id="mFlag"${r.f[i]?' checked':''}> あとで見直す</label>
<div class="row qnav n3"><button type="button" class="b g" id="mPrev"${r.i?'':' disabled'}>前へ</button><button type="button" class="b g" id="mList">一覧${clock()}</button><button type="button" class="b" id="mNext">${r.i<r.ids.length-1?'次へ':'見直しへ'}</button></div></div>`;
  $('mText').textContent=ask(q);deco($('mText'));caseBox($('mCase'),q);tie($('mOpts'));paint($('mOpts'),s);
  $('mOpts').onclick=ev=>{const b=ev.target.closest('.opt');if(!b)return;s=choose($('mOpts'),b,q,s,t=>{$('mInfo').textContent=t});if(s.length)r.a[i]=isMulti(q)?s:s[0];else delete r.a[i];msave()};
  $('mFlag').onchange=ev=>{if(ev.target.checked)r.f[i]=1;else delete r.f[i];msave()};
  const mv=(d,id)=>{r.i+=d;msave();draw('q');up(box);const b=$(id);(b.disabled?$('mNext'):b).focus({preventScroll:true})};
  $('mPrev').onclick=()=>mv(-1,'mPrev');
  $('mNext').onclick=()=>{if(r.i<r.ids.length-1)mv(1,'mNext');else{draw('grid');up(box)}};
  $('mList').onclick=()=>{draw('grid');up(box)};
 }
 function vGrid(){
  const r=M.run,n=r.ids.length,dn=r.ids.filter(i=>answered(r,i)).length,fl=r.ids.filter(i=>r.f[i]).length;
  box.innerHTML=`<div class="qcard"><h3>見直しの一覧</h3><p>${n}問中 ${dn}問に回答${n-dn?`、未回答 ${n-dn}問`:''}${fl?`、見直しの印 ${fl}問`:''}。番号をタップすると、その問題に戻ります。</p>
<div class="mg">${r.ids.map((i,k)=>{const a=answered(r,i),f=r.f[i];return `<button type="button" data-k="${k}" class="${a?'dn':''}${f?' fl':''}" aria-label="問${k+1}、${a?'回答済み':'未回答'}${f?'、見直しの印':''}">${k+1}</button>`}).join('')}</div>
<p class="lg"><span><i class="dn"></i>回答済み</span><span><i></i>未回答</span><span><i class="fl"></i>見直しの印</span></p>
<div class="row"><button type="button" class="b g" id="mStop">この試験をやめる</button></div>
<div class="row qnav n3"><button type="button" class="b g" id="mBack">戻る</button><button type="button" class="b g" id="mList" disabled>時間${clock()}</button><button type="button" class="b" id="mEnd">採点する</button></div></div>`;
  box.querySelector('.mg').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;r.i=+b.dataset.k;msave();draw('q');up(box)};
  $('mBack').onclick=()=>{draw('q');up(box)};
  sure($('mStop'),'もう一度タップでやめる（採点しません）',()=>{delete M.run;msave();draw('set');up(box)});
  sure($('mEnd'),()=>n-dn?`未回答${n-dn}問。採点する？`:'',()=>finish(false));
 }
 function finish(out){
  const r=M.run;r.out=out;
  r.ids.forEach(i=>{if(answered(r,i)){S[i]=right(Q[i],r.a[i]);S[i+'a']=r.a[i]}});
  M.log=[{t:Date.now(),n:r.ids.length,ok:r.ids.filter(i=>right(Q[i],r.a[i])).length,s:Math.round((r.total-r.left)/1000)}].concat(M.log||[]).slice(0,5);
  M.last=r;delete M.run;save();msave();stats();show();draw('res');up(box);
 }
 function vRes(){
  const r=M.last,good=i=>right(Q[i],r.a[i]),n=r.ids.length,c=r.ids.filter(good).length,bad=r.ids.filter(i=>!good(i)),need=Math.ceil(n*GOAL)-c;
  const text=i=>{const a=r.a[i],P=perm(i);return a==null?'未回答':[].concat(a).sort((x,y)=>P.indexOf(x)-P.indexOf(y)).map(k=>esc(Q[i][2][k])).join(' ／ ')};
  const row=i=>{const q=Q[i],g=good(i);return `<details class="rv"><summary><b class="${g?'o':'x'}" aria-label="${g?'正解':'不正解'}">${g?'○':'×'}</b><span>${esc(q[1])}</span></summary><dl>${g?'':`<dt>あなたの答え</dt><dd>${text(i)}</dd>`}<dt>正解</dt><dd>${[].concat(q[3]).map(k=>esc(q[2][k])).join(' ／ ')}</dd></dl><p class="exp on">${esc(q[4])}</p></details>`};
  box.innerHTML=`<div class="qcard res"><b>${Math.round(c/n*100)}<small>%</small></b><p>${r.out?'時間切れで採点しました。':''}${n}問中 ${c}問正解、かかった時間は ${min(r.total-r.left)}分。${need>0?`目安の8割まで、あと${need}問です。`:'目安の8割に届いています。'}</p>
<div class="sbar">${bars(r.ids,good)}</div>
<div class="row">${bad.length?`<button type="button" class="b" id="mBad">間違えた${bad.length}問を練習する</button>`:''}<button type="button" class="b g" id="mNew">もう一度受ける</button></div>
<h3 class="mh">${bad.length?`間違えた問題と解説（${bad.length}問）`:'全問正解です'}</h3><div id="mRv">${bad.map(row).join('')}</div>
${c?`<div class="row"><button type="button" class="b g" id="mOk">正解した${c}問も見る</button></div>`:''}</div>`;
  deco($('mRv'));
  if($('mBad'))$('mBad').onclick=()=>{set=bad;mode='set';filters();S.pos=null;tab('p');build();up($('x-quiz'))};
  $('mNew').onclick=()=>{draw('set');up(box)};
  if($('mOk'))$('mOk').onclick=ev=>{const d=document.createElement('div');d.innerHTML=r.ids.filter(good).map(row).join('');$('mRv').append(d);deco(d);ev.target.remove()};
 }
 function tab(v){
  $('qMode').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));
  $('qPrac').hidden=v!='p';box.hidden=v!='m';last=performance.now();
 }
 $('qMode').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;tab(b.dataset.v);if(b.dataset.v=='m'&&view=='set')draw('set')});
 swipe(box,d=>{if(view!='q')return;const b=$(d<0?'mNext':'mPrev');if(!b.disabled)b.click()});
 // 画面が見えている間だけ時計を進める
 const tm=setInterval(()=>{
  if(!document.contains(box))return clearInterval(tm);
  const now=performance.now(),d=Math.min(now-last,1500);last=now;
  const r=M.run;if(!r||document.hidden||box.hidden||view=='set'||view=='res')return;
  r.left-=d;const t=$('mT');if(t){t.textContent='残り '+hms(r.left);t.classList.toggle('hot',r.left<r.total*.1)}
  if(r.left<=0){r.left=0;return finish(true)}
  if(++beat%5==0)msave();
 },1000);

 filters();build();stats();draw('set');tab(M.run?'m':'p');
}

document.addEventListener('keydown',ev=>{const z=$('x-quiz');if(!z||/SELECT|INPUT/.test(ev.target.tagName))return;const k={ArrowRight:'next',ArrowLeft:'prev'}[ev.key];if(!k)return;const r=z.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;const b=$('qMock').hidden?$(k):$(k=='next'?'mNext':'mPrev');if(b&&!b.disabled)b.click()});

const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function near(el){const r=el.getBoundingClientRect(),h=innerHeight-90;if(r.bottom>h)scrollBy({top:Math.min(r.bottom-h,r.top-80),behavior:reduce()?'auto':'smooth'})}
function swipe(el,fn){
 if(!el)return;let x0=null,y0=0;
 el.addEventListener('touchstart',ev=>{if(ev.touches.length!=1||ev.target.closest('select,input')){x0=null;return}x0=ev.touches[0].clientX;y0=ev.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',ev=>{if(x0==null)return;const t=ev.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6)fn(dx<0?-1:1)},{passive:true});
}
const shuf=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
function abbrsOf(e){const t=JSON.stringify(e),out=[];for(const k of AKEYS){if(new RegExp('(?<![A-Za-z0-9])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z0-9])').test(t))out.push(k)}return out.sort()}
function mask(text,term){let t=text;for(const w of term.split(/[（）()\/・、]| \/ /).map(x=>x.trim()).filter(x=>x.length>1))t=t.split(w).join('＿＿');return t}
function pick(pool,ans,n){const o=shuf(pool.filter(x=>x!=ans)).filter((x,i,a)=>a.indexOf(x)==i).slice(0,n);return o}

function drill(e){
 const KC=e.id+'-cards-v1',KB=e.id+'-drill-v1';
 let C={},B={};try{C=JSON.parse(localStorage.getItem(KC))||{};B=JSON.parse(localStorage.getItem(KB))||{}}catch(x){}
 const sv=()=>{try{localStorage.setItem(KC,JSON.stringify(C));localStorage.setItem(KB,JSON.stringify(B))}catch(x){}};
 const ab=abbrsOf(e);
 const cards=e.gl.map(g=>({k:'g:'+g[0],f:g[0],b:esc(g[1]),s:g[2]})).concat(ab.map(k=>({k:'a:'+k,f:k,b:initials(AB[k][0]),s:AB[k][1]})));
 const gterms=e.gl.map(g=>g[0]);
 const prodA=e.prod.map(r=>strip(r[1]));
 const abF=ab.map(k=>AB[k][0]);
 const banks={
  term:()=>e.gl.map(g=>({q:mask(g[1],g[0]),sub:'この説明に当てはまる用語は？',a:g[0],o:pick(gterms,g[0],3),note:g[0]+'：'+g[1]})),
  prod:()=>e.prod.map((r,i)=>({q:strip(r[0]),sub:e.prodHead[0]+' → '+e.prodHead[1]+'は？',a:prodA[i],o:pick(prodA,prodA[i],3),note:strip(r[2])})),
  abbr:()=>ab.map(k=>({q:k,sub:'正式名（略さない英語）は？',a:AB[k][0],o:pick(abF,AB[k][0],3),note:k+' = '+AB[k][0]+'。'+AB[k][1],raw:1}))
 };
 const modes=[["card","単語カード",cards.length],["term","用語クイズ",e.gl.length],["prod","早見表クイズ",e.prod.length],["abbr","略語クイズ",ab.length]];
 let m=B.m||'card',set=null;
 const box=$('dBox'),mb=$('dMode');
 const chips=()=>{mb.innerHTML=modes.map(x=>`<button type="button" data-m="${x[0]}" aria-pressed="${x[0]==m}">${x[1]}<small>${x[2]}${x[0]=='card'?'枚':'問'}</small></button>`).join('')};
 mb.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;m=b.dataset.m;B.m=m;sv();chips();set=null;go()});
 // flash cards
 let q=[],showAll=false,open=false;
 function deck(){q=shuf(cards.filter(c=>showAll||!C[c.k]))}
 function card(){
  const known=cards.filter(c=>C[c.k]).length;
  if(!q.length){box.innerHTML=`<div class="fc done"><b class="ft">${known==cards.length?'全部覚えました':'この山は終わりです'}</b><p>覚えた ${known} / ${cards.length}枚</p></div><div class="dbar"><button class="b g" id="fcR">覚えた印を消す</button><button class="b" id="fcA">もう一周</button></div>`;
   sure($('fcR'),'もう一度タップで消す',()=>{C={};sv();showAll=false;deck();card()});$('fcA').onclick=()=>{showAll=known==cards.length;deck();card()};return}
  const c=q[0];open=false;
  box.innerHTML=`<div class="fc" id="fc" role="button" tabindex="0" aria-label="${esc(c.f)}。タップで意味を見る"><div class="fm"><span>残り ${q.length}枚</span><span>覚えた ${known} / ${cards.length}</span></div><b class="ft nod">${esc(c.f)}</b><div class="bk" hidden><p>${c.b}</p><small>${esc(c.s)}</small></div><span class="hint">タップで意味を見る</span></div>
<div class="dbar"><button class="b g" id="fcNo">もう一度</button><button class="b" id="fcOk">覚えた</button></div>
<label class="chk"><input type="checkbox" id="fcAll"${showAll?' checked':''}> 覚えたカードも出す</label>`;
  const fc=$('fc');
  const flip=()=>{open=!open;fc.querySelector('.bk').hidden=!open;fc.querySelector('.hint').textContent=open?'「覚えた」か「もう一度」を選ぶ（左右スワイプでも可）':'タップで意味を見る';fc.classList.toggle('on',open);if(open)deco(fc.querySelector('.bk'))};
  fc.onclick=ev=>{if(!ev.target.closest('.ai'))flip()};
  fc.onkeydown=ev=>{if(ev.key==' '||ev.key=='Enter'){ev.preventDefault();flip()}};
  const no=()=>{q.splice(Math.min(3,q.length),0,q.shift());card()};
  const ok=()=>{C[c.k]=1;sv();q.shift();card()};
  $('fcNo').onclick=no;$('fcOk').onclick=ok;
  $('fcAll').onchange=ev=>{showAll=ev.target.checked;deck();card()};
  swipe(fc,d=>{d>0?ok():no()});
 }
 // multiple choice
 function newSet(src){const all=banks[m]().filter(x=>x.o.length>=2);set={items:src||shuf(all).slice(0,10),i:0,ok:0,wrong:[],ans:null}}
 function mc(){
  if(!set)newSet();
  const S=set;
  if(S.i>=S.items.length){
   const best=B['best_'+m]||0;if(S.ok>best)B['best_'+m]=S.ok;sv();
   box.innerHTML=`<div class="res"><b>${S.ok}<small> / ${S.items.length}</small></b><p>${S.ok==S.items.length?'全問正解です。':'間違えた問題を下にまとめました。'}${best?`これまでの最高は ${Math.max(best,S.ok)}問。`:''}</p>${S.wrong.length?'<ul>'+S.wrong.map(w=>`<li><b>${esc(w.raw?w.q:w.a)}</b>：${esc(w.note)}</li>`).join('')+'</ul>':''}</div>
<div class="dbar">${S.wrong.length?'<button class="b g" id="dW">間違えた問題だけ</button>':''}<button class="b" id="dN">次のセット</button></div>`;
   deco(box.querySelector('.res'));
   $('dN').onclick=()=>{set=null;go();box.scrollIntoView({block:'start',behavior:reduce()?'auto':'smooth'})};
   if($('dW'))$('dW').onclick=()=>{newSet(shuf(S.wrong));go()};
   return}
  const it=S.items[S.i];
  if(!it.order)it.order=shuf([it.a].concat(it.o));
  box.innerHTML=`<div class="dq"><div class="dp"><i style="width:${S.i/S.items.length*100}%"></i></div><div class="fm"><span>${S.i+1} / ${S.items.length}</span><span>正解 ${S.ok}</span></div><small class="ds">${esc(it.sub)}</small><p class="dqt${it.raw?' big nod':''}">${esc(it.q)}</p><div class="dopts">${it.order.map((o,k)=>`<button type="button" class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div><div class="exp" id="dExp"></div></div>
<div class="dbar one1"><button class="b" id="dNext" disabled>答えを選んでください</button></div>`;
  if(!it.raw)deco(box.querySelector('.dqt'));
  box.querySelector('.dopts').onclick=ev=>{const b=ev.target.closest('.opt');if(!b||b.disabled)return;
   const pickd=it.order[+b.dataset.k],good=pickd==it.a;
   box.querySelectorAll('.dopts .opt').forEach(x=>{x.disabled=true;const v=it.order[+x.dataset.k];if(v==it.a)x.classList.add('ok');else if(x==b)x.classList.add('ng')});
   if(good)S.ok++;else S.wrong.push(it);
   const ex=$('dExp');ex.className='exp on';ex.textContent=(good?'正解。':'不正解。正解は「'+it.a+'」。')+it.note;deco(ex);
   const n=$('dNext');n.disabled=false;n.textContent=S.i==S.items.length-1?'結果を見る':'次へ';n.focus({preventScroll:true});near(ex)};
  $('dNext').onclick=()=>{S.i++;mc()};
 }
 function go(){if(m=='card'){if(!q.length&&!go.d){deck();go.d=1}card()}else mc()}
 chips();deck();go.d=1;go();
}

let cur=null;
function route(){
 const h=location.hash.slice(1),v=PACK[h]?h:'list',e=EX[v];
 clearInterval(route.t);
 if(v==cur)return;
 if(v!='list'&&!e){ // 問題データ（exams/*.js）は後から届くので、来るまで待つ
  const t0=Date.now();cur='';tabs(v);
  app.innerHTML='<div class="w" style="padding-block:48px"><h1>'+PACK[v][0]+'</h1><p id="wt">問題を読み込んでいます…</p></div>';
  route.t=setInterval(()=>{if(EX[v])return route();if(Date.now()-t0>15000){clearInterval(route.t);$('wt').innerHTML='問題を読み込めませんでした。通信を確かめて、<button type="button" class="b" id="rl">もう一度読み込む</button>';$('rl').onclick=()=>location.reload()}},50);
  return}
 const first=cur==null;cur=v;
 e?exam(e):hub();
 if(!first||e)scrollTo(0,0);
}
addEventListener('hashchange',route);
route();
}
