// 크랙에서 복사한 공개 플레이 주소를 따옴표 안에 입력하세요.
const PLAY_URL = "";
const people=[
['신재원','2학년 인반','185 cm','03.19','영화감상부','반장이면 팝콘까지 사야 돼?','올해도 타의로 반장 당선. 귀찮다는 말을 하는 동안에도 네 몫의 유인물까지 이미 챙겨 뒀다.'],
['차이현','1학년 덕반','182 cm','04.04','마술부','선배, 카드 말고 저 좀 보실래요?','형들을 따라 천화고에 입학한 막내. 마술에 실패한 것보다 선배가 딴 데를 보고 있던 게 더 속상하다.'],
['권정혁','3학년 정반','187 cm','04.23','생명과학부','목요일 방과 후는 비워 뒀어. 네가 그날 된다길래.','전교 1등에 학생회장. 분 단위로 짜인 수첩을 들여다보는 사이 길고양이 한 마리가 그의 일정에 끼어든다.'],
['류시완','3학년 숙반','183 cm','03.07','방송부','후배님, 오늘 급식표 봤어? 지금 나랑 눈 마주칠 때가 아닌데.','학생회 홍보부장. 학생회보다 급식 홍보에 열심이라는 소문이 있다. 오늘의 추천 메뉴는 일단 전부.'],
['강태산','2학년 인반','189 cm','05.28','태권도부','니 매운 거 몬 묵는다 아이가. 이거 니 거.','거제에서 온 태권도부 특기생. 매점에서 마지막 불닭빵을 놓친 날엔 평소보다 더 말이 없다.'],
['천유건','2학년 인반','186 cm','06.13','체스부','한 수 물러 줄까? 아님 처음부터 다시 질래?','재단 이사장의 외아들. 수업에선 좀처럼 얼굴을 볼 수 없지만 성적표에선 위에서부터 찾는 게 빠르다.'],
['장바름','1학년 예반','184 cm','05.10','육상부','선배! 저 방금 선배 보려고 뛰어온 거 맞아요!','단거리 유망주. 좋아하는 사람이 생기면 결승선까지 직진한다. 출발 신호를 누가 줬는지는 아무도 모른다.'],
['한유일','2학년 인반','181 cm','07.17','사진부','야, 나랑 이렇게 친한데 증명사진 한 장은 줘야지.','복도 한 번 지나가는 데 쉬는 시간을 다 쓰는 마당발. 네 옆자리로 돌아올 때면 꼭 재미있는 얘기를 하나씩 물고 온다.']
];
const menus=['HOME','CHARACTER','SCHOOL','SYSTEM','SPECIAL'];
const $=s=>document.querySelector(s), dlg=$('dialog'), page=$('#page');
let audio, sound=true, seen=new Set(), secret=false, pending=false, timer;
function beep(freq=660){if(!sound||!audio)return;let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=freq;o.type='square';g.gain.setValueAtTime(.025,audio.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.09);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.1)}
const music=$('#bgm'), switcher=$('#sound');
// A fresh visit always requests music. OFF lasts for this page's lifetime.
music.volume=.42;
let requestId=0;
function showSound(label,tip,playing=false){
  switcher.textContent=label;
  switcher.title=tip;
  switcher.setAttribute('aria-pressed',String(playing));
  switcher.setAttribute('aria-label',tip);
}
function waitForTap(){
  showSound('▶ BGM 재생','화면을 누르면 배경음악이 재생돼요');
}
function playMusic(){
  if(!sound || !music.paused)return;
  const id=++requestId;
  if(music.error)music.load();
  music.play().catch(error=>{
    if(id!==requestId || !sound || !music.paused)return;
    if(error.name==='NotAllowedError'||error.name==='AbortError')waitForTap();
    else showSound('♪ 다시 재생','배경음악 다시 재생');
  });
}
function activateSound(e){
  if(!sound || switcher.contains(e.target)||e.target.closest?.('#musicKey'))return;
  playMusic();
  if(window.AudioContext){
    audio??=new AudioContext();
    if(audio.state==='suspended')audio.resume().catch(()=>{});
  }
}
music.onplaying=()=>{
  if(!sound){music.pause();return}
  showSound('♪ BGM ON','오전 9시 12분, 첫사랑 접속 중 · 끄기',true);
};
music.onpause=()=>{if(sound && music.paused)waitForTap()};
function toggleMusic(){
  if(music.paused || !sound){
    sound=true;
    playMusic();
  }else{
    sound=false;
    ++requestId;
    music.pause();
    showSound('♪ BGM OFF','배경음악 켜기');
  }
}
switcher.onclick=toggleMusic;
document.addEventListener('click',activateSound,true);
document.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse' && e.button===0 && music.paused)activateSound(e);
},true);
document.addEventListener('pointerup',e=>{
  if(e.pointerType!=='mouse' && music.paused)activateSound(e);
},true);
document.addEventListener('keydown',e=>{
  if(!e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey)activateSound(e);
},true);
playMusic();
const sd=i=>'<img src="assets/sd'+i+'.webp" alt="'+people[i][0]+'">';
const lineup=()=>'<span class="pixels">'+people.map((_,i)=>sd(i)).join('')+'</span>';
function popup(title,html,large=false){dlg.classList.toggle('id-view',html.startsWith('<article class="student-id">'));dlg.setAttribute('aria-label',title);$('#title').textContent=title;$('#inside').innerHTML=html;dlg.classList.toggle('large',large);if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#close').focus();beep(880)}
function closePop(){dlg.close();if(pending){pending=false;secret=true;popup('HEART CONNECT.exe','<h3>……취향이 참 한결같으시네요.</h3><button class="option" data-back>돌아가기</button>')}}
dlg.oncancel=e=>{e.preventDefault();closePop()};
const photo=i=>'<button class="print" data-id="'+i+'"><img src="assets/c'+i+'.webp" alt="">'+people[i][0]+'</button>';
const photos=ids=>ids.map(photo).join('');
function miniID(i){
  const [name,grade]=people[i];
  return `<button class="student-tile" data-id="${i}" aria-label="${name}">
    <span class="tile-band" aria-hidden="true"><span>♥ 천화고</span><i></i></span>
    <span class="tile-face"><img src="assets/c${i}.webp" alt=""></span>
    <span class="tile-text"><b>${name}</b><small>${grade}</small></span>
    <img class="tile-sprite" src="assets/sd${i}.webp" alt="">
  </button>`;
}
function studentList(){
  return [[0,1,2],[3,4,5,6,7]].map((ids,n)=>
    `<section class="roster ${n?'classmates':'leads'}"><h3>${n?'NPC　·　천화고 학생들':'MAIN　·　공략 대상'}</h3>
    <div class="students">${ids.map(miniID).join('')}</div></section>`).join('');
}
const types=['ISTP','ESTP','ESTJ','ENTP','ISFP','ENTP','ESFP','ENFJ'];
function studentCard(i){
  const [name,grade,h,date,club,line,desc]=people[i];
  const field=(label,value)=>`<div class="id-field"><dt>${label}</dt><dd>${value}</dd></div>`;
  const spark=`<svg aria-hidden="true" class="id-spark" viewBox="0 0 36 25" shape-rendering="crispEdges">
    <path fill="#fff" stroke="#fc8fbc" d="M2 17h3v-3h3v3h3v3H8v3H5v-3H2z"/>
    <path fill="#ffec77" stroke="#f6a450" d="M13 2h4v4h3v2h4v4h-4v2h-3v4h-4v-4h-3v-2H6V8h4V6h3z"/>
    <path fill="white" d="M13 6h2v2h-2zm-3 2h3v2h-3z"/>
    <path fill="#aaeeff" stroke="#719cdb" d="M28 11h2v3h3v2h-3v3h-2v-3h-3v-2h3z"/></svg>`;
  return `<article class="student-id">
    <div class="id-card">
      <div class="id-heading"><strong>♥ 천화고등학교</strong><span>학 생 증</span></div>
      <div class="id-face"><img src="assets/c${i}.webp" alt="${name} 증명사진">${spark}</div>
      <dl class="id-core">${field('성명',name)}${field('학년 · 반',grade)}${field('동아리',club)}</dl>
      <dl class="id-row">${field('생일',date)}${field('신장',h)}${field('MBTI',types[i])}</dl>
      <div class="id-foot"><i aria-hidden="true"></i> CHEONHWA HIGH SCHOOL</div>
      <div class="id-doll" aria-hidden="true"><img src="assets/sd${i}.webp" alt=""></div>
      <span class="id-hearts" aria-hidden="true">♥<small>♥</small></span>
    </div>
    <div class="id-note"><strong>“${line}”</strong><p>${desc}</p></div>
    <button class="option" data-back>확인</button>
  </article>`;
}
function person(i,yes=false){
if(i>2&&!yes&&!seen.has(i))return popup('⚠ SYSTEM','<h3>해당 캐릭터는 공략 대상이 아닙니다.</h3><p>'+(seen.size?'메인 캐릭터들의 프로필은 모두 확인하셨나요? (˶ᵔ ᵕ ᵔ˶)♡<br>':'')+'그래도 확인하시겠습니까?</p><button class="option" data-yes="'+i+'">YES</button><button class="option" data-back>NO</button>');
if(i>2){seen.add(i);if(seen.size===5&&!secret)pending=true}
popup(people[i][0]+' 학생증',studentCard(i))}
const launch=()=>PLAY_URL?'<a href="'+PLAY_URL+'" class="cta">▶ GAME START</a>':'<a href="#prologue" class="cta">▶ PROLOGUE</a>';
function home(){return desktop('<section class="hero"><div class="intro"><img class="logo" src="assets/HeartConnect_Login.png" alt="하트 커넥트.exe — 당신의 사랑에 로그인!"><h1>잠깐, 내 최애가 공략 불가라고?!</h1>'+launch()+'</div><div class="photos"><div id="trio">'+photos([1,0,2])+'</div><span class="star s1">✦</span><span class="star s2">♥</span></div></section>','<div class="news"><div><h2>NEWS</h2><a href="#prologue"><small>03.05</small> 프롤로그 웹툰 공개!　›</a><a href="#character"><small>03.04</small> 천화고 학생 명부 업데이트　›</a><a href="#school"><small>03.02</small> 신입생을 위한 교내 지도와 학사일정　›</a></div><a class="banner" href="#special">'+lineup()+'<b>♡ 오늘의 짝꿍 뽑기　▶</b></a></div>')}
const rules=[['/일정','앞으로의 학교 일정 확인'],['/단톡','단체 채팅방 엿보기'],['/교내평판','학교에 퍼진 내 소문 확인'],['/폰','휴대폰 확인'],['/인스타','친구들의 SNS 구경하기'],['/천대숲','천화고 익명 게시판 열기'],['/요약','지금까지의 이야기 정리'],['/점검','진행 상황 점검'],['/사건','새로운 사건을 일으켜 이야기 진행'],['/시스템끄기','LOAD에서 게임 시스템을 끄고 일반 학원물로 전환']];
const pages={
character:studentList,
school:()=>'<div class="spread">'+['Campus_Map','Academic_Calendar'].map((v,i)=>'<button class="box" data-school="'+v+'"><b>'+['교내 지도','학사일정'][i]+'　＋</b><img src="assets/Cheonhwa_'+v+'.webp" alt=""></button>').join('')+'</div>',
system:()=>'<div class="box"><b>＞ ＧＡＭＥ ＳＴＡＲＴ</b><p>천화고 2학년 인반, 부반장 후보 추천부터 시작합니다. LOVE.exe에 등록된 세 사람을 만나 보세요. 마음에 드는 사람이 목록에 없다면…… 직접 말을 걸어 보면 어떨까요?</p><b>＞ ＬＯＡＤ</b><p>날짜, 장소, 친구들과의 관계를 자유롭게 정해서 시작하세요. /시스템끄기를 입력하면 학교 일기로 교제 기록을 이어 갑니다.</p></div><div class="box"><b>크랙 채팅창에서 사용하는 단축어</b>'+rules.map(([c,d])=>'<div class="item"><b>'+c+'</b>'+d+'</div>').join('')+'</div>',
special:()=>'<div class="box" style="text-align:center"><h3>오늘의 짝꿍은 누구일까요?</h3>'+lineup()+'<p>딱 한 자리 남은 창가 맨 뒷자리. 그 옆에는……</p><button class="cta" data-draw>♥ 자리 뽑기</button></div>'
};
function render(){clearTimeout(timer);dlg.close();let name=location.hash.slice(1).toUpperCase();if(name!=='PROLOGUE'&&!menus.includes(name))name='HOME';
$('nav').innerHTML=menus.map(n=>'<a '+(name===n?'class="active" aria-current="page"':'')+' href="#'+n.toLowerCase()+'">'+n+'</a>').join('');
page.innerHTML=name==='PROLOGUE'?'<iframe title="프롤로그 웹툰" src="prologue.html"></iframe>':name==='HOME'?home():'<section class="paper"><h2>'+name+'</h2>'+pages[name.toLowerCase()]()+'</section>';window.scrollTo(0,0);
if(name==='HOME')startDesk();
if(name==='HOME'&&secret){let trio=$('#trio');trio.classList.add('glitch');trio.innerHTML=photos([3,7,5]);timer=setTimeout(()=>trio.innerHTML=photos([1,0,2]),1350)}}
let last=-1;
document.addEventListener('click',e=>{let el=e.target.closest('button,a');if(!el)return;let d=el.dataset;if(el.id!=='sound')beep();
if(el.id==='close'||'back'in d)closePop();
if('id'in d)person(+d.id);
if('yes'in d)person(+d.yes,true);
if(d.school)popup('SCHOOL','<a href="assets/Cheonhwa_'+d.school+'.webp" target="_blank">원본 크게 보기 ↗<img class="wide" src="assets/Cheonhwa_'+d.school+'.webp" alt="학교 안내"></a>',true);
if('draw'in d){let i;do i=Math.floor(Math.random()*8);while(i===last);last=i;popup('SPECIAL','<img style="width:44%" src="assets/sd'+i+'.webp" alt=""><h2>'+people[i][0]+'</h2><p>“'+people[i][5]+'”</p><button class="option" data-draw>다시 뽑기</button>')}})
bindDesk();window.onhashchange=render;render();
