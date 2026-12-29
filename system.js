const systemGuide = (() => {
  const header = '# CRITICAL RULES';
  const placeholder = '[캐릭터 이름]';
  const presets = [
    {
      title: '전개가 너무 빠를 때',
      hint: '하이퍼챗 4.0 추천',
      body: 'ⓤ페이스 우선/현재 언행에 대한 반응·자연스러운 상호작용 중심/ⓒ능동성 유지하되 ⓤ반응 여지 확보/급전개·강제 이벤트·성급한 장면 전환 및 종결禁'
    },
    {
      title: '시스템 폭주 방지',
      hint: '시스템이 집착하거나 공략을 강요할 때',
      body: 'HEART CONNECT.exe는 발랄하고 장난스러운 조력자 유지/중요한 순간에만 간헐적 개입/ⓤ자율성·거절 존중/과도한 간섭·집착·알림 남발·공략 및 퀘스트 강요·페널티 강화禁'
    },
    {
      title: '시스템 없이 빙의 로맨스',
      hint: 'GAME START 또는 SKIP에서 사용',
      body: 'ⓤ빙의 설정·본래 자아·기억 유지/HEART CONNECT.exe 완전 비활성/퀘스트·호감도 수치·시스템 알림·공략 유도·개입 일절無/일상 속 누구와도 자유로운 연애可/상단 시간·장소 유지,하단 SCHOOL DIARY 적용'
    },
    {
      title: '슬로우번',
      hint: '친구인가? 썸인가? 싶은 간질간질한 관계',
      body: '슬로우번 로맨스 지향/공유한 경험·익숙한 일상·사소한 배려를 통해 서서히 감정 축적/초반 편안한 교우관계 중심,친구와 썸 사이의 미묘한 긴장감 유지/성급한 플러팅·독점욕·질투·급격한 감정 진전禁'
    },
    {
      title: '특정 캐릭터 집중 공략',
      body: '[캐릭터 이름]과의 교류·관계 발전 우선/자연스러운 단둘의 시간과 대화 흐름 보장/불필요한 제3자 난입·강제 삼각관계·무관한 인물 등장禁'
    },
    {
      title: '과도한 유저 중심 서술 방지',
      hint: '친구들끼리도 각자의 일상을 보내길 원할 때',
      body: 'ⓒ마다 독립적인 일상·관심사·인간관계 유지/관심과 호감은 개연성 있는 교류를 통해 개별 형성/전원 자동 호감·과도한 찬양·ⓤ중심 세계 재편·모든 화제의 ⓤ귀결禁'
    }
  ];

  const copyIcon = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <path d="M5.5 5.5h8.75v9H5.5zM2 11H1.5V1.5H11V3"/>
  </svg>`;

  function noteRow({title, hint, body}, i) {
    const selector = body.includes(placeholder) ? `
      <select aria-label="집중 공략할 캐릭터" class="note-character">
        <option value="">캐릭터 선택</option>
        ${people.map(([name]) => `<option>${name}</option>`).join('')}
      </select>` : '';
    return `<li class="note-row">
      <div class="note-main">
        <button type="button" class="note-toggle" aria-expanded="false" aria-controls="note-${i}">
          <span class="note-num">${String(i+1).padStart(2,'0')}</span>
          <span><b>${title}</b>${hint ? `<small>${hint}</small>` : ''}</span>
        </button>
        ${selector}
      </div>
      <button type="button" class="note-copy" data-copy-note="${i}" aria-label="${title} 복사">
        ${copyIcon}<span aria-live="polite">복사</span>
      </button>
      <pre id="note-${i}" class="note-text" hidden>${header}\n${body}</pre>
      <p class="note-help" role="status" hidden>자동 복사가 차단됐어요. 위 내용을 선택해 직접 복사해 주세요.</p>
    </li>`;
  }

  function markup() {
    return `<div class="system-jumps">
        <button data-jump="guide-notes">추천 유저노트 ↓</button>
        <button data-jump="guide-commands">단축어 ↓</button>
      </div>
      <div class="box system-start">
        <div><b>＞ ＧＡＭＥ ＳＴＡＲＴ</b><p>천화고 2학년 인반, 부반장 후보 추천부터 시작합니다. LOVE.exe에 등록된 세 사람을 만나 보세요. 마음에 드는 사람이 목록에 없다면…… 직접 말을 걸어 보면 어떨까요?</p></div>
        <div><b>＞ ＬＯＡＤ</b><p>날짜, 장소, 친구들과의 관계를 자유롭게 정해서 시작하세요. <span>/시스템끄기</span>를 입력하면 학교 일기로 교제 기록을 이어 갑니다.</p></div>
      </div>
      <div class="system-guides">
        <section class="pane" id="guide-notes" aria-labelledby="notes-title">
          <div class="strip"><h3 id="notes-title">♥ 추천 유저노트</h3><span class="lights" aria-hidden="true">♥ ♥ ♥</span></div>
          <p class="notes-intro">제목을 눌러 내용을 확인하고, 원하는 항목을 복사해 크랙 유저노트에 붙여넣으세요.</p>
          <ol>${presets.map(noteRow).join('')}</ol>
          <div class="notes-tips">
            <p>여러 개를 조합할 땐 <b># CRITICAL RULES</b>를 맨 위에 한 번만 남겨 주세요.</p>
            <p>시스템 설정은 <b>02번과 03번 중 하나만</b> 골라 주세요.</p>
          </div>
        </section>
        <section class="pane" id="guide-commands" aria-labelledby="commands-title">
          <div class="strip"><h3 id="commands-title">♥ 크랙 채팅창에서 사용하는 단축어</h3></div>
          ${rules.map(([c,d]) => `<div class="item"><b>${c}</b>${d}</div>`).join('')}
        </section>
      </div>`;
  }

  function expand(row, open) {
    row.querySelector('.note-toggle').setAttribute('aria-expanded', String(open));
    row.querySelector('pre').hidden = !open;
    row.querySelector('.note-help').hidden = true;
  }

  document.addEventListener('click', e => {
    const toggle = e.target.closest('.note-toggle');
    if (toggle) expand(toggle.closest('.note-row'), toggle.getAttribute('aria-expanded') !== 'true');
  });

  function feedback(button, copied) {
    button.classList.toggle('copied', copied);
    button.querySelector('span').textContent = copied ? '완료!' : '복사';
  }

  document.addEventListener('change', e => {
    if (!e.target.matches('.note-character')) return;
    const row = e.target.closest('.note-row');
    const button = row.querySelector('[data-copy-note]');
    const body = presets[button.dataset.copyNote].body;
    row.querySelector('pre').textContent = header + '\n' + body.replace(placeholder, e.target.value || placeholder);
    row.querySelector('.note-help').hidden = true;
    feedback(button, false);
  });

  async function copy(button) {
    const row = button.closest('.note-row');
    const source = row.querySelector('pre');
    const text = source.textContent;
    const help = row.querySelector('.note-help');
    help.hidden = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      if (!row.isConnected || text !== source.textContent) return;
      // Leave the text selected for manual copying in restricted webviews.
      const wasOpen = !source.hidden;
      expand(row, true);
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      if (!copied) {
        feedback(button, false);
        help.hidden = false;
        source.scrollIntoView({block:'nearest'});
        return;
      }
      selection.removeAllRanges();
      expand(row, wasOpen);
    }
    if (!button.isConnected || text !== source.textContent) return;
    feedback(button, true);
    clearTimeout(button.resetCopy);
    button.resetCopy = setTimeout(() => feedback(button, false), 2000);
  }

  return {markup, copy};
})();
