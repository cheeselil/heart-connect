// Coordinates use the illustrated map's 1120 x 806 display grid, above the floor guide.
const school = (() => {
  const map = 'assets/Cheonhwa_Campus_Map.webp';
  const calendar = 'assets/Cheonhwa_Academic_Calendar.webp';
  const art = '정문 교실 운동장 도서관 방송실 매점 강당 공원 교무실 급식실 동아리실 번화가 보건실 복도 산책길 소극장 암실 옥상 온실 체육관 태권도장 학생회실 후문'.split(' ');
  const room = (label, where, note, who=[], group='자주 출몰') => ({label,where,note,who,group});
  const places = {
    main:['천화관','본관',[
      room('2학년 교실','3F · 2학년 인반','중앙계단 바로 옆, 우리 반 교실. 반장 신재원은 벌써 일을 다 끝냈고 옆자리 한유일은 벌써 말을 걸어 온다.',[0,7,4,5]),
      room('복도','2~4F · 학년별 교실','2층은 3학년, 3층은 2학년, 4층은 1학년. 층마다 인반 뒷문을 나서면 바로 중앙계단이다.',[7,3],'쉬는 시간에 마주칠지도'),
      room('교무실','1F · 본교무실','선생님들 책상 위로 가정통신문이 수북하다. 학년 교무실을 찾는다면 각 층 중앙계단 맞은편으로!',['오현주 선생님','학급 임원']),
      room('보건실','1F · 보건실','보건 선생님이 지켜보는 가운데 오늘도 누군가 코피를 막고 단어장을 편다.',[2,'민지영 선생님']),
      room('옥상','옥상 · 평소 출입 제한','평소에는 문이 잠겨 있다. 야간 관측이 있는 날에만 유다인 선생님과 함께 올라갈 수 있다.',['천체관측부','유다인 선생님'],'관측일에만'),
      room('1학년 교실','4F · 덕반과 예반','중앙계단에서 동쪽으로 한 반만 가면 차이현의 덕반. 그 옆 예반에서는 장바름의 목소리가 먼저 들린다.',[1,6]),
      room('3학년 교실','2F · 정반과 숙반','서계단 쪽 첫 번째 교실이 권정혁의 정반, 바로 옆이 류시완의 숙반. 정작 두 사람은 학생회실에서 만나는 편이 빠를지도.',[2,3])
    ]],
    study:['지성관','특별관',[
      room('학생회실','3F · 학생회실','수요일 종례 후는 정례회의. “대충 초안만 보내 달래요~”라는 말이 들리면 곧 “대충이라는 말은 안 했어”가 따라온다.',[2,3]),
      room('방송실','3F · 방송부','점심방송 부스. 오늘의 급식 소개가 길어질수록 유리창 너머로 ‘시간 초과’ 팻말이 높이 올라간다.',[3]),
      room('도서관','1F · 도서관','자율학습실 옆, 햇살이 길게 드는 열람실. 창가 자리는 시험 기간이면 금방 찬다.',['도서부','문예부','영어토론부']),
      room('동아리실','3F · 동아리실','학생회실과 방송실이 있는 층. 교지 마감일이 가까워지면 쉬는 시간에도 취재하러 오가는 발소리가 끊이지 않는다.',['교지편집부','모의유엔부']),
      room('과학실','2F · 과학실과 정보실','생명과학부가 모이는 층. 동아리 시간에도 학생회장이 회의실에 있을 거라고 생각했다면 한 층 더 내려가 보자.',[2,'화학탐구부','로봇공학부']),
      room('예술실','4F · 음악실과 미술실','악기 소리가 흘러나오는 음악실 옆에는 미술실이 있다. 밤하늘을 보러 갈 때는 이 층 천문준비실에서 집합!',['관현악부','미술부','천체관측부'])
    ]],
    clubs:['연화관','동아리 전용관',[
      room('소극장','3F · 301호 영화감상부','영화 한 편이 끝날 때까지 아무도 말을 걸지 않는다. 신재원이 이 동아리를 좋아할 만도 하다.',[0]),
      room('암실','3F · 302호 사진부','사진실 안쪽 붉은 불빛 아래서 사진이 떠오른다. 소극장으로 가는 길엔 인화물 건조대도 한번 살펴보자.',[7]),
      room('마술부','2F · 201호 마술연습실','관객은 딱 한 명이면 충분하다. 다만 그 한 명이 좋아하는 선배일 때는 카드가 말을 좀 안 듣는다.',[1]),
      room('체스부','2F · 202호 대국실','창가 벤치가 있는 계단참을 지나 두 번째 방. 천유건에게 한 수 물려 달라고 하면 어떤 표정을 지을까?', [5]),
      room('공방','1F · 조리실과 카페실','동아리 작품이 걸린 중앙홀을 지나면 고소한 냄새부터 반긴다. 갓 구운 빵과 커피가 여기서 나온다.',['제과제빵부','바리스타부','공예부']),
      room('연습실','4F · 합주실과 보컬실','거울이 빼곡한 댄스부 연습실과 방음 설비를 갖춘 합주실. 축제 전이면 이 층에서 가장 늦게 불이 꺼진다.',['밴드부','댄스부','실용보컬부'])
    ]],
    gym:['월계관','체육관',[
      room('체육관','1F · 체육관과 육상부실','남쪽 문으로 나가면 곧장 운동장 트랙이다. 훈련이 끝난 뒤에는 매점까지 누가 먼저 도착할까?', [6,'육상부']),
      room('태권도장','2F · 태권도부','도장 바로 옆은 코치실. 요즘은 훈련이 끝나도 강태산 쪽에서 먼저 한 판 더 하자고 한다.',[4,'양진호 코치'])
    ]],
    lunch:['급식동','학생 식당',[
      room('급식실','1F · 배식실과 식당 / 2F · 제2식당','12시 30분부터 3학년, 2학년, 1학년 순으로 5분 간격 입장. 빈 식판으로 칭찬받는 쪽과 당근을 골라내는 쪽이 뚜렷하다.',[3,4,6])
    ]],
    hall:['화영관','강당',[
      room('강당','대극장 · 지하 연습실','7월 학생회장 선거부터 9월 천화제까지. 무대 위에서는 마이크를 테스트하고, 아래에서는 사진부가 자리를 잡는다.',[2,3,7],'행사 날 만날 수 있는 학생')
    ]],
    garden:['청목원','유리온실과 생태연못',[
      room('온실','급식동 동쪽 · 유리온실','생태연못을 지나면 유리온실이 나온다. 점심시간에 잠깐 산책하기 좋은 작은 정원이다.',['원예부','생태탐사부','봉사부'])
    ]],
    field:['운동장','서쪽 트랙',[
      room('운동장','서쪽 · 400m 트랙','월계관 남쪽으로 이어지는 트랙. 저 멀리 분홍 머리가 보인다 싶으면 어느새 바로 앞이다.',[6,'구대식 코치']),
      room('관람석','운동장 남쪽 · 체육창고 위','체육대회 날은 반마다 응원석을 차리는 곳. 계주 마지막 주자가 들어올 때 가장 시끄럽다.',[6,7],'체육대회 날 눈에 띄는 학생')
    ]],
    store:['중정','매점',[
      room('매점','천화관과 지성관 사이 · 백목련 옆','불닭빵을 노린다면 서둘러야 한다. 점심시간에 왔다간 매점에서 급식 홍보를 듣게 될지도.',[4,3])
    ]],
    north:['후문','은행나무길',[
      room('후문','천화관 북쪽 · 후문','본관 뒤편의 자판기와 벤치를 지나 은행나무길 끝까지 걸으면 후문이다.',[7],'카메라를 들고 지나갈지도'),
      room('산책길','천화관 뒤편 · 은행나무길','나무 사이로 햇빛이 잘게 부서진다. 잠깐 벤치에 앉아 쉬기에도, 인물 사진을 찍기에도 좋은 길.',[7],'사진을 찍으러 올지도')
    ]],
    gate:['정문','등하굣길',[
      room('정문','남쪽 · 경비실 옆','등교 마감은 오전 8시 20분. 길 건너 편의점에선 훈련을 마친 운동부가 간식을 고르곤 한다.',[4,6],'방과 후 마주칠지도'),
      room('공원','교외 · 하교 후','교복 차림으로 나란히 걷기 좋은 물가. 해 질 무렵엔 카메라를 챙겨 나와도 좋겠다.',[7],'노을을 찍으러 올지도'),
      room('번화가','교외 · 하교 후','교문 밖에서 마주치면 괜히 한 번 더 돌아보게 된다. 사복 차림도 알아볼 수 있을까?',[], '방과 후')
    ]],
    plaza:['중앙광장','분수대',[
      room('중앙광장','정문에서 천화관으로 가는 길','분수대를 지나면 본관 현관이 보인다. 방과 후 여럿이 만나기로 했다면 약속 장소로 딱이다.',[7,3],'약속을 잡고 기다릴지도')
    ]],
    east:['동쪽 체육시설','코트와 실내 구장',[
      room('동쪽 체육시설','연화관 남쪽 · 화영관 동쪽','야외 농구장과 테니스 코트, 실내 배드민턴장이 모여 있다. 육상 트랙은 반대편인 서쪽!',['농구부','테니스부','배드민턴부'])
    ]],
    bridge:['구름다리','3F 연결 통로',[
      room('3F 구름다리','천화관 동쪽 ↔ 지성관 서쪽','2학년 인반에서 층을 바꾸지 않고 학생회실과 방송실까지 가는 지름길.',[3,2],'회의 전후에 마주칠지도')
    ]],
    passage:['회랑','1F 연결 통로',[
      room('1F 회랑','지성관 동문 ↔ 연화관 서문','비 오는 날에도 우산 없이 동아리 전용관으로 건너갈 수 있다. 동아리 모집 공고는 이곳 게시판에서 확인하자.',[1,5,7,0],'동아리 시간에 마주칠지도')
    ]]
  };
  const zones=[
    ['main',285,246,305,241],['study',687,293,166,183],['clubs',917,287,145,197],
    ['gym',102,118,201,142],['lunch',526,144,261,117],['garden',839,115,206,137],['hall',594,512,225,162],
    ['field',48,304,237,174],['field',63,478,221,82,1],['store',582,433,104,81],
    ['north',377,84,134,78],['north',377,162,134,82,1],['gate',355,657,200,95],
    ['plaza',324,503,234,154],['east',838,515,227,175],['bridge',590,310,97,113],['passage',853,356,64,98]
  ];
  const levels=[
    ['main',['1학년 교실 · 차이현, 장바름','2학년 인반 · 중앙계단 옆 ♥','3학년 교실 · 권정혁, 류시완','교무실 · 보건실 · 상담실'],[5,0,6,2]],
    ['study',['음악실 · 미술실 · 천문준비실','학생회실 · 방송실 · 동아리실','과학실 · 정보실','도서관 · 자율학습실'],[5,0,4,2]],
    ['clubs',['밴드 · 댄스 · 실용보컬','소극장 · 사진실 · 만화 작업실','마술 · 체스 · 보드게임','제과제빵 · 바리스타 · 공예'],[5,0,2,4]]
  ];
  function button(id,n,body,cls='',extra=''){
    return `<button class="${cls}" data-place="${id}" data-room="${n}" aria-haspopup="dialog" ${extra}>${body}</button>`;
  }
  function floorGuide(){
    return `<div class="floor-guide">${levels.map(([id,lines,indices])=>`<section>
      <h3>${button(id,0,places[id][0]+' <small>'+places[id][1]+'</small>')}</h3>
      ${lines.map((s,i)=>{
        const row='<b>'+(4-i)+'F</b> '+s;
        return button(id,indices[i],row,id==='main'&&i===1?'my-floor':'');
      }).join('')}</section>`).join('')}
      <div class="floor-path">서계단　정반 · 숙반 · <strong>인반</strong>　중앙계단　덕반 · 예반 · 지반　동계단</div></div>`;
  }
  function markup(){
    const targets=zones.map(([id,x,y,w,h,n=0 ])=>{
      const name=n?places[id][2][n].label:places[id][0];
      return button(id,n,'','map-target',`aria-label="${name}" style="left:${x/11.2}%;top:${y/8.06}%;width:${w/11.2}%;height:${h/8.06}%"`);
    }).join('');
    return `<div class="campus-page">
      <div class="school-tools"><span>건물을 눌러보세요. 누굴 만날 수 있을까요?</span>
      <button data-jump="term">학사일정 ↓</button><button data-zoom="plan" aria-pressed="false">＋ 지도 확대</button></div>
      <div class="campus-frame">
        <div class="campus-scroll" id="plan"><div class="map-stage"><img src="${map}" alt="천화고등학교 교내 지도" width="1600" height="1512">${targets}</div></div>
        ${floorGuide()}
      </div>
      <div class="school-index"><label>학교 둘러보기 <select aria-label="장소 바로가기"><option value="">장소 바로가기</option>${Object.entries(places).map(([id,[title,,rooms]])=>`<optgroup label="${title}">${rooms.map((r,i)=>`<option value="${id}/${i}">${title} · ${r.label}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <a href="${map}" target="_blank" rel="noopener">지도 원본 ↗</a></div>
      <div class="school-tools" id="term"><h2>학사일정</h2><button data-jump="page">교내 지도 ↑</button><button data-zoom="year" aria-pressed="false">＋ 일정 확대</button></div>
      <div class="campus-scroll" id="year"><a href="${calendar}" target="_blank" rel="noopener"><img loading="lazy" width="2160" height="3055" alt="천화고 연간 학사일정표 · 원본 열기" src="${calendar}"></a></div>
    </div>`;
  }
  function detail(id,n){
    const [,,rooms]=places[id], {label,where,note,who,group}=rooms[n];
    const pic=art.indexOf(label.endsWith('교실')?'교실':label);
    const [,x,y,w,h]=zones.find(([zone,,,,,sub=0])=>id===zone&&n===sub)||zones.find(z=>z[0]===id);
    const cx=(x+w/2)/1120,cy=(y+h/2)/1058.4;
    const zoom=Math.min(5,Math.max(2.1,390/h));
    const crop=(pos,scale)=>Math.max(0,Math.min(100,(pos*scale-.5)/(scale-1)*100));
    const photo=pic>=0?`<img src="assets/g${pic}.webp" alt="${label} 배경" width="1280" height="512">`:
      `<div class="zone-crop" role="img" aria-label="${label} 위치" style="background-image:url(${map});background-size:${zoom*100}% auto;background-position:${crop(cx,zoom)}% ${crop(cy,zoom*2.3625)}%"></div>`;
    const names=who.map(s=>typeof s==='number'?`<span><img src="assets/sd${s}.webp" alt="">${people[s][0]}</span>`:`<span>${s}</span>`).join('');
    const tabs=rooms.length>1?`<div class="room-tabs">${rooms.map((r,i)=>`<button data-scene="${i}" aria-pressed="${i===n}">${r.label}</button>`).join('')}</div>`:'';
    return `<article class="school-place" data-building="${id}">${tabs}
      <div class="place-image">${photo}</div>
      <div class="place-details" aria-live="polite"><h3>${label} <small>${where}</small></h3>
      <p>${note}</p>${names?`<div class="regulars"><b>♥ ${group}</b>${names}</div>`:''}</div>
      <button class="option" data-back>◀ 지도로 돌아가기</button></article>`;
  }
  function visit(id,n=0){
    const [title,kind]=places[id];
    popup(title+'　·　'+kind,detail(id,n),true);
  }
  function handle(el){
    const {place,room,scene,zoom,jump}=el.dataset;
    if(place)visit(place,Number(room));
    if(scene!==undefined){
      const id=el.closest('.school-place').dataset.building;
      $('#inside').innerHTML=detail(id,Number(scene));
      $('#inside [aria-pressed=true]').focus({preventScroll:true});
    }
    if(zoom){
      const wrap=document.getElementById(zoom),open=wrap.classList.toggle('is-wide');
      el.textContent=(open?'－ ':'＋ ')+(zoom==='plan'?'지도':'일정')+(open?' 축소':' 확대');
      el.setAttribute('aria-pressed',String(open));
      wrap.scrollLeft=open?(wrap.scrollWidth-wrap.clientWidth)/2:0;
    }
    if(jump)document.getElementById(jump).scrollIntoView({block:'start'});
  }
  document.addEventListener('change',e=>{
    if(!e.target.matches('.school-index select')||!e.target.value)return;
    const [id,n]=e.target.value.split('/');
    e.target.value='';
    visit(id,Number(n));
  });
  return {markup,handle};
})();
