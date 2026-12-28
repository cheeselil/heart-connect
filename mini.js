let hostId=7;
const notes=['피자는 공약에 없었는데.','선배, 카드 한 장만 골라 봐요.','시험 범위는 게시판에 올려 뒀다.','오늘 급식, 진짜 안 먹으면 후회한다?','니 점심은 묵었나?','또 졌네. 한 판 더?','선배! 저 오늘 기록 깼어요!','야, 우리 사진 한 장 찍을래?'];
function titleBar(label,extra=''){
  return '<div class="strip"><b>'+label+'</b>'+extra+'</div>';
}
function desktop(hero,news){
  return `<div class="desk"><aside>
  <section class="pane profile">${titleBar('♥ MY PROFILE','<span>03.05 FRI</span>')}
  <div id="profileBody" aria-live="polite"></div>
  <div class="pager"><button data-change="-1" aria-label="이전 학생">◀</button><button data-open>프로필 보기</button><button data-change="1" aria-label="다음 학생">▶</button></div></section>
  <section class="pane music">${titleBar('♫ MUSIC BOX','<span aria-hidden="true">▂▅▃▇▅</span>')}
  <div class="track"><button id="musicKey" aria-label="음악 재생 또는 정지">▶</button><div>오전 9시 12분<br><small>첫사랑 접속 중</small></div></div>
  <input aria-label="음악 재생 위치" id="seek" type="range" min="0" max="1000" value="0">
  </section>
  <section class="pane bestie">${titleBar('♡ 일촌평','<span>1 / 1</span>')}<div id="message"></div></section>
  </aside>
  <div class="windows"><section class="pane mainWin">${titleBar('♡ HEART CONNECT.exe','<span class="lights" aria-hidden="true">♥ ♥ ♥ ♥ ♥</span>')}
  ${hero}</section>
  <section class="pane club">${titleBar('★ MINI ROOM','<button data-visit>친구 바꾸기 ↻</button>')}
  <div class="room"></div><div id="comment" aria-live="polite"></div></section></div></div>${news}`;
}
function occupants(){
  const group=[hostId,(hostId+1)%8,(hostId+4)%8];
  $('.room').innerHTML=group.map(i=>'<button title="'+people[i][0]+'" data-guest="'+i+'">'+sd(i)+'</button>').join('');
}
function showStudent(i){
  hostId=i;
  const [name,grade,,,club]=people[i];
  const [friend,words]=friends[i];
  $('#message').innerHTML=`<span>${words}</span><button data-friend="${friend}">♥ ${people[friend][0]}의 홈피로 ▶</button>`;
  $('#profileBody').innerHTML=`<button class="portrait" data-open><img src="assets/c${i}.webp" alt="${name}"></button><div><strong>${name}</strong><div class="classLine">${grade} · ${club}</div><div class="mood">TODAY　♥　${['느긋','기대','집중','신남','든든','심심','두근두근','맑음'][i]}</div></div>`;
  $('#comment').innerHTML='<b>'+name+'</b>　'+notes[i];
  document.querySelectorAll('[data-guest]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.guest===i)));
}
function syncTrack(){
  const seek=$('#seek');
  if(!seek)return;
  seek.value=music.duration ? 1000*music.currentTime/music.duration:0;
  seek.style.setProperty('--play',seek.value/10+'%');
  $('#musicKey').textContent=music.paused?'▶':'Ⅱ';
}
function startDesk(){
  occupants();showStudent(hostId);syncTrack();
  $('#seek').oninput=e=>{if(music.duration)music.currentTime=music.duration*e.target.value/1000};
  $('#musicKey').onclick=()=>{if(sound&&music.paused)playMusic();else switcher.click()};
}
function bindDesk(){
  for(const event of ['timeupdate','play','pause','loadedmetadata'])music.addEventListener(event,syncTrack);
  document.addEventListener('click',e=>{
    const target=e.target.closest('button');if(!target)return;
    const d=target.dataset;
    if('guest' in d)showStudent(+d.guest);
    if('open' in d)person(hostId);
    if('friend' in d){hostId=+d.friend;occupants();showStudent(hostId)}
    if('change' in d||'visit' in d){
      hostId=(hostId+8+Number(d.change||1))%8;
      occupants();showStudent(hostId);
    }
  });
}

const friends = [
  [7,'얘 귀찮다면서 일촌 신청은 3초 만에 받아 줌.'],
  [6,'이현아 내일도 영어 같이 찍자!!'],
  [3,'회장님, 일촌평도 양식 맞춰서 제출할까요?'],
  [2,'여기엔 답글 달면서 왜 학생회 단톡은 안 보지?'],
  [3,'태산아 형 봤잖아. 왜 돌아가.'],
  [1,'형, 제 어릴 때 사진 좀 내려 주세요.'],
  [4,'니 단백질바에서 초콜릿 냄새 난다.'],
  [0,'네가 올린 우리 반 단체 사진에 나만 눈 감았어.']
];
