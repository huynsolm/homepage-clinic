// 진료실: 처방, 건강검진표, 심전도, 움직임 멈추기
{
  const $ = (i) => document.getElementById(i),
    lab = $('lab'),
    items = [...lab.querySelectorAll('[data-f]')];
  const fixed = () => items.filter((e) => e.classList.contains('on'));
  // 고친 개수가 늘수록 심전도가 규칙적으로 바뀜
  const ecg = (n) => {
    const bad = 1 - n / 4,
      j = [0.9, -0.7, 0.5, -1, 0.8, -0.4, 1, -0.6];
    let one = '';
    for (let k = 0; k < 8; k++) {
      const x = k * 150 + j[k] * 30 * bad,
        a = 30 * (1 - bad * (k % 2 ? 0.75 : 0.1)),
        w = j[(k + 3) % 8] * 9 * bad;
      one += [
        [30, w],
        [46, -6 + w],
        [58, 0],
        [68, -a],
        [80, a * 0.75],
        [90, 0],
        [112, -9 * (1 - bad) - w],
        [130, 0],
      ]
        .map(([p, y]) => `L${Math.round(X + x + p)} ${Math.round(44 + y)}`)
        .join('');
    }
    return one;
  };
  // 명암비는 WCAG 공식으로, 너비는 실제 화면 크기로 계산
  const lum = (h) =>
    [1, 3, 5]
      .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((t, c, i) => t + c * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (h) => (1.05 / (lum(h) + 0.05)).toFixed(2) + ':1';
  const vital = () => {
    lab.querySelector('.stage').dataset.w = $('phone').clientWidth + 'px';
    const v = {
      img: ['흐림', '선명'],
      shift: ['밀림', '고정'],
      mob: ['500px', $('phone').clientWidth + 'px'],
      con: [ratio('#cbd5d7'), ratio('#0b2c34')],
    };
    lab.querySelectorAll('[data-v]').forEach((d) => {
      const ok = lab.classList.contains('f-' + d.dataset.v);
      d.classList.toggle('ok', ok);
      d.lastElementChild.textContent = v[d.dataset.v][+ok];
    });
  };
  // 치수선에는 실제로 잰 크기를 표시
  const size = () => {
    const s = $('shot').getBoundingClientRect();
    $('dw').textContent = Math.round(s.width) + 'px';
    $('dh').textContent = Math.round(s.height) + 'px';
  };
  addEventListener('resize', () => {
    vital();
    size();
  });
  document.fonts?.ready.then(size);
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches || document.body.classList.contains('still');
  let X = 0;
  const draw = () => {
    const n = fixed().length;
    X = 0;
    const a = ecg(n);
    X = 1200;
    $('beat').setAttribute('d', 'M0 44' + a + ecg(n) + 'L2400 44');
    $('left').textContent = n < 4 ? `남은 증상 ${4 - n}개` : '모두 나았습니다';
    $('all').textContent = n < 4 ? '한 번에 치료' : '다시 진료하기';
    lab.classList.toggle('done', n === 4);
    $('phone').setAttribute(
      'aria-label',
      n < 4 ? `가상 병원 홈페이지의 모바일 화면. 남은 증상 ${4 - n}개` : '모두 고친 가상 병원 홈페이지의 모바일 화면',
    );
    vital();
  };
  const set = (e, on) => {
    e.classList.toggle('on', on);
    lab.classList.toggle('f-' + e.dataset.f, on);
    const b = e.querySelector('button');
    b.setAttribute('aria-pressed', on);
    b.textContent = on ? '되돌리기' : '처방';
    b.setAttribute('aria-label', e.querySelector('h3').textContent + ' ' + b.textContent);
  };
  const sweep = () => {
    const s = $('scan');
    s.classList.remove('go');
    void s.offsetWidth;
    s.classList.add('go');
  };
  items.forEach((e) =>
    e.querySelector('button').addEventListener('click', () => {
      const on = !e.classList.contains('on');
      if (on) sweep();
      set(e, on);
      draw();
    }),
  );
  let timers = [];
  $('all').addEventListener('click', () => {
    timers.forEach(clearTimeout);
    timers = [];
    if (fixed().length === 4) {
      items.forEach((e) => set(e, false));
      draw();
      return;
    }
    if (calm()) {
      items.forEach((e) => set(e, true));
      draw();
      return;
    }
    items
      .filter((e) => !e.classList.contains('on'))
      .forEach((e, i) =>
        timers.push(
          setTimeout(() => {
            sweep();
            set(e, true);
            draw();
          }, i * 800),
        ),
      );
  });
  $('still').addEventListener('click', () => {
    const s = document.body.classList.toggle('still');
    $('still').setAttribute('aria-pressed', s);
    $('still').innerHTML = s ? '<span class="long">다시 </span>움직이기' : '<span class="long">움직임 </span>멈추기';
  });
  draw();
}
