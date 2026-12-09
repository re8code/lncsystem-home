/* ==========================================================================
   Lee&Cha System — 공통 스크립트
   - 상단 메뉴·모바일 메뉴·푸터를 모든 페이지에 넣는다 (ARCHITECTURE ADR-010)
   - '공고' 메뉴는 상단 메뉴에 항상 둔다 (전자공고 초기화면 노출 — PRD §2)
   - Swiper·AOS는 CDN에서 못 받아도 내용이 보이도록 대비한다
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  var LANG = html.lang === 'en' ? 'en' : 'ko';
  var PAGE = document.body.getAttribute('data-page') || '';
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 임시 문의 메일 (PRD §4) — 본문에 글자로 노출하지 않는다
  var MAIL = ['triwon20', 'gmail.com'].join('@');

  var PAGES = ['about', 'technology', 'solutions', 'notice', 'contact'];
  function href(lang, page) {
    var base = lang === 'en' ? '/en/' : '/';
    return page === 'home' || !page ? base : base + page + '.html';
  }

  var T = {
    ko: {
      nav: { about: '회사 소개', technology: '기술', solutions: '솔루션', notice: '공고', contact: '문의' },
      cta: '도입 문의',
      langLabel: 'EN',
      langTitle: 'English',
      skip: '본문 바로가기',
      menu: '메뉴 열기',
      slogan: '전문가의 판단을 시스템으로. AI 기반 시스템 솔루션으로 산업의 일하는 방식을 바꿉니다.',
      colCompany: 'COMPANY',
      colSolutions: 'SOLUTIONS',
      sol1: '이앤차 공무',
      sol2: '이앤차 투찰',
      corp: '이앤차시스템 주식회사',
      ceoK: '대표자', ceo: '이성원',
      addrK: '주소', addr: '경기도 성남시 분당구 수내로 39',
      mailK: '문의', mail: '메일 보내기',
      notice: '전자공고',
      top: '맨 위로'
    },
    en: {
      nav: { about: 'Company', technology: 'Technology', solutions: 'Solutions', notice: 'Notices', contact: 'Contact' },
      cta: 'Contact us',
      langLabel: 'KO',
      langTitle: '한국어',
      skip: 'Skip to content',
      menu: 'Open menu',
      slogan: 'Turning expert judgment into systems. We change how industries work with AI-based system solutions.',
      colCompany: 'COMPANY',
      colSolutions: 'SOLUTIONS',
      sol1: 'Lee&Cha Gongmu',
      sol2: 'Lee&Cha Tuchal',
      corp: 'Lee&Cha System Co., Ltd.',
      ceoK: 'CEO', ceo: 'Seongwon Lee',
      addrK: 'Address', addr: '39 Sunae-ro, Bundang-gu, Seongnam-si, Gyeonggi-do, Korea',
      mailK: 'Contact', mail: 'Send an email',
      notice: 'Public notices',
      top: 'Back to top'
    }
  }[LANG];

  var ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
  };

  var LOGO = 'Lee<span class="amp">&amp;</span>Cha <span class="sys">System</span>';
  var otherLang = LANG === 'en' ? 'ko' : 'en';

  /* ---------- 상단 메뉴 ---------- */
  function buildHeader() {
    var links = PAGES.map(function (p) {
      var cls = (p === PAGE ? 'is-active' : '') + (p === 'notice' ? ' gnb__notice' : '');
      return '<a href="' + href(LANG, p) + '" class="' + cls.trim() + '"' + (p === PAGE ? ' aria-current="page"' : '') + '>' + T.nav[p] + '</a>';
    }).join('');
    var mlinks = PAGES.map(function (p) {
      return '<a href="' + href(LANG, p) + '"' + (p === PAGE ? ' class="is-active"' : '') + '>' + T.nav[p] + '</a>';
    }).join('');

    var h =
      '<a class="skip" href="#main">' + T.skip + '</a>' +
      '<div class="progress" id="progress"></div>' +
      '<header class="hdr" id="hdr">' +
        '<div class="container hdr__in">' +
          '<a class="logo" href="' + href(LANG, 'home') + '" aria-label="Lee&amp;Cha System">' + LOGO + '</a>' +
          '<nav class="gnb" aria-label="Main">' + links + '</nav>' +
          '<div class="hdr__right">' +
            '<a class="lang" href="' + href(otherLang, PAGE === '404' ? 'home' : PAGE) + '" hreflang="' + otherLang + '" title="' + T.langTitle + '">' + ICON.globe + T.langLabel + '</a>' +
            '<a class="btn btn--sm" href="' + href(LANG, 'contact') + '">' + T.cta + '</a>' +
            '<button class="burger" id="burger" aria-label="' + T.menu + '" aria-expanded="false"><span></span><span></span><span></span></button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<nav class="mnav" id="mnav" aria-label="Mobile">' + mlinks +
        '<div class="mnav__foot">' + T.corp + '</div>' +
      '</nav>';

    var slot = document.getElementById('site-header');
    if (slot) slot.outerHTML = h;
  }

  /* ---------- 푸터 ---------- */
  function buildFooter() {
    var year = new Date().getFullYear();
    var f =
      '<footer class="ftr">' +
        '<div class="container">' +
          '<div class="ftr__top">' +
            '<div><a class="logo" href="' + href(LANG, 'home') + '">' + LOGO + '</a><p class="ftr__slogan">' + T.slogan + '</p></div>' +
            '<div><h4>' + T.colCompany + '</h4><div class="ftr__links">' +
              '<a href="' + href(LANG, 'about') + '">' + T.nav.about + '</a>' +
              '<a href="' + href(LANG, 'technology') + '">' + T.nav.technology + '</a>' +
              '<a href="' + href(LANG, 'notice') + '">' + T.notice + '</a>' +
              '<a href="' + href(LANG, 'contact') + '">' + T.nav.contact + '</a>' +
            '</div></div>' +
            '<div><h4>' + T.colSolutions + '</h4><div class="ftr__links">' +
              '<a href="' + href(LANG, 'solutions') + '#gongmu">' + T.sol1 + '</a>' +
              '<a href="' + href(LANG, 'solutions') + '#tuchal">' + T.sol2 + '</a>' +
            '</div></div>' +
          '</div>' +
          '<div class="ftr__info">' +
            '<span><b>' + T.corp + '</b></span>' +
            '<span><b>' + T.ceoK + '</b>' + T.ceo + '</span>' +
            '<span><b>' + T.addrK + '</b>' + T.addr + '</span>' +
            '<span><b>' + T.mailK + '</b><a data-mail="" href="' + href(LANG, 'contact') + '">' + T.mail + '</a></span>' +
          '</div>' +
          '<div class="ftr__bottom"><span>© ' + year + ' Lee&amp;Cha System Co., Ltd. All rights reserved.</span><span>lncsystem.com</span></div>' +
        '</div>' +
        '<div class="ftr__big" aria-hidden="true">Lee&amp;Cha</div>' +
      '</footer>' +
      '<button class="to-top" id="toTop" aria-label="' + T.top + '">' + ICON.up + '</button>';

    var slot = document.getElementById('site-footer');
    if (slot) slot.outerHTML = f;
  }

  /* ---------- 메일 링크 ---------- */
  function wireMail() {
    document.querySelectorAll('[data-mail]').forEach(function (a) {
      var subj = a.getAttribute('data-mail');
      var q = subj ? '?subject=' + encodeURIComponent('[Lee&Cha System] ' + subj) : '';
      a.setAttribute('href', 'mailto:' + MAIL + q);
    });
  }

  /* ---------- 스크롤: 헤더·진행 막대·위로 가기 ---------- */
  function wireScroll() {
    var hdr = document.getElementById('hdr');
    var bar = document.getElementById('progress');
    var top = document.getElementById('toTop');
    var ticking = false;
    function update() {
      var y = window.scrollY || window.pageYOffset;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (hdr) hdr.classList.toggle('is-scrolled', y > 24);
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
      if (top) top.classList.toggle('is-show', y > 700);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); });
  }

  /* ---------- 모바일 메뉴 ---------- */
  function wireMenu() {
    var b = document.getElementById('burger');
    if (!b) return;
    function set(open) {
      document.body.classList.toggle('menu-open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    b.addEventListener('click', function () { set(!document.body.classList.contains('menu-open')); });
    document.querySelectorAll('#mnav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1080) set(false); });
  }

  /* ---------- AOS (없으면 data-aos 제거해 내용을 보이게) ---------- */
  function initAOS() {
    if (window.AOS && !REDUCED) {
      window.AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 80 });
      window.addEventListener('load', function () { window.AOS.refresh(); });
    } else {
      document.querySelectorAll('[data-aos]').forEach(function (el) { el.removeAttribute('data-aos'); });
    }
  }

  /* ---------- 화면에 들어오면 .is-in ---------- */
  function initInView() {
    var els = document.querySelectorAll('[data-inview]');
    if (!('IntersectionObserver' in window) || REDUCED) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 카드: 마우스를 따라가는 빛 + 살짝 기울기 ---------- */
  function initCards() {
    if (REDUCED || window.matchMedia('(hover: none)').matches) return;
    document.querySelectorAll('.card').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        c.style.setProperty('--mx', x + 'px');
        c.style.setProperty('--my', y + 'px');
        if (c.hasAttribute('data-tilt')) {
          var rx = ((y / r.height) - .5) * -6, ry = ((x / r.width) - .5) * 6;
          c.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-4px)';
        }
      });
      c.addEventListener('mouseleave', function () { c.style.transform = ''; });
    });
  }

  /* ---------- 비전 문장: 스크롤에 따라 단어가 켜진다 ---------- */
  function initVision() {
    var v = document.querySelector('[data-vision]');
    if (!v) return;
    var words = v.querySelectorAll('.w');
    if (REDUCED) { words.forEach(function (w) { w.classList.add('is-lit'); }); return; }
    function upd() {
      var r = v.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      p = Math.max(0, Math.min(1, p));
      var n = Math.round(p * words.length);
      words.forEach(function (w, i) { w.classList.toggle('is-lit', i < n); });
    }
    window.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true });
    upd();
  }

  /* ---------- Swiper ---------- */
  function initSwipers() {
    if (!window.Swiper) {
      // CDN 실패: 히어로는 첫 슬라이드만 보이게
      document.querySelectorAll('.hero .swiper-slide').forEach(function (s, i) {
        if (i === 0) s.classList.add('swiper-slide-active'); else s.style.display = 'none';
      });
      return;
    }

    // 홈 히어로
    var heroEl = document.querySelector('[data-swiper="hero"]');
    if (heroEl) {
      var hero = heroEl.closest('.hero');
      var tabs = hero.querySelectorAll('.hero-tab');
      var DELAY = 6500;
      hero.style.setProperty('--autoplay', DELAY + 'ms');
      var sw = new window.Swiper(heroEl, {
        effect: 'fade', fadeEffect: { crossFade: true },
        speed: 1100, loop: true,
        autoplay: REDUCED ? false : { delay: DELAY, disableOnInteraction: false, pauseOnMouseEnter: false },
        keyboard: { enabled: true },
        on: {
          slideChange: function (s) { setTab(s.realIndex); }
        }
      });
      function setTab(i) {
        tabs.forEach(function (t, k) {
          t.classList.remove('is-active');
          if (k === i) { void t.offsetWidth; t.classList.add('is-active'); }
        });
      }
      setTab(0);
      tabs.forEach(function (t, k) { t.addEventListener('click', function () { sw.slideToLoop(k); }); });
      // 화면 밖이면 자동 재생 멈춤
      if ('IntersectionObserver' in window && sw.autoplay) {
        new IntersectionObserver(function (en) {
          if (en[0].isIntersecting) { sw.autoplay.resume(); hero.classList.remove('is-paused'); }
          else { sw.autoplay.pause(); hero.classList.add('is-paused'); }
        }).observe(hero);
      }
    }

    // 단계 슬라이더 (기술)
    document.querySelectorAll('[data-swiper="steps"]').forEach(function (el) {
      var wrap = el.parentElement;
      new window.Swiper(el, {
        slidesPerView: 'auto', centeredSlides: false, spaceBetween: 24, speed: 700, grabCursor: true,
        keyboard: { enabled: true },
        navigation: { prevEl: wrap.querySelector('.prev'), nextEl: wrap.querySelector('.next') },
        pagination: { el: wrap.querySelector('.swiper-pagination'), type: 'progressbar' }
      });
    });

    // 장면 슬라이더 (솔루션)
    document.querySelectorAll('[data-swiper="scenes"]').forEach(function (el) {
      var wrap = el.parentElement;
      new window.Swiper(el, {
        slidesPerView: 1.08, spaceBetween: 18, speed: 700, grabCursor: true, watchSlidesProgress: true,
        autoplay: REDUCED ? false : { delay: 4200, disableOnInteraction: true, pauseOnMouseEnter: true },
        navigation: { prevEl: wrap.querySelector('.prev'), nextEl: wrap.querySelector('.next') },
        pagination: { el: wrap.querySelector('.swiper-pagination'), type: 'progressbar' },
        breakpoints: { 680: { slidesPerView: 2, spaceBetween: 22 }, 1080: { slidesPerView: 3, spaceBetween: 24 } }
      });
    });
  }

  /* ---------- 히어로 배경: 연결되는 점들 (캔버스) ---------- */
  function initNetwork() {
    var cv = document.querySelector('[data-network]');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W, H, pts = [], mouse = { x: -9999, y: -9999 }, running = true, raf;
    var COLORS = ['61,90,254', '124,77,255', '34,211,238'];

    function size() {
      var r = cv.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(110, (W * H) / 14000));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
          r: Math.random() * 1.8 + .6, c: COLORS[i % 3]
        });
      }
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      var LINK = 140;
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        var dxm = p.x - mouse.x, dym = p.y - mouse.y, dm = Math.sqrt(dxm * dxm + dym * dym);
        if (dm < 160) { p.x += dxm / dm * .8; p.y += dym / dm * .8; }
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            var a = 1 - Math.sqrt(d) / LINK;
            ctx.strokeStyle = 'rgba(' + p.c + ',' + (a * .45) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(' + p.c + ',.95)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (running) raf = requestAnimationFrame(frame);
    }
    size();
    if (REDUCED) { running = false; frame(); return; }
    frame();
    window.addEventListener('resize', function () { size(); });
    var host = cv.parentElement;
    host.addEventListener('mousemove', function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    host.addEventListener('mouseleave', function () { mouse.x = mouse.y = -9999; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var vis = en[0].isIntersecting;
        if (vis && !running) { running = true; frame(); }
        else if (!vis) { running = false; cancelAnimationFrame(raf); }
      }).observe(cv);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!running) { running = true; frame(); }
    });
  }

  /* ---------- 실행 ---------- */
  buildHeader();
  buildFooter();
  wireMail();
  wireScroll();
  wireMenu();
  initAOS();
  initInView();
  initCards();
  initVision();
  initSwipers();
  initNetwork();
})();
