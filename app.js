/* KAIST OverEdge 2기 추진계획 · 2027 일정 — interactions */
(function () {
  'use strict';

  /* ---------------- Navigation ---------------- */
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('nav-toggle');
  var drawer = document.getElementById('drawer');
  var progress = document.getElementById('progress');
  var totop = document.getElementById('totop');

  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
    window.setTimeout(function () { drawer.hidden = true; }, 220);
  }
  function openDrawer() {
    drawer.hidden = false;
    window.requestAnimationFrame(function () { drawer.classList.add('is-open'); });
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '메뉴 닫기');
  }
  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000) closeDrawer();
    });
  }

  var printBtn = document.getElementById('print-btn');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  var onScroll = function () {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('is-scrolled', y > 8);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    if (totop) totop.classList.toggle('is-on', y > 640);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (totop) totop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  /* ---------------- Scroll spy ---------------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sections = links.map(function (a) {
    var id = a.getAttribute('href');
    return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
  }).filter(Boolean);
  var current = null;
  function setActive(sec) {
    if (sec === current) return;
    current = sec;
    links.forEach(function (a) {
      var on = sec && a.getAttribute('href') === '#' + sec.id;
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      var visible = entries.filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      if (visible.length) setActive(visible[0].target);
    }, { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.2, 0.6, 1] });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------- Reveal ---------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('print').matches) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); ro.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------- Gantt ---------------- */
  var TRACKS = {
    sel: { name: '선발·평가', color: '#2F6DB5' },
    edu: { name: '교육·행사', color: '#16856B' },
    men: { name: '멘토링·매칭', color: '#6B4FA8' },
    biz: { name: '사업화·인프라', color: '#B23A5F' }
  };
  var ORDER = ['sel', 'edu', 'men', 'biz'];

  var ACTIVITIES = [
    { track: 'sel', name: '사전 홍보', start: '2027-03-29', end: '2027-04-16', desc: '창업가 대상 사전 홍보 (3주)' },
    { track: 'sel', name: '참가자 모집', start: '2027-04-19', end: '2027-05-14', desc: '서울 50 · 대전 50 (모집 규모 100명)' },
    { track: 'sel', name: '100명 선정 (서류 → 인터뷰) · 6/11 발표', start: '2027-05-17', end: '2027-06-11', desc: '1차 서류 → 2차 인터뷰, 6/11(금) 합격자 발표' },
    { track: 'sel', name: 'AI 서포터즈 모집·선정', start: '2027-07-01', end: '2027-08-06', desc: '모집 7/1~7/23 · 선정 7/26~8/6' },
    { track: 'sel', name: '1차 오디션 (동영상 평가) · 100→50', start: '2027-08-09', end: '2027-08-20', desc: '1차 오디션으로 100명 → 50명 선발' },
    { track: 'sel', name: '최종 오디션 (온라인 평가) · 50→25', start: '2027-10-29', end: '2027-11-05', desc: '최종 오디션으로 50명 → 25명 선발' },

    { track: 'edu', name: '온라인 사업설명회', point: '2027-04-26', desc: '모집 기간 중 온라인 설명회' },
    { track: 'edu', name: '발대식', point: '2027-06-24', desc: '100명 대상 프로그램 착수' },
    { track: 'edu', name: '비즈니스 기초 교육 (#AWS 협업)', start: '2027-06-28', end: '2027-07-09', desc: '1) 창업 사례교육 2) BMC 기반 사업전략 수립' },
    { track: 'edu', name: 'AI 교육 (전문역량 강화)', start: '2027-07-12', end: '2027-08-06', desc: 'AI 실무 역량 교육 (4주)' },
    { track: 'edu', name: '50인 캠프', start: '2027-09-02', end: '2027-09-04', desc: '초기 프로토타입 완성 & 방향성 설정' },
    { track: 'edu', name: '온라인 특강 2회 (9/23 · 10/7)', points: ['2027-09-23', '2027-10-07'], desc: '전체 대상 온라인 특강 2회' },
    { track: 'edu', name: '대표멘토 오피스아워', start: '2027-11-08', end: '2027-11-19', desc: '로드맵 전략 수립 (2주)' },
    { track: 'edu', name: '데모데이 (#컴업 연계)', start: '2027-12-09', end: '2027-12-10', desc: '25명 및 수료팀 대상 데모데이' },

    { track: 'men', name: '1차 사업 멘토 매칭·멘토링 (담임제)', start: '2027-06-28', end: '2027-08-06', desc: '담임 멘토 배정(6/28~7/9) 후 8/6까지 1차 멘토링' },
    { track: 'men', name: '2차 사업멘토·AI 서포터즈 매칭·멘토링 (전담제)', start: '2027-08-23', end: '2027-10-28', desc: '전담제 매칭(8/23~9/4) 후 10/28까지 전담 멘토링 라운드' },
    { track: 'men', name: '3차 선택멘토링 (기술·사업·글로벌)', start: '2027-11-09', end: '2027-12-11', desc: '기술·사업·글로벌 전 분야 선택형 (5주)' },

    { track: 'biz', name: '1차 AI 서비스 지원 (교육용 풀패키지)', start: '2027-07-12', end: '2027-08-06', desc: '교육용 AI 서비스 일괄 지원' },
    { track: 'biz', name: '2차 AI 서비스 지원 · 맥미니 대여', start: '2027-08-23', end: '2027-12-10', desc: '챗GPT·클로드 / 단계별 진출자 API키 추가 제공 / 최종 오디션 진출자 맥미니 대여' },
    { track: 'biz', name: '1차 사업화자금 지원', point: '2027-09-10', desc: '1차 지원금 집행' },
    { track: 'biz', name: '최종 사업화자금 지원 (11월 중) *', point: '2027-11-13', unc: true, desc: '엑셀 원본 11월 2주차 셀에 9/10(금)으로 표기된 오기 → 실제 지급일을 11월 중순으로 확정해야 함' }
  ];

  var TMIN = Date.UTC(2027, 2, 1);
  var TMAX = Date.UTC(2027, 11, 31);
  var SPAN = TMAX - TMIN;
  function d(s) { var p = s.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function pct(s) { return ((d(s) - TMIN) / SPAN) * 100; }
  function pctEnd(s) { return ((d(s) + 86400000 - TMIN) / SPAN) * 100; }
  function short(s) { var p = s.split('-'); return (+p[1]) + '/' + (+p[2]); }
  function periodText(a) {
    if (a.points) return a.points.map(short).join(' · ');
    if (a.point) return short(a.point);
    return short(a.start) + '~' + short(a.end);
  }
  function fullPeriod(a) {
    if (a.points) return a.points.map(function (p) { return '2027. ' + short(p); }).join(' · ');
    if (a.point) return '2027. ' + short(a.point);
    return '2027. ' + short(a.start) + ' ~ ' + short(a.end);
  }

  var tip = document.getElementById('g-tip');
  function showTip(a, el) {
    if (!tip) return;
    tip.innerHTML = '<b>' + a.name + '</b><span class="meta">' + fullPeriod(a) + '</span>' +
      '<span class="desc">' + a.desc + '</span><span class="tag2">' + TRACKS[a.track].name + '</span>';
    tip.classList.add('is-on');
    tip.setAttribute('aria-hidden', 'false');
    var r = el.getBoundingClientRect();
    var tw = tip.offsetWidth, th = tip.offsetHeight;
    var left = r.left + r.width / 2 - tw / 2;
    var top = r.top - th - 12;
    if (top < 8) top = r.bottom + 12;
    left = Math.max(10, Math.min(window.innerWidth - tw - 10, left));
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }
  function hideTip() {
    if (!tip) return;
    tip.classList.remove('is-on');
    tip.setAttribute('aria-hidden', 'true');
  }

  var gantt = document.getElementById('gantt');
  var agenda = document.getElementById('gantt-agenda');
  if (gantt) {
    var html = '';
    html += '<div class="g-head"><div class="corner">활동 · 21개</div><div class="g-months">';
    for (var m = 3; m <= 12; m++) {
      var left = pct('2027-' + (m < 10 ? '0' + m : m) + '-01');
      html += '<div class="g-month" style="left:' + left.toFixed(3) + '%">' + m + '월</div>';
    }
    html += '</div></div><div class="g-body" style="position:relative;">';
    html += '<div class="g-grid">';
    for (var m2 = 3; m2 <= 12; m2++) {
      var l2 = pct('2027-' + (m2 < 10 ? '0' + m2 : m2) + '-01');
      html += '<i class="q" style="left:' + l2.toFixed(3) + '%"></i>';
    }
    html += '</div>';
    ORDER.forEach(function (t) {
      var items = ACTIVITIES.filter(function (a) { return a.track === t; });
      html += '<div class="g-group" data-group="' + t + '"><span><i class="dot" style="background:' + TRACKS[t].color + '"></i>' +
        TRACKS[t].name + '<span class="cnt">' + items.length + '개 활동</span></span></div>';
      items.forEach(function (a, i) {
        html += '<div class="g-row" data-track="' + t + '"><div class="g-name">' + a.name + '</div><div class="g-track">';
        if (a.points) {
          a.points.forEach(function (p) {
            html += '<button class="g-point" type="button" data-ix="' + ACTIVITIES.indexOf(a) + '" style="left:' + pct(p).toFixed(3) +
              '%;background:' + TRACKS[t].color + '" aria-label="' + a.name + ' ' + short(p) + '"></button>';
          });
        } else if (a.point) {
          html += '<button class="g-point' + (a.unc ? ' unc' : '') + '" type="button" data-ix="' + ACTIVITIES.indexOf(a) +
            '" style="left:' + pct(a.point).toFixed(3) + '%;background:' + (a.unc ? '#fff' : TRACKS[t].color) + '" aria-label="' + a.name + ' ' + short(a.point) + '"></button>';
        } else {
          var days = Math.round((d(a.end) - d(a.start)) / 86400000) + 1;
          if (days <= 3) {
            var mid = pct(a.start) + (pctEnd(a.end) - pct(a.start)) / 2;
            html += '<button class="g-point" type="button" data-ix="' + ACTIVITIES.indexOf(a) + '" style="left:' + mid.toFixed(3) +
              '%;background:' + TRACKS[t].color + '" aria-label="' + a.name + ' ' + periodText(a) + '"></button>';
          } else {
            var l = pct(a.start), w = Math.max(0.7, pctEnd(a.end) - l);
            html += '<button class="g-bar" type="button" data-ix="' + ACTIVITIES.indexOf(a) + '" style="left:' + l.toFixed(3) +
              '%;width:' + w.toFixed(3) + '%;background:' + TRACKS[t].color + '" aria-label="' + a.name + ' ' + periodText(a) + '"></button>';
          }
        }
        html += '</div></div>';
      });
    });
    html += '</div>';
    gantt.innerHTML = html;

    gantt.addEventListener('mouseover', function (e) {
      var el = e.target.closest('.g-bar, .g-point');
      if (el) showTip(ACTIVITIES[+el.dataset.ix], el);
    });
    gantt.addEventListener('mouseout', function (e) {
      if (e.target.closest('.g-bar, .g-point')) hideTip();
    });
    gantt.addEventListener('focusin', function (e) {
      var el = e.target.closest('.g-bar, .g-point');
      if (el) showTip(ACTIVITIES[+el.dataset.ix], el);
    });
    gantt.addEventListener('focusout', hideTip);
    gantt.addEventListener('click', function (e) {
      var el = e.target.closest('.g-bar, .g-point');
      if (el) showTip(ACTIVITIES[+el.dataset.ix], el);
    });
    document.addEventListener('scroll', hideTip, { passive: true });
  }

  if (agenda) {
    var ah = '';
    ORDER.forEach(function (t) {
      var items = ACTIVITIES.filter(function (a) { return a.track === t; });
      ah += '<div class="ag-group" data-group="' + t + '"><div class="ag-head"><i class="dot" style="background:' +
        TRACKS[t].color + '"></i>' + TRACKS[t].name + ' · ' + items.length + '개</div>';
      items.forEach(function (a) {
        ah += '<div class="ag-item" data-track="' + t + '"><span class="nm">' + a.name + '</span><span class="pd">' +
          periodText(a) + '</span><span class="desc">' + a.desc + '</span></div>';
      });
      ah += '</div>';
    });
    agenda.innerHTML = ah;
  }

  /* gantt track filter */
  var gchips = document.getElementById('gantt-chips');
  if (gchips) {
    gchips.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-track]');
      if (!btn) return;
      var t = btn.dataset.track;
      Array.prototype.forEach.call(gchips.querySelectorAll('button'), function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var rows = document.querySelectorAll('#gantt .g-row, #gantt-agenda .ag-item');
      Array.prototype.forEach.call(rows, function (r) {
        r.classList.toggle('is-hidden', !(t === 'all' || r.dataset.track === t));
      });
      var groups = document.querySelectorAll('#gantt .g-group, #gantt-agenda .ag-group');
      Array.prototype.forEach.call(groups, function (g) {
        g.style.display = (t === 'all' || g.dataset.group === t) ? '' : 'none';
      });
      hideTip();
    });
  }

  /* ---------------- Schedule tables: filter + search ---------------- */
  function setupSchedule(key) {
    var table = document.querySelector('table[data-table="' + key + '"]');
    if (!table) return;
    var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
    var chips = document.querySelector('[data-filter="' + key + '"]');
    var searchWrap = document.querySelector('[data-search="' + key + '"]');
    var input = searchWrap ? searchWrap.querySelector('input') : null;
    var clearBtn = searchWrap ? searchWrap.querySelector('.clear') : null;
    var empty = document.querySelector('[data-empty="' + key + '"]');
    var state = { track: 'all', q: '' };

    var countEl = document.createElement('span');
    countEl.className = 'count';
    countEl.setAttribute('aria-live', 'polite');
    if (chips && chips.parentNode) chips.parentNode.appendChild(countEl);

    function apply() {
      var shown = 0;
      rows.forEach(function (r) {
        var okTrack = state.track === 'all' || r.dataset.track === state.track;
        var okText = !state.q || r.textContent.toLowerCase().indexOf(state.q) !== -1;
        var on = okTrack && okText;
        r.hidden = !on;
        if (on) shown++;
      });
      countEl.textContent = shown + ' / ' + rows.length + '개 표시';
      empty.classList.toggle('is-shown', shown === 0);
    }

    if (chips) {
      chips.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-track]');
        if (!btn) return;
        Array.prototype.forEach.call(chips.querySelectorAll('button'), function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        state.track = btn.dataset.track;
        apply();
      });
    }
    if (input) {
      input.addEventListener('input', function () {
        state.q = input.value.trim().toLowerCase();
        if (searchWrap) searchWrap.classList.toggle('has-value', input.value.length > 0);
        apply();
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          input.value = '';
          state.q = '';
          if (searchWrap) searchWrap.classList.remove('has-value');
          apply();
        }
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = ''; state.q = '';
        searchWrap.classList.remove('has-value');
        apply();
        input.focus();
      });
    }
    apply();
  }
  setupSchedule('h1');
  setupSchedule('h2');

  /* ---------------- Excel month jump ---------------- */
  Array.prototype.forEach.call(document.querySelectorAll('.mbtn[data-xls]'), function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.dataset.xls, col = +btn.dataset.col;
      var scroller = document.querySelector('[data-xls-scroll="' + key + '"]');
      if (!scroller) return;
      var table = scroller.querySelector('table.xls');
      var heads = table.querySelectorAll('thead tr:last-child th');
      var target = heads[col];
      if (!target) return;
      var labelWidth = 174;
      var left = target.offsetLeft - labelWidth;
      scroller.scrollTo({ left: Math.max(0, left), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });

  /* ---------------- Details: open filters keep state ---------------- */
  var details = document.querySelector('.detail');
  if (details) {
    details.addEventListener('toggle', function () { hideTip(); });
  }
})();
