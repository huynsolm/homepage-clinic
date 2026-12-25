// 첫 화면 질문과 답변, 전체 화면 이동
{
  const $ = (i) => document.getElementById(i),
    log = $('log'),
    ask = $('ask'),
    form = $('form'),
    chips = [...$('chips').children];
  // 메뉴별 답변과 이름
  const menu = {
    summary: ['핵심만 모았어요.', '요약'],
    clinic: ['마침 아픈 홈페이지가 하나 와 있어요.', '진료실'],
    about: ['홈페이지를 만들고, 운영하고, 점검해요.', '하는 일'],
    cases: ['대표 작업부터 화면으로 보여드릴게요.', '작업 사례'],
    ai: ['맡기는 일과 제가 판단하는 일을 나눠 뒀어요.', 'AI 활용'],
    contact: ['네, 여기 정리해 뒀어요.', '경력과 연락처'],
  };
  // 직접 입력한 질문에서 찾을 단어. 위에서부터 먼저 맞는 것을 사용
  const rules = [
    ['summary', /요약|30초|간단|바쁘|바빠/],
    ['ai', /(ai|에이아이|인공지능) ?활용/i],
    ['cases', /사례|포트폴리오|프로젝트|진료 ?기록|만든|gulp|걸프|챗봇|와인|viewport/i],
    ['contact', /연락|메일|경력|이력|기술|스택|회사|github|깃허브|css|html|react|리액트|next|typescript/i],
    ['ai', /ai|에이아이|인공지능|클로드|챗지피티|자동화|비급여|가격표|사이트맵/i],
    ['clinic', /고치|고쳐|수리|진료|아픈|처방|치료|체험/],
    ['about', /하는|무슨|어떤|누구|소개|업무|cms|접근성|반응형|운영|유지보수|퍼블리/i],
    ['cases', /작업/],
  ];
  let run = 0;
  const seen = new Set();
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches || document.body.classList.contains('still');
  const wait = (ms) => new Promise((r) => setTimeout(r, calm() ? 0 : ms));
  const add = (c) => {
    const p = document.createElement('p');
    p.className = c;
    log.append(p);
    return p;
  };
  const down = () => log.lastElementChild?.scrollIntoView({ block: 'nearest' });
  // 화면 전환: 주소의 #이름으로 화면을 고르므로 뒤로 가기도 동작
  const order = ['chat', 'clinic', 'about', 'cases', 'ai', 'contact'];
  let cur = '',
    timer;
  const settle = () => {
    clearTimeout(timer);
    order.forEach((k) => {
      $(k).classList.toggle('cur', k === cur);
      $(k).classList.remove('in', 'up');
    });
    $('wipe').className = '';
  };
  const show = (id, first) => {
    if (id === cur) return;
    if (id !== 'chat') seen.add(id);
    settle();
    const up = order.indexOf(id) < order.indexOf(cur) ? ' up' : '',
      e = $(id);
    cur = id;
    e.scrollTop = 0;
    $('dock').classList.toggle('off', id === 'chat');
    // 멈추기 버튼은 어느 화면에서든 쓸 수 있게 옮겨 다님
    if (id === 'chat') document.querySelector('.tools').append($('still'));
    else $('back').after($('still'));
    const i = order.indexOf(id),
      link = (b, k, t) => {
        b.hidden = !k;
        if (k) {
          b.href = '#' + k;
          b.innerHTML = t + '<span class="long">: ' + menu[k][1] + '</span>';
        }
      };
    link($('prev'), i > 1 && order[i - 1], '이전');
    link($('next'), order[i + 1], '다음');
    if (first || calm()) settle();
    else {
      e.className += ' in' + up;
      void $('wipe').offsetWidth;
      $('wipe').className = 'go' + up;
      timer = setTimeout(settle, 900);
    }
    if (!first) e.focus({ preventScroll: true });
    if (id === 'chat') down();
  };
  const route = (first) => {
    const h = location.hash.slice(1);
    show(order.includes(h) ? h : 'chat', first);
  };
  const go = (id) => {
    if (location.hash === '#' + id) show(id);
    else location.hash = id;
  };
  addEventListener('hashchange', () => {
    run++;
    clear();
    route();
  });
  addEventListener('keydown', (e) => {
    if (cur === 'chat' || e.altKey || e.shiftKey || e.ctrlKey || e.metaKey) return;
    // 본문의 링크나 버튼을 쓰는 중에는 화면을 넘기지 않음
    if (e.target.closest('a, button, summary') && !e.target.closest('#dock')) return;
    const b = e.key === 'ArrowRight' ? $('next') : e.key === 'ArrowLeft' ? $('prev') : 0;
    if (b && !b.hidden) b.click();
  });
  const write = async (text, put, ms, me) => {
    if (calm()) {
      put(text);
      return true;
    }
    for (let i = 1; i <= text.length; i++) {
      if (me !== run) return false;
      put(text.slice(0, i));
      await wait(ms);
    }
    return me === run;
  };
  const card = () => {
    const d = document.createElement('span'),
      P = 'https://biny-gilt.vercel.app/projects/',
      l = (h, t) =>
        h.startsWith('http')
          ? `<a href="${h}" target="_blank" rel="noopener">${t}<span class="sr"> (새 창)</span></a>`
          : `<a href="${h}">${t}</a>`;
    d.className = 'card';
    d.innerHTML = `<b>경력</b><span>웹퍼블리싱 10년 이상, 현재 페이지원 재직</span><b>기술</b><span>HTML, CSS, SCSS, Gulp, CMS 운영, 웹 접근성</span><b>실적</b><span>병원 홈페이지 약 35곳 구축 참여, 유지보수 약 4,800건(재수정 포함)</span><b>강점</b><span>AI로 반복 업무를 줄이고 결과는 직접 검수. 주간 업무 정리는 약 30분에서 5분으로 단축</span><b>대표 작업</b><span>${l(P + 'gulp-template', '병원 템플릿')} ${l(P + 'ezmedicom', '기업 사이트')} ${l(P + 'yuni-wine', '와인 브랜드')}</span><b>연락처</b><span>${l('mailto:salbulkyb@gmail.com', 'salbulkyb@gmail.com')}</span>`;
    return d;
  };
  const clear = () => {
    if (form.classList.contains('typing')) ask.value = '';
    log.querySelectorAll('.pending').forEach((e) => e.remove());
    chips.forEach((c) => c.classList.remove('now'));
    form.classList.remove('typing', 'send');
  };
  const answer = async (q, id, me) => {
    const m = add('me');
    m.textContent = q;
    ask.value = '';
    $('say').textContent = ''; // 같은 답이 이어져도 다시 읽도록 비움
    form.classList.add('send');
    const p = add('ai pending');
    p.innerHTML =
      '<svg class="wait" viewBox="0 0 96 28" aria-hidden="true"><path d="M0 16h30l6-10 8 20 7-14 5 4h40"/></svg>';
    down();
    const drop = () => {
      m.remove();
      p.remove();
    };
    await wait(320);
    if (me !== run) {
      drop();
      return;
    }
    form.classList.remove('send');
    p.classList.remove('pending');
    p.textContent = '';
    const text = id ? menu[id][0] : '그 질문은 아직 답을 준비하지 못했어요. 위에서 하나 골라주시겠어요?';
    $('say').textContent = text;
    const ok = await write(
      text,
      (t) => {
        p.textContent = t;
        down();
      },
      12,
      me,
    );
    if (!ok) {
      drop();
      return;
    }
    p.textContent = text;
    if (id === 'summary') {
      const c = card();
      c.tabIndex = -1;
      c.setAttribute('role', 'group');
      c.setAttribute('aria-label', '30초 요약');
      p.append(c);
      c.focus({ preventScroll: true });
      p.scrollIntoView({ block: 'nearest' });
      clear();
      return;
    }
    if (id) {
      const a = document.createElement('a');
      a.href = '#' + id;
      a.textContent = menu[id][1] + ' 보기';
      a.onclick = (e) => {
        e.preventDefault();
        run++;
        clear();
        go(id);
      };
      p.append(document.createElement('br'), a);
      down();
    }
    if (id) {
      await wait(260);
      if (me !== run) return;
      go(id);
    }
    clear();
  };
  chips.forEach((c) =>
    c.addEventListener('click', async (e) => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      clear();
      const me = ++run,
        q = c.textContent,
        id = c.dataset.id || c.hash.slice(1);
      if (id !== 'summary' && seen.has(id)) {
        go(id);
        return;
      } // 한 번 본 메뉴는 바로 이동
      c.classList.add('now');
      form.classList.add('typing');
      ask.value = '';
      if (
        !(await write(
          q,
          (t) => {
            ask.value = t;
            ask.scrollLeft = ask.scrollWidth;
          },
          18,
          me,
        ))
      )
        return;
      await wait(90);
      if (me !== run) return;
      form.classList.remove('typing');
      answer(q, id, me);
    }),
  );
  // 방문자가 직접 쓰기 시작하면 자동 입력을 멈춤
  // 한글 조합이 끊기지 않도록 글자가 들어오기 전인 keydown에서도 비움
  ['keydown', 'beforeinput'].forEach((t) =>
    ask.addEventListener(t, () => {
      if (form.classList.contains('typing')) {
        run++;
        clear();
      }
    }),
  );
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = ask.value.trim();
    if (!q || form.classList.contains('typing')) return;
    clear();
    answer(q, rules.find((x) => x[1].test(q))?.[0], ++run);
  });
  $('back').addEventListener('click', () => go('chat'));
  route(true);
}
