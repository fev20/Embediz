(() => {
'use strict';
const data = window.EMBEDIZ;
const study = data.projects.find(p=>p.id==='secure-boot');
const schedule = study?.topics?.map(t=>t.title+' · '+t.period).join(' / ');
const planNote = data.notes.find(n=>n.id==='beyond-doom');
if(planNote && study?.topics) planNote.sections = study.topics.map(t=>({title:t.title+' · '+t.period,text:t.summary}));
const main = typeof document === 'undefined' ? null : document.getElementById('main');
const arrow = '<span aria-hidden="true">↗</span>';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags = list => `<div class="tags">${list.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}</div>`;
const eyebrow = (num,text) => `<div class="eyebrow"><span class="section-index">${num}</span> ${text}</div>`;
const breadcrumb = (name,parent='') => `<div class="breadcrumb"><a href="#/">홈</a><span>/</span>${parent?`<a href="#/${parent==='프로젝트'?'research':'notes'}">${parent}</a><span>/</span>`:''}<span>${esc(name)}</span></div>`;

function boardArt() {
let pins='', components='';
for(let i=0;i<8;i++){let p=214+i*12;pins+=`<path d="M${p} 160v-12M${p} 263v12M198 ${174+i*11}h-12M315 ${174+i*11}h12"/>`;}
for(let i=0;i<6;i++)components+=`<rect x="${350+i*12}" y="211" width="6" height="20" rx="1" fill="#8b9589"/><rect x="${350+i*12}" y="216" width="6" height="10" fill="#282e29"/>`;
return `<svg viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MIPS 프로세서와 브라우저 화면을 연결한 개념 일러스트"><defs><linearGradient id="pcb" x2="1" y2="1"><stop stop-color="#3a4c3d"/><stop offset="1" stop-color="#24372c"/></linearGradient><linearGradient id="chip" x2="0" y2="1"><stop stop-color="#333c35"/><stop offset="1" stop-color="#151f19"/></linearGradient><filter id="shadow" x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="0" dy="17" stdDeviation="17" flood-color="#142a18" flood-opacity=".18"/></filter><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" fill="none" stroke="#698163" stroke-width=".3" opacity=".3"/></pattern></defs>
<path d="M80 350h-32v-40M495 70h40v40" stroke="#a5b09b" fill="none"/><text x="47" y="295" font-family="monospace" font-size="9" fill="#8a9682" transform="rotate(-90 47 295)">HARDWARE / FIRMWARE</text>
<g transform="translate(-4 22) rotate(-9 300 225)" filter="url(#shadow)"><rect x="91" y="74" width="420" height="286" rx="15" fill="#1d2d22"/><rect x="91" y="68" width="420" height="286" rx="15" fill="url(#pcb)" stroke="#718365" stroke-width="1.5"/><rect x="101" y="78" width="400" height="266" fill="url(#grid)"/>
${[ [110,87],[492,87],[110,335],[492,335] ].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#b1b7a0"/><circle cx="${x}" cy="${y}" r="3.5" fill="#26392a"/>`).join('')}
<g stroke="#718361" fill="none" stroke-width="1.2" opacity=".45"><path d="M250 148V112H350V138H365M186 195H164V147H154M327 235H408V262H445M250 275V310H150V289"/></g><g stroke="#b9bdac" stroke-width="3">${pins}</g>
<rect x="197" y="159" width="118" height="104" rx="3" fill="url(#chip)" stroke="#56634e"/><circle cx="207" cy="170" r="2" fill="#a6b197"/><text x="256" y="198" text-anchor="middle" fill="#bfc9b5" font-family="monospace" font-size="10">INGENIC</text><text x="256" y="223" text-anchor="middle" fill="#f1f2e8" font-family="monospace" font-size="21">MIPS32</text><text x="256" y="244" text-anchor="middle" fill="#839577" font-family="monospace" font-size="7">EMBEDDED PROCESSOR</text>
<rect x="365" y="115" width="67" height="47" rx="2" fill="#202b23" stroke="#5b6c53"/><text x="398" y="136" text-anchor="middle" font-family="monospace" font-size="8" fill="#aab79c">SPI NOR</text><text x="398" y="149" text-anchor="middle" font-family="monospace" font-size="7" fill="#7b8e6f">FLASH</text>
<g stroke="#b8bfa6" stroke-width="3">${Array.from({length:5},(_,i)=>`<path d="M${376+i*11} 109v6M${376+i*11} 162v6"/>`).join('')}</g>${components}
<rect x="110" y="115" width="44" height="64" rx="3" fill="#65705e" stroke="#9aab8d"/><rect x="110" y="121" width="22" height="52" fill="#313e32"/><rect x="113" y="126" width="10" height="42" fill="#a3ad96"/>
<g fill="#a8b293">${Array.from({length:10},(_,i)=>`<rect x="${170+i*13}" y="330" width="7" height="13" rx="1"/>`).join('')}</g><text x="343" y="315" fill="#aab99d" font-family="monospace" font-size="10">EMBEDIZ / REV.01</text><text x="130" y="307" fill="#94a685" font-family="monospace" font-size="8">UART</text><circle cx="454" cy="262" r="5" fill="#ed6b43"/><circle cx="454" cy="262" r="9" fill="#ed6b43" opacity=".12"/>
<path d="M142 272h16v17h-16z" fill="#1c2e20" stroke="#98a988"/><g fill="#ccca99"><circle cx="146" cy="276" r="2"/><circle cx="153" cy="276" r="2"/><circle cx="146" cy="284" r="2"/><circle cx="153" cy="284" r="2"/></g></g>
<path d="M367 294v32q0 14 14 14h45q15 0 15 15v12" stroke="#e36a3f" stroke-width="2.5" stroke-dasharray="5 4" fill="none"/>
<g transform="translate(307 345)" filter="url(#shadow)"><rect width="223" height="114" rx="5" fill="#f8f8f1" stroke="#c7cebd"/><path d="M0 27h223" stroke="#d4d8cc"/><circle cx="13" cy="14" r="3" fill="#e6653b"/><circle cx="24" cy="14" r="3" fill="#c7cdbf"/><circle cx="35" cy="14" r="3" fill="#c7cdbf"/><text x="79" y="17" fill="#777e70" font-family="monospace" font-size="8">device → browser</text><rect x="11" y="37" width="64" height="65" fill="#253b2b"/><text x="43" y="63" fill="#e9905b" font-family="monospace" font-size="12" text-anchor="middle" font-weight="bold">DOOM</text><path d="M19 94V78l24-8 24 8v16" fill="#526849"/><path d="M31 94V80l12-5 12 5v14" fill="#1c2a20"/><path d="M38 94v-7l5-4 5 4v7" fill="#b3a28b"/><text x="88" y="59" fill="#273c29" font-family="monospace" font-size="11">RUNNING ON MIPS</text><text x="88" y="77" fill="#76816e" font-family="monospace" font-size="9">WebSocket · Canvas</text><circle cx="92" cy="94" r="2.5" fill="#59894c"/><text x="100" y="97" fill="#6d7a63" font-family="monospace" font-size="8">320 × 200 / RGB</text></g>
<g transform="translate(383 26)"><rect width="148" height="29" fill="#e9eee0" stroke="#c3ceb6"/><circle cx="12" cy="15" r="3" fill="#69805d"/><text x="22" y="18" font-family="monospace" font-size="8" fill="#536a47">BUILT TO UNDERSTAND.</text></g>
</svg>`;
}

function cameraArt() {
return `<svg viewBox="0 0 620 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="홈캠과 DOOM 화면 연결 개념 일러스트"><defs><linearGradient id="camBody" x2="1"><stop stop-color="#c5cec0"/><stop offset=".45" stop-color="#f0f1e7"/><stop offset="1" stop-color="#a3b29c"/></linearGradient><linearGradient id="camBase" x2="0" y2="1"><stop stop-color="#e5e8dc"/><stop offset="1" stop-color="#a2b297"/></linearGradient></defs><g stroke="#5f7856" opacity=".23" fill="none"><ellipse cx="240" cy="249" rx="152" ry="30"/><ellipse cx="240" cy="249" rx="115" ry="20"/><path d="M30 250h550M310 40v240"/></g><ellipse cx="231" cy="251" rx="94" ry="12" fill="#101e15" opacity=".35"/>
<g transform="translate(130 45)"><path d="M54 142L41 192q50 25 103 0l-12-50" fill="url(#camBase)"/><ellipse cx="93" cy="190" rx="57" ry="15" fill="#cad3bd"/><ellipse cx="93" cy="191" rx="39" ry="7" fill="#a6b297"/><rect x="28" y="20" width="131" height="145" rx="57" fill="url(#camBody)"/><ellipse cx="94" cy="81" rx="48" ry="49" fill="#18271c"/><ellipse cx="94" cy="81" rx="35" ry="36" fill="#344e3e"/><circle cx="94" cy="81" r="25" fill="#101b15"/><circle cx="94" cy="81" r="16" fill="#244941"/><circle cx="94" cy="81" r="10" fill="#182b29"/><circle cx="88" cy="75" r="5" fill="#6eaba0" opacity=".7"/><circle cx="112" cy="115" r="3" fill="#de7046"/><path d="M70 144h48" stroke="#8d9f83"/><text x="94" y="155" text-anchor="middle" font-family="monospace" fill="#7f9076" font-size="5">EMBEDDED DEVICE</text></g>
<path d="M307 179h28q10 0 10-10v-29q0-10 10-10h20" stroke="#df7646" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/>
<g transform="translate(366 78) rotate(3)"><rect width="181" height="137" rx="4" fill="#1a281c" stroke="#75866a"/><rect width="181" height="21" rx="4" fill="#354b34"/><circle cx="11" cy="10" r="2.5" fill="#e57a4d"/><circle cx="21" cy="10" r="2.5" fill="#6f8063"/><circle cx="31" cy="10" r="2.5" fill="#6f8063"/><text x="113" y="13" fill="#a6b598" font-size="7" font-family="monospace">DOOM / MIPS</text><path d="M8 110V52l81-21 83 21v58" fill="#435341"/><path d="M8 110l52-33V46l29-8 30 8v31l53 33" fill="#6c6c52"/><path d="M60 110V61l29-15 30 15v49" fill="#202f21"/><path d="M68 110V68l21-11 22 11v42" fill="#33432d"/><path d="M77 110V77l12-7 13 7v33" fill="#142317"/><path d="M70 110v-9l12-9h14l13 9v9" fill="#8c8c6e"/><rect x="8" y="113" width="164" height="16" fill="#727158"/><text x="17" y="124" fill="#e6b57a" font-size="9" font-family="monospace">100%</text><text x="130" y="124" fill="#e6b57a" font-size="9" font-family="monospace">50</text></g><text x="365" y="244" fill="#a4b99a" font-family="monospace" font-size="8" letter-spacing="1">DEVICE → WEBSOCKET → BROWSER</text></svg>`;
}
function secureArt(){
let lines='';for(let i=0;i<7;i++) lines+=`<path d="M${230+i*24} 110V${55-i*5}h50M${230+i*24} 215v${26+i*5}h-35M200 ${122+i*13}h-${25+i*8}v-25M394 ${122+i*13}h${25+i*8}v25"/>`;
return `<svg viewBox="0 0 620 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Secure Boot를 상징하는 칩과 잠금장치"><g stroke="#bdc7b3" stroke-width="1" fill="none" opacity=".75">${lines}<circle cx="300" cy="160" r="118" stroke-dasharray="3 7"/><circle cx="300" cy="160" r="140" stroke-dasharray="2 8"/></g><rect x="200" y="105" width="195" height="115" rx="4" fill="#cdd6c2" stroke="#9cae8e"/><rect x="212" y="117" width="171" height="91" rx="2" fill="#dfe5d6" stroke="#b5c3a7"/><path d="M280 150v-14a18 18 0 0 1 36 0v14" stroke="#647e53" stroke-width="5" fill="none"/><rect x="272" y="148" width="52" height="40" rx="4" fill="#6c8359"/><circle cx="298" cy="165" r="4" fill="#dce6d3"/><path d="M298 168v8" stroke="#dce6d3" stroke-width="3"/><rect x="346" y="190" width="74" height="28" fill="#e4ecda" stroke="#9eaf8c"/><text x="383" y="208" text-anchor="middle" font-family="monospace" font-size="9" fill="#647b51">EMBEDIZ 02</text></svg>`;
}
function glitchArt(){return `<svg viewBox="0 0 620 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="글리칭과 프로그램 실행을 상징하는 개념 일러스트"><g fill="none" stroke="#b3a792" opacity=".45"><path d="M70 70h480M70 120h480M70 170h480M70 220h480M120 45v210M220 45v210M320 45v210M420 45v210M520 45v210"/><rect x="70" y="45" width="480" height="210" rx="5"/></g><path d="M88 150h100v-43h58v84h20v-84h65v43h65v-43h60v43h75" fill="none" stroke="#b65936" stroke-width="3"/><circle cx="255" cy="190" r="7" fill="#b65936"/><path d="M255 200v32h100" fill="none" stroke="#b65936" stroke-dasharray="3 4"/><rect x="355" y="217" width="160" height="29" rx="2" fill="#ede6da" stroke="#bba88e"/><text x="435" y="236" text-anchor="middle" font-family="monospace" font-size="10" fill="#866448">GLITCH → DOOM / PLAN</text><text x="90" y="78" font-family="monospace" font-size="9" fill="#8c7960">SUMMER 2027 / TENTATIVE</text></svg>`;}
function projectArt(p){return p.image==='camera'?cameraArt():p.image==='glitch'?glitchArt():secureArt();}
function researchDates(topics){
  return `<dl class="research-dates">${topics.map(t=>`<div><dt>${esc(t.title)}</dt><dd>${esc(t.period)}</dd></div>`).join('')}</dl>`;
}
function projectCard(p){return `<a class="project-card reveal" href="#/project/${p.id}"><div class="project-visual ${p.image}"><span class="visual-number">PROJECT ${p.number} / ${p.year}</span>${projectArt(p)}<span class="visual-label">${p.image==='camera'?'PROOF OF EXECUTION':p.image==='glitch'?'SUMMER / TENTATIVE PLAN':'FIRMWARE / HARDWARE'}</span></div><div class="project-content"><div class="project-topline"><span class="status ${p.status}">${p.statusLabel}</span><span class="project-period">${p.topics?'EMBEDIZ 2차':esc(p.period)}</span></div><h3>${esc(p.title)}${arrow}</h3><p>${esc(p.description)}</p>${p.topics?researchDates(p.topics):tags(p.tags)}</div></a>`;}
function noteRow(n){return `<a class="note-row reveal" href="#/note/${n.id}"><span class="note-category">${esc(n.category)}</span><div><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p></div><span class="note-date">${n.updated||n.date}</span><span class="note-arrow" aria-hidden="true">↗</span></a>`;}
function home(){return `<section class="hero"><div class="container"><div class="hero-grid"><div class="hero-copy reveal"><div class="eyebrow"><span class="dot"></span> 임베디드 보안 · 펌웨어 분석 연구팀</div><h1>작은 기기 안에서,<br>더 큰 <span class="accent">가능성을.</span></h1><p>Embediz는 임베디드 보안과 하드웨어·펌웨어를<br>탐구하는 연구팀입니다. 홈캠 펌웨어 분석과<br>임베디드 기기 대상 DOOM 포팅 과정을 기록합니다.</p><div class="actions"><a class="button" href="#/research">프로젝트 둘러보기 ${arrow}</a><button class="text-link" data-video><span class="play-circle" aria-hidden="true">▶</span> DOOM 시연 보기</button></div></div><div class="hero-art reveal">${boardArt()}</div></div><div class="hero-meta"><div class="meta-intro"><span class="cross">+</span><span>TAKE IT APART.<br>MAKE IT DO MORE.</span></div><div class="meta-item"><strong>08</strong><span>함께 시작한 연구자</span></div><div class="meta-item"><strong>MIPS32</strong><span>첫 번째 실행 환경</span></div><div class="meta-item"><strong>2026—</strong><span>이어지는 탐구</span></div></div></div></section>
<section class="section projects-section"><div class="container"><div class="section-head"><div>${eyebrow('01','SELECTED PROJECTS')}<h2>홈캠에서 시작한 연구.</h2></div><a class="text-link" href="#/research">전체 프로젝트 ${arrow}</a></div><div class="project-grid">${data.projects.map(projectCard).join('')}</div></div></section>
<section class="section"><div class="container about-split"><div>${eyebrow('02','WHAT WE EXPLORE')}<h2>동작을 이해하면,<br><span>다음 가능성</span>이 보입니다.</h2></div><div class="about-copy"><p>“이 카메라에서 DOOM이 돌아갈까?”<br>하나의 질문에서 시작해 하드웨어와 펌웨어를 분석하고,<br>직접 코드를 올려 실행 환경을 이해합니다.</p><div class="research-areas"><div><span>01 / ANALYZE</span><h3>하드웨어·펌웨어 분석</h3><p>칩과 파티션, 부팅 과정이<br>이어지는 구조를 읽습니다.</p></div><div><span>02 / IMPLEMENT</span><h3>임베디드 DOOM 포팅</h3><p>분석한 환경 위에서<br>프로그램을 실행합니다.</p></div><div><span>03 / QUESTION</span><h3>임베디드 보안</h3><p>동작하는 이유에서<br>보호하는 원리로 나아갑니다.</p></div></div></div></div></section>
<section class="section notes-section"><div class="container"><div class="section-head"><div>${eyebrow('03','RESEARCH NOTES')}<h2>과정도, 연구의 일부.</h2></div><a class="text-link" href="#/notes">모든 기록 ${arrow}</a></div><div class="note-list">${data.notes.map(noteRow).join('')}</div></div></section>
<div class="container banner-wrap"><div class="next-banner"><div><div class="eyebrow"><span class="live-dot"></span> EMBEDIZ / 02</div><h2>홈캠 펌웨어와 하드웨어 보안 연구</h2><p>${esc(schedule)}</p></div><a class="text-link" href="#/project/secure-boot">2차 연구 주제와 일정 ${arrow}</a></div></div>`;}
function directoryIntro(num, label, title, text){
  return `<header class="page-heading directory-heading">
    ${eyebrow(num,label)}<h1>${esc(title)}</h1><p>${esc(text)}</p>
  </header>`;
}
function directoryTitle(id,title,key,label){
  return `<div class="directory-title">
    <h2 id="${esc(id)}">${esc(title)}</h2>
    <a class="text-link" href="#/${key}">${esc(label)} ${arrow}</a>
  </div>`;
}
function topicLink(t){return `#/project/${study.id}#${t.id}`;}
function noteLink(index){return `#/note/${planNote.id}#note-${index}`;}
function topicCards(p,linked=false){
  return p.topics.map((t,i)=>{
    const Heading=linked?'h3':'h2';
    const content=`
      ${eyebrow(String(i+1).padStart(2,'0'),esc(t.id))}
      <${Heading} id="title-${esc(t.id)}">${esc(t.title)}${linked?arrow:''}</${Heading}>
      <p>${esc(t.summary)}</p>
      <dl><dt>연구 일정</dt><dd>${esc(t.period)}</dd></dl>`;
    return linked
      ? `<a class="study-topic study-link" href="${topicLink(t)}">${content}</a>`
      : `<section class="study-topic" id="${esc(t.id)}" aria-labelledby="title-${esc(t.id)}">${content}</section>`;
  }).join('');
}
function projectListing(list){
  const others=list.filter(p=>p.id!==study.id);
  const current=list.includes(study)?`<section class="directory-study" aria-labelledby="current-research">
    ${directoryTitle('current-research','Embediz 2차 · 홈캠 보안 연구','project/'+study.id,'프로젝트 자세히 보기')}
    <p class="directory-subtitle">${esc(study.subtitle)}</p>
    <div class="study-topics">${topicCards(study,true)}</div>
  </section>`:'';
  return current+(others.length?`<div class="project-grid other-projects">${others.map(projectCard).join('')}</div>`:'');
}
function projects(){
  const states=[['all','전체'],['planned','2차 연구'],['completed','완료'],['tentative','잠정 계획']];
  return `<div class="container directory">
    ${directoryIntro('01','RESEARCH PROJECTS','프로젝트','홈캠 보안 연구와 1차 DOOM 포팅 결과를 소개합니다.')}
    <div class="filter-bar">
      <div class="filters" role="group" aria-label="프로젝트 분류">
        ${states.map(([id,label],i)=>`<button class="filter${i===0?' active':''}" data-project-filter="${id}" aria-pressed="${i===0}">${label}</button>`).join('')}
      </div>
      <span class="result-count" id="project-count" aria-live="polite">${projectCount(data.projects)}</span>
    </div>
    <section class="listing" aria-label="프로젝트 목록" id="project-results">${projectListing(data.projects)}</section>
  </div>`;
}
function projectCount(list){
  return list.reduce((sum,p)=>sum+(p.topics?.length||1),0)+'개 항목';
}
const section = (id,num,title,body) => `<section id="${id}" class="article-section"><span class="section-number">${num}</span><h2>${title}</h2>${body}</section>`;
function projectDetail(id){
const p=data.projects.find(x=>x.id===id);if(!p)return notFound();
const doom=p.id==='doom-camera';
if(!doom)return followupDetail(p);
const toc=[['overview','프로젝트 소개'],['process','분석과 구현'],['architecture','실행 구조'],['results','확인한 결과'],['demo','시연 영상']];
const contents=
section('overview','01','카메라의 새로운 실행 환경',`<p>화이트햇 스쿨 4기 2차 교육과정에서 진행한 Embediz 프로젝트입니다. JOOAN 홈캠의 하드웨어와 펌웨어를 분석하고, 기존에 제공되지 않던 외부 프로그램인 DOOM을 기기에서 실행했습니다.</p><p>화면과 입력, 파일과 타이머를 함께 사용하는 DOOM을 포팅하며 단순한 파일 변경을 넘어 기기의 실행 환경을 이해하고 연결하는 과정을 경험했습니다.</p>`)+
section('process','02','펌웨어에서 시작한 네 단계',`<ol class="process-list"><li><span class="num">01</span><h3>펌웨어 획득</h3><p>공개 펌웨어와 실장비를 대상으로 펌웨어를 확보하고 분석의 출발점을 마련했습니다.</p></li><li><span class="num">02</span><h3>구조와 흐름 분석</h3><p>파티션과 파일시스템을 구분하고 부팅 스크립트, GoAhead, 프로그램의 실행 조건을 추적했습니다.</p></li><li><span class="num">03</span><h3>DOOM 포팅</h3><p>MIPS 환경에 맞춰 크로스컴파일하고, WebSocket으로 화면 출력과 키 입력 경로를 구현했습니다.</p></li><li><span class="num">04</span><h3>적용과 검증</h3><p>수정 펌웨어를 실기기에 적용한 후 웹 버튼을 통한 실행과 브라우저의 게임 화면 갱신을 확인했습니다.</p></li></ol>`)+
section('architecture','03','게임은 기기에서 실행됩니다.',`<p>브라우저는 화면과 입력을 연결하는 역할을 맡습니다. 게임 자체는 홈캠의 MIPS CPU에서 동작하며, 카메라의 원래 영상 스트림과는 별도의 경로로 화면을 전달합니다.</p><div class="architecture"><div class="eyebrow">RUNTIME ARCHITECTURE / FINAL IMPLEMENTATION</div><div class="arch-grid"><div class="arch-node"><small>JOOAN CAMERA</small><strong>DOOM · MIPS</strong><p>doomgeneric + Mongoose<br>화면 버퍼 / 입력 큐</p></div><div class="arch-arrows">⇄<small>WebSocket</small></div><div class="arch-node"><small>PC BROWSER</small><strong>Canvas</strong><p>320 × 200 화면 표시<br>키 눌림 / 해제 전송</p></div></div><div class="arch-caption">화면: 기기 → 브라우저 · 입력: 브라우저 → 기기</div></div><p>실행 파일과 WAD는 SD 카드에 배치했습니다. 최종 시연에서는 웹 로그인 화면의 Reset 버튼을 실행 계기로 사용하고, 게임 페이지 이동을 함께 연결했습니다.</p>`)+
section('results','04','실기기에서 확인한 결과',`<div class="facts"><div class="fact"><span class="check">✓ VERIFIED</span><h3>홈캠 CPU에서 실행</h3><p>수정한 펌웨어와 크로스컴파일한 DOOM을 실제 JOOAN 홈캠에 적용했습니다.</p></div><div class="fact"><span class="check">✓ VERIFIED</span><h3>브라우저 화면 갱신</h3><p>WebSocket으로 전달받은 시작 화면과 게임 진행 중 장면 갱신을 확인했습니다.</p></div><div class="fact"><span class="check">✓ IMPLEMENTED</span><h3>화면과 입력 연결</h3><p>Canvas 출력과 키 이벤트 전송, 기기 입력 큐를 하나의 흐름으로 연결했습니다.</p></div><div class="fact"><span class="check">✓ VERIFIED</span><h3>웹 버튼으로 시작</h3><p>Reset 버튼에서 DOOM 실행과 게임 페이지 이동으로 이어지는 동작을 확인했습니다.</p></div></div><div class="callout"><strong>검증 범위를 함께 기록합니다.</strong><p>대상은 Secure Boot가 적용되지 않은 기기입니다. 최종 WebSocket 구성의 정확한 fps와 장시간 실행 안정성은 검증하지 않았으며, DOOM 화면은 홈캠의 기본 앱이 아닌 별도 브라우저 페이지에 표시됩니다.</p></div>`)+
section('demo','05','실기기 시연',`<button class="inline-video" data-video aria-label="홈캠 DOOM 실기기 시연 영상 재생"><img src="./assets/demo-poster.jpg" alt="실제 홈캠에서 실행된 DOOM의 브라우저 화면" loading="lazy"><span class="video-play"><b aria-hidden="true">▶</b><span>최종 시연 영상 재생</span></span></button>`);
return `<div class="container"><header class="page-heading">${breadcrumb(p.subtitle,'프로젝트')}<div class="project-heading"><div><span class="status ${p.status}">${p.statusLabel}</span><h1>${p.title}</h1><p class="subtitle">${p.subtitle}</p></div><div class="project-actions"><button class="button" data-video>시연 영상 보기 <span aria-hidden="true">▷</span></button>${p.repository?`<a class="button secondary" href="${esc(p.repository)}" target="_blank" rel="noopener noreferrer" aria-label="DOOM 포팅 프로젝트 GitHub 저장소 (새 탭)">GitHub 저장소 <span aria-hidden="true">↗</span></a>`:''}</div></div></header><dl class="detail-summary"><div><dt>PERIOD</dt><dd>${p.period}</dd></div><div><dt>PLATFORM</dt><dd>JOOAN 홈캠 · MIPS</dd></div><div><dt>CONTEXT</dt><dd>화이트햇 스쿨 4기 2차 교육과정</dd></div><div><dt>TEAM</dt><dd>Embediz · 8명</dd></div></dl><div class="detail-hero "><div class="detail-hero-copy"><div class="eyebrow">PROJECT ${p.number} / COMPLETED</div><h2>Yes, it runs DOOM.</h2><p>펌웨어 분석에서 실기기 실행까지.<br>작은 카메라에 새로운 실행 경로를 만들었습니다.</p>${tags(p.tags)}</div>${cameraArt()}</div><div class="article-layout"><aside class="article-toc" aria-label="페이지 목차"><span class="eyebrow">ON THIS PAGE</span>${toc.map(([id,t])=>`<a href="#/project/${p.id}" data-scroll="${id}">${t}</a>`).join('')}</aside><article>${contents}</article></div></div>`;
}
function studyDetail(p){
  const topics=topicCards(p);
  return `<div class="container study-page">
    <header class="page-heading">
      ${breadcrumb('Embediz 2차','프로젝트')}
      <div class="study-intro">
        <div>
          <div class="eyebrow"><span class="status ${p.status}">${esc(p.statusLabel)}</span> RESEARCH / 02</div>
          <h1>Embediz 2차 · ${esc(p.title)}</h1>
          <p>${esc(p.subtitle)}</p>
        </div>
        <div class="study-art" aria-hidden="true">${projectArt(p)}</div>
      </div>
    </header>
    <div class="study-topics">${topics}</div>
    <nav class="study-nav" aria-label="관련 페이지">
      <a class="text-link" href="#/research">← 전체 프로젝트</a>
      <a class="text-link" href="#/note/${planNote.id}">2차 연구 기록 ${arrow}</a>
    </nav>
  </div>`;
}
function followupDetail(p){
if(p.topics)return studyDetail(p);
const d=p.details;
return `<div class="container"><header class="page-heading">${breadcrumb(p.subtitle,'프로젝트')}<div class="project-heading"><div><span class="status ${p.status}">${esc(p.statusLabel)}</span><h1>${esc(p.title)}</h1><p class="subtitle">${esc(p.subtitle)}</p></div></div></header><dl class="detail-summary"><div><dt>PERIOD</dt><dd>${esc(p.period)}</dd></div><div><dt>PLATFORM</dt><dd>Secure Boot 적용 홈캠</dd></div><div><dt>SCOPE</dt><dd>${esc(d.focus)}</dd></div><div><dt>CONTEXT</dt><dd>${esc(d.context)}</dd></div></dl><div class="detail-hero ${p.image==='glitch'?'glitch-hero':'secure-hero'}"><div class="detail-hero-copy"><div class="eyebrow">PROJECT ${p.number} / ${p.status==='tentative'?'TENTATIVE':'IN PREPARATION'}</div><h2>${esc(d.heroTitle)}</h2><p>${esc(d.heroDescription)}</p>${tags(p.tags)}</div>${projectArt(p)}</div><div class="article-layout"><aside class="article-toc" aria-label="페이지 목차"><span class="eyebrow">ON THIS PAGE</span>${d.sections.map(s=>`<a href="#/project/${p.id}" data-scroll="${s.id}">${esc(s.title)}</a>`).join('')}</aside><article>${d.sections.map((s,i)=>section(s.id,String(i+1).padStart(2,'0'),esc(s.title),s.paragraphs.map(t=>`<p>${esc(t)}</p>`).join(''))).join('')}<a class="note-related" href="#/project/${d.related.project}"><div><small>연결되는 프로젝트</small><h3>${esc(d.related.label)}</h3></div>${arrow}</a><p class="source-note" style="margin-top:30px">연구 계획 반영: 2026.11.13</p></article></div></div>`;
}
const noteEntries=data.notes.flatMap(n=>n===planNote
  ? study.topics.map((topic,index)=>({note:n,topic,index}))
  : [{note:n}]);
function noteEntry({note,topic,index}){
  if(!topic)return noteRow(note);
  return `<a class="note-row topic-note" data-topic="${topic.id}" href="${noteLink(index)}">
    <span class="note-category">2차 · 연구 계획</span>
    <div><h3>${esc(topic.title)}</h3>
      <p>${esc(topic.summary)}</p>
      <span class="note-period">${esc(topic.period)}</span>
    </div>
    <span class="note-date">수정 · ${note.updated||note.date}</span><span class="note-arrow" aria-hidden="true">↗</span>
  </a>`;
}
function notes(){
  const categories=['전체','2차 연구','펌웨어','하드웨어','DOOM 포팅'];
  return `<div class="container directory">
    ${directoryIntro('03','RESEARCH NOTES','연구 기록','2차 홈캠 보안 연구의 분야별 계획과 1차 프로젝트의 기술 기록을 모았습니다.')}
    <div class="filter-bar">
      <div class="filters" role="group" aria-label="연구 기록 분류">
        ${categories.map((x,i)=>`<button class="filter${i===0?' active':''}" data-note-filter="${x}" aria-pressed="${i===0}">${x}</button>`).join('')}
      </div>
      <label class="search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="5"/><path d="m12 12 5 5"/></svg>
        <input id="note-search" type="search" placeholder="주제, 일정, 키워드 검색" aria-label="연구 기록 검색">
      </label>
    </div>
    <section class="listing" aria-label="연구 기록 목록">
      <p id="note-count" class="result-count" aria-live="polite">${noteEntries.length}개 항목</p>
      <div class="note-list" id="note-results">${noteEntries.map(noteEntry).join('')}</div>
    </section>
  </div>`;
}
function noteDetail(id){const n=data.notes.find(x=>x.id===id);if(!n)return notFound();const p=data.projects.find(x=>x.id===n.project);return `<div class="container"><article class="note-article"><header>${breadcrumb(n.category,'연구 기록')}<div class="eyebrow" style="margin-top:35px">${esc(n.category)} / RESEARCH NOTE</div><h1>${esc(n.title)}</h1><p class="lead">${esc(n.summary)}</p><div class="article-meta"><span>${n.date}</span>${n.updated?`<span>${n.updated} 수정</span>`:''}<span>Embediz</span></div></header>${n.sections.map((s,i)=>section(`note-${i}`,String(i+1).padStart(2,'0'),esc(s.title),`<p>${esc(s.text)}</p>`)).join('')}<p class="source-note">기록 기준: ${esc(n.source)}<br>프로젝트 기록과 연구 계획을 바탕으로 정리한 공개 요약입니다.</p><a class="note-related" href="#/project/${p.id}"><div><small>관련 프로젝트</small><h3>${esc(p.title)}</h3></div>${arrow}</a><div style="margin-top:30px"><a class="text-link" href="#/notes">← 모든 연구 기록</a></div></article></div>`;}
function roster(group){
  const members=group.members.map((m,i)=>`<article class="member reveal">
    <span class="member-index">${String(i+1).padStart(2,'0')}</span>
    <div class="member-pattern" aria-hidden="true">${esc(m.initials)}</div>
    <h3>${esc(m.name)}</h3><p class="role">${esc(m.role)}</p>
    ${m.site?`<a class="member-site" href="${esc(m.site)}" target="_blank" rel="noopener noreferrer">${esc(m.site.replace('https://',''))} ↗</a>`:''}
  </article>`).join('');
  return `<section class="team-project" aria-labelledby="team-${esc(group.id)}">
    <header class="team-project-header">
      <div>${eyebrow('01','PROJECT / '+esc(group.year))}<h2 id="team-${esc(group.id)}">Embediz 1차 · ${esc(group.title)}</h2><p>${esc(group.context)}</p></div>
      <a class="text-link" href="#/project/${group.id}">프로젝트 소개 ${arrow}</a>
    </header>
    <div class="member-grid" aria-label="${esc(group.title)} 명단">${members}</div>
    ${group.credits.length?`<div class="team-credit">${group.credits.map(c=>`<div><span>${esc(c.role)}</span><strong>${esc(c.name)}</strong></div>`).join('')}</div>`:''}
  </section>`;
}
function team(){
  const groups=study.topics.map(t=>`<a class="team-field" href="${topicLink(t)}">
    <span class="field-code" aria-hidden="true">${t.id==='firmware'?'FW':'HW'}</span>
    <div><h3>${esc(t.title)}팀 ${arrow}</h3><p>${esc(t.summary)}</p>
      <span class="field-date">${esc(t.period)}</span></div>
  </a>`).join('');
  return `<div class="container directory">
    ${directoryIntro('04','PEOPLE OF EMBEDIZ','구성원','2차 연구팀의 연구 주제와 일정, 1차 프로젝트에 참여한 구성원을 소개합니다.')}
    <section class="team-fields" aria-labelledby="team-secure-boot">
      ${directoryTitle('team-secure-boot','Embediz 2차 · 홈캠 보안 연구','project/'+study.id,'프로젝트 자세히 보기')}
      <div class="field-grid">${groups}</div>
    </section>
    ${data.teams.filter(group=>group.members.length).map(roster).join('')}
  </div>`;
}
function resources(){
  const items=study.topics.map((t,i)=>`<article class="study-resource">
    <div>
      <h3>${esc(t.title)}</h3>
      <p>${esc(t.summary)}</p>
      <span class="field-date">${esc(t.period)}</span>
    </div>
    <div class="resource-links">
      <a class="text-link" aria-label="${esc(t.title)} 프로젝트" href="${topicLink(t)}">프로젝트 ${arrow}</a>
      <a class="text-link" aria-label="${esc(t.title)} 기록" href="${noteLink(i)}">연구 기록 ${arrow}</a>
    </div>
  </article>`).join('');
  return `<div class="container directory">
    ${directoryIntro('05','RESOURCES & FAQ','자료실','홈캠 보안 연구 계획과 1차 프로젝트의 시연 영상, 기술 자료를 모았습니다.')}
    <section class="resource-plan" aria-labelledby="research-resources">
      ${directoryTitle('research-resources','Embediz 2차 · 홈캠 보안 연구','project/'+study.id,'프로젝트 자세히 보기')}
      ${items}
    </section>
    <section aria-labelledby="demo-resources">
      ${directoryTitle('demo-resources','Embediz 1차 · DOOM 포팅','notes','모든 연구 기록')}
      <div class="resource-grid"><article class="resource-card"><div class="resource-icon">▷</div><div class="eyebrow">VIDEO / PROJECT 01</div><h2>홈캠 DOOM 실기기 시연</h2><p>실제 카메라에서 실행한 DOOM이 브라우저에 표시되는 시연 영상의 게임 화면 발췌본입니다.</p><button class="text-link" data-video>시연 영상 재생 ${arrow}</button></article><article class="resource-card"><div class="resource-icon">{ }</div><div class="eyebrow">TECHNICAL OVERVIEW</div><h2>포팅 구조와 구현 기록</h2><p>펌웨어 분석, 크로스컴파일, 화면·입력 연결과 실기기 검증 결과를 정리했습니다.</p><a class="text-link" href="#/project/doom-camera">프로젝트 상세 보기 ${arrow}</a></article></div>
    </section>
    <a class="other-plan text-link" href="#/project/glitch-doom">여름방학 후속 프로젝트 · 잠정 계획 ${arrow}</a>
    <section class="faq"><h2>자주 묻는 질문</h2><details><summary>Embediz 2차 연구 일정은 어떻게 되나요?</summary>${researchDates(study.topics)}</details><details><summary>DOOM은 브라우저에서 실행되나요?</summary><p>DOOM 자체는 JOOAN 홈캠의 MIPS CPU에서 실행됩니다. 브라우저는 WebSocket으로 받은 화면을 Canvas에 표시하고 키 입력을 기기로 전달합니다.</p></details><details><summary>카메라의 기본 앱에서도 DOOM을 볼 수 있나요?</summary><p>현재 구현은 별도 브라우저 페이지로 화면을 전달합니다. 카메라 센서와 인코더를 거치는 기본 영상 경로에 DOOM 화면을 넣는 방식은 구현 결과에 포함되지 않습니다.</p></details><details><summary>Embediz 2차는 화이트햇 스쿨의 다음 교육과정인가요?</summary><p>Embediz 2차는 화이트햇 스쿨 수료 후 팀이 자율적으로 준비하는 연구입니다.</p></details><details><summary>소스 코드와 전체 보고서는 어디서 볼 수 있나요?</summary><p>DOOM 포팅 프로젝트 상세 페이지 상단의 GitHub 저장소에서 공개된 소스 코드와 자료를 확인할 수 있습니다. 이 사이트에서는 프로젝트 요약과 최종 시연 영상을 제공합니다. 후속 프로젝트의 자료 공개 범위는 추후 정리합니다.</p></details><details><summary>현재 사이트에서 직접 DOOM을 플레이할 수 있나요?</summary><p>이 사이트는 연구 소개와 기록을 위한 페이지입니다. 실제 카메라에 접속하는 플레이 기능은 제공하지 않으며, 실기기 동작은 시연 영상으로 확인할 수 있습니다.</p></details></section>
  </div>`;
}
function notFound(){return `<div class="container not-found"><h1>404</h1><h2>이 기록을 찾을 수 없습니다.</h2><p>주소를 확인하거나 프로젝트 목록에서 다시 찾아주세요.</p><a class="button" href="#/research">프로젝트로 이동 ${arrow}</a></div>`;}
const pageDefinitions = [
  {key:'',path:'',nav:'home',title:'Embediz | 임베디드 보안·펌웨어 분석 연구팀',description:'Embediz는 임베디드 보안과 하드웨어·펌웨어를 탐구하는 연구팀입니다. 홈캠 펌웨어 분석, MIPS 기반 DOOM 포팅, Secure Boot 분석 프로젝트와 연구 기록을 소개합니다.'},
  {key:'research',path:'projects/',nav:'research',title:'프로젝트 · 홈캠 보안 연구와 DOOM 포팅 | Embediz',description:'Embediz의 2차 펌웨어·하드웨어 연구 주제와 일정, 1차 DOOM 포팅 결과를 소개합니다.'},
  ...data.projects.map(p=>({key:'project/'+p.id,path:'projects/'+p.id+'/',nav:'research',title:({
    'doom-camera':'임베디드 기기 DOOM 포팅·홈캠 펌웨어 분석 | Embediz',
    'secure-boot':'Embediz 2차 · 홈캠 펌웨어와 하드웨어 보안 연구 | Embediz',
    'glitch-doom':'글리칭을 활용한 DOOM 포팅 계획 | Embediz'
  })[p.id]||p.title+' | Embediz',description:p.description,project:p.id})),
  {key:'notes',path:'notes/',nav:'notes',title:'연구 기록 · 펌웨어와 하드웨어 | Embediz',description:'2차 홈캠 보안 연구의 분야별 계획과 1차 DOOM 포팅 기록을 주제와 일정으로 검색할 수 있습니다.'},
  ...data.notes.map(n=>({key:'note/'+n.id,path:'notes/'+n.id+'/',nav:'notes',title:({
    'firmware-map':'홈캠 펌웨어 분석: 이미지에서 실행 환경까지 | Embediz',
    'camera-to-browser':'MIPS DOOM 포팅: WebSocket 화면·입력 연결 | Embediz',
    'beyond-doom':'Embediz 2차 연구 주제와 일정 | 연구 기록'
  })[n.id]||n.title+' | Embediz',description:n.summary,note:n.id})),
  {key:'team',path:'members/',nav:'team',title:'구성원 · 프로젝트별 연구팀 | Embediz',description:'Embediz의 2차 펌웨어·하드웨어 연구팀과 1차 DOOM 포팅 프로젝트 참여자를 소개합니다.'},
  {key:'resources',path:'resources/',nav:'resources',title:'자료실 · 홈캠 보안 연구 계획과 시연 | Embediz',description:'2차 펌웨어와 하드웨어 연구 계획, 1차 DOOM 시연 영상과 기술 기록을 한곳에서 확인하세요.'}
];
function rewriteLinks(markup,base='./'){
  return markup
    .replace(/href="#\/[^\"]*" data-scroll="([^\"]+)"/g,(_,id)=>`href="#${id}" data-scroll="${id}"`)
    .replace(/href="#\/([^\"]*)"/g,(_,key)=>{
      const [route,fragment]=key.split('#');
      const page=pageDefinitions.find(p=>p.key===route.replace(/\/$/,''));
      if(!page)throw new Error('Unknown internal route: '+key);
      return `href="${base}${page.path}${fragment?'#'+esc(fragment):''}"`;
    })
    .replace(/src="\.\/assets\//g,`src="${base}assets/`);
}
function renderPage(key,base='./'){
  const [page,id]=key.split('/');
  const body=!page?home():page==='research'?projects():page==='project'?projectDetail(id):page==='notes'?notes():page==='note'?noteDetail(id):page==='team'?team():page==='resources'?resources():notFound();
  return rewriteLinks(body,base);
}
window.EmbedizSite={pages:pageDefinitions,render:renderPage,rewriteLinks};
// Node uses the same render functions to build complete, crawlable HTML pages.
if(!main)return;
const basePath=new URL(document.querySelector('meta[name="embediz-root"]').content,location.href).pathname;
let activeNoteFilter='전체',activeProjectFilter='all';
function redirectLegacyRoute(){
  if(!location.hash.startsWith('#/'))return;
  const key=location.hash.slice(2).replace(/\/$/,'');
  const page=pageDefinitions.find(p=>p.key===key);
  location.replace(basePath+(page?page.path:'404.html'));
}

function filterNotes(){
  const terms=document.getElementById('note-search').value.trim().toLocaleLowerCase().split(/\s+/);
  const matches=noteEntries.filter(({note,topic})=>{
    const tags=topic?['2차 연구',topic.title.split(' ')[0]]:[note.category.replace(' 분석','')];
    if(activeNoteFilter!=='전체'&&!tags.includes(activeNoteFilter))return false;
    const fields=topic
      ? ['Embediz 2차 홈캠 보안 Secure Boot',topic.id,topic.title,topic.period,topic.summary]
      : ['1차',note.title,note.summary,...note.sections.flatMap(s=>[s.title,s.text])];
    const text=[...tags, ...fields, note.category, note.date, note.updated].join(' ').toLocaleLowerCase();
    return terms.every(q=>text.includes(q));
  });
  const results=document.getElementById('note-results');
  results.innerHTML=matches.length
    ? rewriteLinks(matches.map(noteEntry).join(''),basePath)
    : '<div class="empty-state"><h3>일치하는 기록이 없습니다.</h3><button class="button secondary" data-reset-notes>검색 초기화</button></div>';
  document.getElementById('note-count').textContent=matches.length+'개 항목';
}
const menuBtn=document.querySelector('.menu-toggle'),mobileNav=document.getElementById('mobile-nav');
function closeMenu(){menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-label','메뉴 열기');mobileNav.hidden=true;}
menuBtn.addEventListener('click',()=>{const open=menuBtn.getAttribute('aria-expanded')==='true';menuBtn.setAttribute('aria-expanded',String(!open));menuBtn.setAttribute('aria-label',open?'메뉴 열기':'메뉴 닫기');mobileNav.hidden=open;});
window.matchMedia('(min-width: 581px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
const dialog=document.getElementById('video-dialog');
function openVideo(){const box=document.getElementById('video-container');box.replaceChildren();const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='metadata';video.poster=basePath+'assets/demo-poster.jpg';video.src=basePath+data.video.replace(/^\.\//,'');video.setAttribute('aria-label','Embediz 홈캠 DOOM 실기기 시연');video.addEventListener('error',()=>{if(box.querySelector('.video-error'))return;const message=document.createElement('p');message.className='video-error';message.textContent='영상을 불러오지 못했습니다. 아래 영상 파일 링크에서 확인해 주세요.';box.appendChild(message);});box.appendChild(video);document.getElementById('video-original').href=video.src;dialog.showModal();document.body.style.overflow='hidden';video.play().catch(()=>{});}
function closeVideo(){if(dialog.open)dialog.close();document.querySelector('#video-container video')?.pause();document.getElementById('video-container').replaceChildren();document.body.style.overflow='';}
dialog.addEventListener('close',()=>{document.querySelector('#video-container video')?.pause();document.body.style.overflow='';});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeVideo();}});
document.addEventListener('click',e=>{const link=e.target.closest('a,button');if(!link)return;
if(link.hasAttribute('data-video'))openVideo();
if(link.classList.contains('dialog-close'))closeVideo();
if(link.classList.contains('back-top'))window.scrollTo({top:0,behavior:'smooth'});
if(link.dataset.scroll){e.preventDefault();document.getElementById(link.dataset.scroll)?.scrollIntoView({behavior:'smooth'});}
if(link.dataset.projectFilter){activeProjectFilter=link.dataset.projectFilter;document.querySelectorAll('[data-project-filter]').forEach(b=>{b.classList.toggle('active',b===link);b.setAttribute('aria-pressed',String(b===link));});const list=data.projects.filter(p=>activeProjectFilter==='all'||(activeProjectFilter==='planned'?p.id===study.id:p.status===activeProjectFilter));document.getElementById('project-results').innerHTML=rewriteLinks(projectListing(list),basePath);document.getElementById('project-count').textContent=projectCount(list);}
if(link.dataset.noteFilter){activeNoteFilter=link.dataset.noteFilter;document.querySelectorAll('[data-note-filter]').forEach(b=>{b.classList.toggle('active',b===link);b.setAttribute('aria-pressed',String(b===link));});filterNotes();}
if(link.hasAttribute('data-reset-notes')){document.getElementById('note-search').value='';activeNoteFilter='전체';document.querySelectorAll('[data-note-filter]').forEach(b=>{const active=b.dataset.noteFilter==='전체';b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});filterNotes();document.getElementById('note-search').focus();}
if(link.closest('#mobile-nav'))closeMenu();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
if(data.repository&&/^https:\/\/github\.com\//.test(data.repository)){const a=document.createElement('a');a.href=data.repository;a.target='_blank';a.rel='noopener noreferrer';a.textContent='GitHub ↗';a.className='repository-link';document.querySelector('.footer-bottom').appendChild(a);}
window.addEventListener('hashchange',redirectLegacyRoute);
redirectLegacyRoute();
const input=document.getElementById('note-search');if(input)input.addEventListener('input',filterNotes);
})();
