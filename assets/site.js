/* ============================================================
   Quỳnh Ken · site.js — dùng chung cho index.html và du-an.html
   ============================================================ */
(function () {
  var root = document.documentElement;
  var I18N = window.I18N;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  // ?static: chỉ để chụp kiểm thử — bỏ animation, hiện trạng thái cuối
  var STATIC = /[?&]static\b/.test(location.search);
  // ?freeze=2.76: chỉ để chụp kiểm thử — đóng băng animation tên tại giây đó
  var FZ = /[?&]freeze=([\d.]+)/.exec(location.search);
  if (FZ) { var fz = document.createElement('style'); fz.textContent = '.hero-name, .hero-name *, .hero-name *::before, .hero-name *::after { animation-play-state:paused !important; animation-delay:-' + FZ[1] + 's !important; }'; document.head.appendChild(fz); }

  I18N.init();

  /* ---------- Foundation 9tek light/dark theme ---------- */
  var themeBtn = $('.theme-toggle');
  function themeLabel() {
    var dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', I18N.t(dark ? 'ui.toLight' : 'ui.toDark'));
  }
  themeBtn.addEventListener('click', function () {
    var currentTheme = root.getAttribute('data-theme');
    var dark = currentTheme !== 'dark';
    var nextTheme = dark ? 'dark' : 'light';
    if (window.QKTheme) QKTheme.set(nextTheme); else root.setAttribute('data-theme', nextTheme);
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeLabel();
    if (window.gsap && !reduce.matches) {
      gsap.fromTo(themeBtn.querySelectorAll('svg'), { rotation: -90, scale: 0.6 },
        { rotation: 0, scale: 1, duration: 0.2, ease: 'power2.out', overwrite: true });
    }
  });

  /* ---------- Ngôn ngữ VN / EN ---------- */
  $$('.lang [data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      I18N.switchLanguage(b.getAttribute('data-lang'));
    });
  });

  /* ---------- Menu mobile ---------- */
  var nav = $('#nav'), menuBtn = $('.menu-btn'), menu = $('#mobile-menu');
  function menuLabel() { menuBtn.setAttribute('aria-label', I18N.t(nav.classList.contains('is-open') ? 'ui.menuClose' : 'ui.menu')); }
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuLabel();
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !e.target.closest('#mobile-menu') && !e.target.closest('.menu-btn')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });
  matchMedia('(min-width: 981px)').addEventListener('change', function () { setMenu(false); });

  document.addEventListener('langchange', function () {
    themeLabel(); menuLabel();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  themeLabel(); menuLabel();

  /* ---------- Bộ lọc danh mục (trang Dự án) ---------- */
  var segBtns = $$('.seg [data-filter]');
  segBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      segBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var shown = [];
      $$('.area').forEach(function (a) {
        var on = f === 'all' || a.getAttribute('data-area') === f;
        a.hidden = !on;
        if (on) shown.push(a);
      });
      if (window.gsap) {
        if (reduce.matches) gsap.set(shown, { autoAlpha: 1, y: 0 });
        else gsap.fromTo(shown, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.05, ease: 'power2.out', overwrite: true });
        gsap.set($$('.prods li'), { autoAlpha: 1, x: 0 });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }
    });
  });

  /* ---------- Nền hero: đường đua, 5 mốc CP và vệt sáng ---------- */
  (function () {
    var svg = $('.hero-track'), path = $('#hero-trail');
    if (!svg || !path || !path.getTotalLength) return;
    var NS = 'http://www.w3.org/2000/svg';
    var L = path.getTotalLength();
    var cps = [
      { f: 0.20, code: 'CP1', year: '2015', name: 'VCCorp' },
      { f: 0.31, code: 'CP2', year: '2019', name: 'Funtap' },
      { f: 0.41, code: 'CP3', year: '2021', key: 'race.remote', name: 'Từ xa' },
      { f: 0.49, code: 'CP4', year: '2022', name: 'KiotViet' },
      { f: 0.60, code: 'CP5', year: '2025', name: 'NetSpace' },
      { f: 0.70, code: 'CP6', year: '???', next: true, name: 'Hành trình tiếp theo ???' }
    ];
    var box = svg.viewBox.baseVal, cx = box.width / 2, cy = box.height / 2;
    var g = $('#hero-cps');
    cps.forEach(function (c) {
      var pt = path.getPointAtLength(c.f * L);
      var dx = pt.x - cx, dy = pt.y - cy, d = Math.hypot(dx, dy) || 1;
      var lx = pt.x + dx / d * 30, ly = pt.y + dy / d * 30;          // nhãn đặt phía ngoài đường đua
      var anchor = Math.abs(dx) < 60 ? 'middle' : (dx > 0 ? 'start' : 'end');
      var m = document.createElementNS(NS, 'g'); m.setAttribute('class', 'cp-mark' + (c.next ? ' is-next' : ''));
      m.innerHTML = (c.next ? '<circle class="ring" r="9" cx="' + pt.x + '" cy="' + pt.y + '"/>' : '') + '<circle r="7" cx="' + pt.x + '" cy="' + pt.y + '"/>' +
        '<text x="' + lx + '" y="' + (ly - 4) + '" text-anchor="' + anchor + '">' + c.code + ' · ' + c.year + '</text>' +
        '<text class="n" x="' + lx + '" y="' + (ly + 18) + '" text-anchor="' + anchor + '">' + c.name + '</text>';
      g.appendChild(m); c.el = m; c.nameEl = m.querySelector('.n');
    });
    function names() { cps.forEach(function (c) {
      if (c.key) c.nameEl.textContent = I18N.lang === 'en' ? 'Remote' : 'Từ xa';
      if (c.next) c.nameEl.textContent = I18N.lang === 'en' ? 'Next journey ???' : 'Hành trình tiếp theo ???';
    }); }
    names(); document.addEventListener('langchange', names);

    // Seven independent runners share the brand gradient and travel on real lanes.
    var defs = document.createElementNS(NS, 'defs');
    defs.innerHTML = '<linearGradient id="hero-race-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="433" x2="760" y2="567"><stop offset="0%" stop-color="#DEFEFF"/><stop offset="48%" stop-color="#2EE4FF"/><stop offset="100%" stop-color="#A2FF00"/></linearGradient>';
    svg.insertBefore(defs, svg.firstChild);
    var runnersGroup = document.createElementNS(NS, 'g');
    runnersGroup.setAttribute('class', 'race-runners');
    svg.insertBefore(runnersGroup, g);
    [337, 259].forEach(function (radius) {
      var lane = document.createElementNS(NS, 'path');
      lane.setAttribute('class', 'lane');
      lane.setAttribute('d', 'M' + (380 - radius) + ' 380 A' + radius + ' ' + radius + ' 0 0 1 ' + (380 + radius) + ' 380 V620 A' + radius + ' ' + radius + ' 0 0 1 ' + (380 - radius) + ' 620 Z');
      svg.querySelector('.lanes').appendChild(lane);
    });
    var durations = [14, 11.7, 15.4, 12.8, 10.5, 13.6, 16.2];
    var runners = $$('.lane', svg).map(function (lane, i) {
      var trail = document.createElementNS(NS, 'path');
      trail.setAttribute('class', 'race-runner-trail');
      trail.setAttribute('d', lane.getAttribute('d'));
      trail.setAttribute('stroke', 'url(#hero-race-gradient)');
      var length = lane.getTotalLength(), segment = length * (0.075 + i % 3 * 0.015);
      trail.style.strokeDasharray = segment + ' ' + (length - segment);
      var dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('class', 'race-runner-dot'); dot.setAttribute('r', '3');
      runnersGroup.appendChild(trail); runnersGroup.appendChild(dot);
      return { lane: lane, trail: trail, dot: dot, length: length, segment: segment, phase: 0.14 + i * 0.17, duration: durations[i] };
    });
    var live = $('#race-live'), last = -1;
    function render(elapsed) {
      runners.forEach(function (runner) {
        var progress = (runner.phase + elapsed / runner.duration) % 1;
        var distance = progress * runner.length;
        runner.trail.style.strokeDashoffset = -(distance - runner.segment);
        var point = runner.lane.getPointAtLength(distance);
        runner.dot.setAttribute('cx', point.x); runner.dot.setAttribute('cy', point.y);
      });
      var progress = (0.64 + elapsed / durations[0]) % 1, hit = -1;
      cps.forEach(function (c, i) { var on = progress >= c.f; c.el.classList.toggle('is-hit', on); if (on) hit = i; });
      if (hit !== last) {
        last = hit;
        var c = cps[hit < 0 ? 4 : hit];
        live.textContent = c.code + ' · ' + c.nameEl.textContent;
      }
    }
    svg.classList.add('ready'); render(0);
    var frame = 0, elapsed = 0, previous = 0, painted = 0, visible = true;
    function tick(now) {
      elapsed += Math.min((now - previous) / 1000, 0.1); previous = now;
      if (now - painted >= 32) { render(elapsed); painted = now; }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      if (!STATIC && !reduce.matches && visible && !document.hidden) {
        previous = performance.now(); frame = requestAnimationFrame(tick);
      }
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; sync(); }).observe($('.hero'));
    }
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    sync();
  })();

  /* ---------- Initial role label; lifecycle-aware typing is handled by hero-type.js ---------- */
  (function () {
    var el = $('#role-type'); if (!el) return;
    el.textContent = (el.getAttribute('data-roles') || 'Product Manager|Product Owner').split('|')[0];
  })();

  /* ---------- Case study (trang Dự án): bộ lọc + trình xem kiểu Behance ---------- */
  var workLinks = $$('a.work-link');   // thẻ NetSpace (div) không mở trình xem
  var viewer = $('#viewer');
  if ($$('.work').length) {
    var wState = { domain: 'all', plat: 'all' };
    var wEmpty = $('.works-empty');
    function applyWorks() {
      var shown = [];
      $$('.works-list .work, .pcard[data-domain]').forEach(function (w) {
        var on = (wState.domain === 'all' || w.getAttribute('data-domain') === wState.domain) &&
                 (wState.plat === 'all' || (w.getAttribute('data-plat') || '').split(' ').indexOf(wState.plat) !== -1);
        w.hidden = !on; if (on) shown.push(w);
      });
      var featuredTitle = $('#works-title');
      if (featuredTitle) featuredTitle.parentElement.hidden = !$('.pcard[data-domain]:not([hidden])');
      if (wEmpty) wEmpty.hidden = shown.length > 0;
      if (window.gsap) {
        if (reduce.matches) gsap.set(shown, { autoAlpha: 1, y: 0 });
        else gsap.fromTo(shown, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out', overwrite: true });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }
    }
    var wList = $('.works-list');
    var wItems = wList ? [].slice.call(wList.children) : [];
    wItems.forEach(function (li, i) { li.setAttribute('data-idx', i); });
    function titleOf(li) { var t = li.querySelector('.work-title'); return t ? t.textContent.trim() : ''; }
    function sortWorks(mode) {
      var arr = wItems.slice();
      if (mode === 'az' || mode === 'za') arr.sort(function (a, b) { var r = titleOf(a).localeCompare(titleOf(b), 'vi', { sensitivity: 'base' }); return mode === 'az' ? r : -r; });
      else if (mode === 'result') arr.sort(function (a, b) { return (b.querySelector('.work-stat') ? 1 : 0) - (a.querySelector('.work-stat') ? 1 : 0) || a.getAttribute('data-idx') - b.getAttribute('data-idx'); });
      else arr.sort(function (a, b) { return a.getAttribute('data-idx') - b.getAttribute('data-idx'); });
      // sản phẩm chưa có ảnh luôn nằm cuối
      arr.sort(function (a, b) { return (a.classList.contains('is-locked') ? 1 : 0) - (b.classList.contains('is-locked') ? 1 : 0); });
      arr.forEach(function (li) { wList.appendChild(li); });
      workLinks = $$('a.work-link');
    }
    var fD = $('#f-domain'), fP = $('#f-plat'), fS = $('#f-sort');
    if (fD) fD.addEventListener('change', function () { wState.domain = fD.value; applyWorks(); });
    if (fP) fP.addEventListener('change', function () { wState.plat = fP.value; applyWorks(); });
    if (fS) fS.addEventListener('change', function () { sortWorks(fS.value); applyWorks(); });

    if (viewer && typeof viewer.showModal === 'function') {
      var CDN = 'https://mir-s3-cdn-cf.behance.net/project_modules/';
      function resolveWorkImage(file) {
        return /^(https?:|\/?assets\/)/.test(file) ? file : CDN + file;
      }
      var vIdx = 0, lastFocus = null, vMode = 'works', fIdx = 0;
      var pcards = $$('.pcard');
      var vEl = { code: $('#vw-code'), title: $('#vw-title'), sub: $('#vw-sub'), col: $('#vw-col'), scroll: $('#vw-scroll'), count: $('#vw-count') };
      var projectPage = viewer.hasAttribute('data-project-page');
      var projectRoutes = new Map();
      if (projectPage) $$('[data-project-slug]').forEach(function (card) {
        projectRoutes.set(card.dataset.projectSlug, card);
      });
      function routeSlug() {
        var match = /^\/du-an\/([a-z0-9-]+)$/.exec(I18N.pagePath(location.pathname));
        return match && match[1];
      }
      function setProjectRoute(card) {
        if (!projectPage || !card || routeSlug() === card.dataset.projectSlug) return;
        var path = I18N.pageUrl('/du-an/' + card.dataset.projectSlug + location.search);
        if (viewer.open) history.replaceState(history.state, '', path);
        else history.pushState({ qkProject: true }, '', path);
        I18N.syncPageLinks();
      }
      function visibleWorks() { return workLinks.filter(function (a) { return !a.closest('.work').hidden; }); }
      function fill(a) {
        var list = visibleWorks();
        vEl.code.textContent = a.getAttribute('data-code');
        vEl.title.textContent = a.querySelector('.work-title').textContent;
        vEl.sub.innerHTML = a.querySelector('.work-sub').innerHTML;
        setCount(seqPos({ w: a }));
      }
      /* Thứ tự xem liền mạch: các product (pcard) trước, rồi tới các case study đang hiển thị */
      function seq() {
        return pcards.filter(function (c) { return !c.hidden && c.querySelector('.pc-link'); }).map(function (c) { return { p: c }; })
          .concat(visibleWorks().map(function (a) { return { w: a }; }));
      }
      function seqPos(x) {
        var list = seq();
        for (var k = 0; k < list.length; k++) if ((x.p && list[k].p === x.p) || (x.w && list[k].w === x.w)) return k;
        return 0;
      }
      function setCount(k) { vEl.count.textContent = (k + 1) + ' / ' + seq().length; }
      /* Liên kết công khai ở đầu trang xem trước */
      var vDemo = $('#vw-demo'), vDemoLabel = $('#vw-demo-label'), vDemoUrl = $('#vw-demo-url');
      function setDemo(url, type) {
        if (!vDemo) return;
        var ok = url && /^https?:/.test(url);
        vDemo.hidden = !ok;
        if (!ok) return;
        var be = /behance\.net/.test(url), en = I18N.lang === 'en';
        vDemo.href = url;
        vDemoLabel.textContent = be ? (en ? 'View on Behance' : 'Xem trên Behance') :
          type === 'prototype' ? (en ? 'Open prototype' : 'Mở Prototype') : (en ? 'Open website' : 'Mở Website');
        vDemoUrl.textContent = url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
      }
      /* Mô tả + con số của sản phẩm ở đầu trang xem trước */
      var vInfo = $('#vw-info'), vInfoD = $('#vw-info-d'), vStats = $('#vw-stats'), vInfoR = $('#vw-info-r'), vProfile = $('#vw-profile'), vKey = null;
      var vStory = $('#vw-story');
      var vStoryNav = $('#vw-story-nav');
      var vResults = $('#vw-results');
      var vContact = $('#vw-contact');
      var vContactShortcut = $('.vw-contact-shortcut', viewer);
      var resultsDesktop = vResults && window.matchMedia('(min-width:901px)');
      var resultsSlot = null;
      var vTop = $('.vw-back-top', viewer);
      var vEnd = $('.vw-project-end', viewer);
      var vStoryCard = null;
      var storyFrame = 0;
      var storyJump = null;
      var hoveredStoryTab = null;
      function fitResults() {
        if (!viewer.open || !vResults) return;
        var navHeight = vStoryNav.offsetHeight;
        vEl.scroll.style.setProperty('--story-nav-height', navHeight + 'px');
        vResults.classList.toggle('is-sticky', !vResults.hidden &&
          vResults.offsetHeight + navHeight + 8 <= vEl.scroll.clientHeight);
      }
      if (vResults && typeof ResizeObserver === 'function') {
        var resultsObserver = new ResizeObserver(fitResults);
        [vEl.scroll, vStoryNav, vResults].forEach(function (node) { resultsObserver.observe(node); });
      }
      function placeResults() {
        if (!vResults) return;
        var results = resultsSlot && ($('[data-story-section="results"]', vResults) || resultsSlot.nextElementSibling);
        var contact = vContact && !vContact.hidden ? vContact : null;
        if (!results && !contact) return;
        if (resultsDesktop.matches) {
          if (results) vResults.appendChild(results);
          if (contact) vResults.appendChild(contact);
          var heading = results ? $('h3', results) : $('h3 > span:not([hidden])', contact);
          vResults.setAttribute('aria-label', heading.textContent.trim());
          vResults.hidden = false;
        } else {
          if (results) resultsSlot.after(results);
          if (contact) (results || vEl.col).after(contact);
          vResults.hidden = true;
        }
        fitResults();
        scheduleViewerScroll();
      }
      if (resultsDesktop) resultsDesktop.addEventListener('change', placeResults);

      function positionStoryTabs() {
        var index = vStoryNav && $('.nr-landing-index', vStoryNav);
        var active = index && $('button[aria-current="location"]', index);
        if (!active || !active.offsetWidth) return;
        var hover = hoveredStoryTab || active;
        index.style.setProperty('--story-active-x', active.offsetLeft + 'px');
        index.style.setProperty('--story-active-width', active.offsetWidth + 'px');
        index.style.setProperty('--story-hover-x', hover.offsetLeft + 'px');
        index.style.setProperty('--story-hover-width', hover.offsetWidth + 'px');
        index.toggleAttribute('data-sliding-tabs', true);
        index.toggleAttribute('data-story-hover', !!hoveredStoryTab);
      }
      var storyTabsObserver = vStoryNav && typeof ResizeObserver === 'function' &&
        new ResizeObserver(positionStoryTabs);
      if (vStoryNav) {
        vStoryNav.addEventListener('pointerover', function (event) {
          if (event.pointerType !== 'mouse') return;
          var tab = event.target.closest('.nr-landing-index button');
          if (hoveredStoryTab === tab) return;
          hoveredStoryTab = tab;
          positionStoryTabs();
        });
        vStoryNav.addEventListener('pointerleave', function () {
          hoveredStoryTab = null;
          positionStoryTabs();
        });
      }

      function updateStoryTab() {
        var tabs = vStoryNav && $('.nr-story-tabs', vStoryNav);
        if (!tabs || vStory.hidden) return;
        var edge = vStoryNav.getBoundingClientRect().bottom + 10;
        var sections = $$('[data-story-section]', vStory);
        var active = 'overview';
        sections.forEach(function (section) {
          if (section.getBoundingClientRect().top <= edge) active = section.dataset.storySection;
        });
        var scroll = vEl.scroll;
        if (sections.length && scroll.scrollHeight > scroll.clientHeight + 2 &&
            scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop <= 2) {
          active = sections[sections.length - 1].dataset.storySection;
        }
        if (storyJump) {
          if (Math.abs(scroll.scrollTop - storyJump.top) <= 2) active = storyJump.key;
          else storyJump = null;
        }
        var button = $('[data-story-jump="' + active + '"]', tabs);
        var previous = $('button[aria-current="location"]', tabs);
        if (!button || button === previous) return;
        if (previous) previous.removeAttribute('aria-current');
        button.setAttribute('aria-current', 'location');
        positionStoryTabs();
        var item = button.getBoundingClientRect(), rail = tabs.getBoundingClientRect();
        if (item.right > rail.right) tabs.scrollLeft += item.right - rail.right + 8;
        if (item.left < rail.left) tabs.scrollLeft += item.left - rail.left - 8;
      }
      function updateViewerScroll() {
        storyFrame = 0;
        if (!viewer.open) return;
        updateStoryTab();
        if (!vTop) return;
        var scroll = vEl.scroll;
        var maxScroll = scroll.scrollHeight - scroll.clientHeight;
        vTop.hidden = scroll.scrollTop <= Math.min(240, maxScroll / 2);
        if (!vTop.hidden) {
          var lift = Math.max(0, scroll.getBoundingClientRect().bottom - vEnd.getBoundingClientRect().top);
          vTop.style.setProperty('--vw-top-lift', lift + 'px');
        }
      }
      function scheduleViewerScroll() {
        if (!storyFrame) storyFrame = requestAnimationFrame(updateViewerScroll);
      }
      if (vStory) vEl.scroll.addEventListener('scroll', scheduleViewerScroll, { passive: true });
      if (vTop) {
        window.addEventListener('resize', function () {
          fitResults();
          positionStoryTabs();
          scheduleViewerScroll();
        });
        vTop.addEventListener('click', function () {
          vEl.title.focus({ preventScroll: true });
          vEl.scroll.scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' });
        });
      }
      if (vStory) vEl.scroll.addEventListener('click', function (event) {
        var preview = event.target.closest('[data-story-preview]');
        if (preview && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
          event.preventDefault();
          lbOpen(preview);
          return;
        }
        var button = event.target.closest('[data-story-jump]');
        if (!button) return;
        var key = button.dataset.storyJump;
        var sideResult = key === 'results' && vResults && !vResults.hidden && $('[data-story-section="results"]', vResults);
        var section = sideResult || vStory.querySelector('[data-story-section="' + key + '"]');
        if (!section) return;
        section.focus({ preventScroll: true });
        if (!sideResult || !vResults.classList.contains('is-sticky')) {
          var offset = section.getBoundingClientRect().top - vEl.scroll.getBoundingClientRect().top;
          vEl.scroll.scrollTo({ top: vEl.scroll.scrollTop + offset - vStoryNav.offsetHeight, behavior: 'instant' });
        }
        storyJump = { key: key, top: vEl.scroll.scrollTop };
        updateStoryTab();
      });

      function setStory(key, detail, card) {
        if (!vStory) return false;
        storyJump = null;
        hoveredStoryTab = null;
        if (storyTabsObserver) storyTabsObserver.disconnect();
        var template = detail && document.getElementById(key + '-story');
        var content = template ? editorialStory(template, key, detail) :
          projectPage && card && window.QKProjectStory && window.QKProjectStory.build(card, detail, resolveWorkImage);
        vStory.hidden = !content;
        if (vContactShortcut) vContactShortcut.hidden = !content;
        if (vContact) {
          vEl.col.after(vContact);
          vContact.hidden = !content;
          var contactTitles = $$('h3 > span', vContact);
          contactTitles[0].hidden = key === 'pc-race';
          contactTitles[1].hidden = key !== 'pc-race';
        }
        vStory.replaceChildren();
        if (vResults) {
          vResults.hidden = true;
          vResults.replaceChildren();
          resultsSlot = null;
        }
        if (vStoryNav) {
          vStoryNav.hidden = !content;
          vStoryNav.replaceChildren();
        }
        if (!content) return false;
        if (detail && window.QKProjectStory) window.QKProjectStory.addAudience(content, detail.a);
        if (vStoryNav) {
          vStoryNav.appendChild($('.nr-story-tabs', content));
          positionStoryTabs();
          if (storyTabsObserver) $$('[data-story-jump]', vStoryNav).forEach(function (button) {
            storyTabsObserver.observe(button);
          });
        }
        vStory.appendChild(content);
        var results = vResults && $('[data-story-section="results"]', vStory);
        if (results && $('.nr-result-visual', results)) {
          resultsSlot = document.createComment('Results return here on narrow screens');
          results.before(resultsSlot);
        }
        placeResults();
        return true;
      }
      function editorialStory(template, key, detail) {
        var content = template.content.cloneNode(true);
        var copy = Object.assign({ intro: detail.d, audience: detail.a, problem: detail.problem }, detail.story);
        if (key === 'pc-race') {
          copy.pilotNumber = detail.s[0][0]; copy.pilotLabel = detail.s[0][1];
          copy.photoNumber = detail.s[1][0]; copy.photoLabel = detail.s[1][1];
          ['before', 'during', 'after', 'passport'].forEach(function (phase, index) {
            var text = detail.f[index];
            copy[phase] = text.slice(text.indexOf(': ') + 2);
          });
        }
        content.querySelectorAll('[data-story-copy]').forEach(function (element) {
          element.textContent = copy[element.dataset.storyCopy];
        });
        if (detail.fi) detail.fi.forEach(function (imageIndex, index) {
          var body = document.createElement('div'), text = document.createElement('p');
          body.hidden = true;
          body.dataset.previewNote = 'image-' + (imageIndex + 1);
          text.textContent = detail.f[index];
          body.appendChild(text);
          $('.nr-landing', content).appendChild(body);
        });
        I18N.translate(content);
        if (window.QKProjectStory) {
          content.querySelectorAll('.nr-landing-hero p:not(.nr-landing-role), [data-preview-note] p').forEach(function (paragraph) {
            paragraph.replaceWith(window.QKProjectStory.checklist(paragraph.textContent));
          });
        }
        return content;
      }
      function scrollToImage(n) {
        var imgs = [].slice.call(vEl.col.querySelectorAll('img')), target = imgs[n];
        if (!target) return;
        // Ảnh phía trên đích phải tải xong (loading="lazy" chưa có chiều cao) thì vị trí cuộn mới chính xác.
        var pending = imgs.slice(0, n + 1).filter(function (im) { return !im.complete; });
        pending.forEach(function (im) { im.loading = 'eager'; });
        var ready = pending.length ? Promise.race([
          Promise.all(pending.map(function (im) { return new Promise(function (ok) { im.addEventListener('load', ok, { once: true }); im.addEventListener('error', ok, { once: true }); }); })),
          new Promise(function (ok) { setTimeout(ok, 3500); })
        ]) : Promise.resolve();
        ready.then(function () {
          if (!target.isConnected || !viewer.open) return;
          var box = vEl.scroll.getBoundingClientRect();
          var top = target.getBoundingClientRect().top - box.top + vEl.scroll.scrollTop - 24;
          var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          vEl.scroll.scrollTo({ top: Math.max(0, top), behavior: calm ? 'auto' : 'smooth' });
          target.classList.remove('vw-pulse'); void target.offsetWidth; target.classList.add('vw-pulse');
          setTimeout(function () { target.classList.remove('vw-pulse'); }, 1600);
        });
      }
      function linkFeatureRow(row, imageIndex, en) {
        row.classList.add('is-linked');
        row.tabIndex = 0; row.setAttribute('role', 'button');
        row.title = en ? 'Show the matching image (' + (imageIndex + 1) + ')' : 'Xem ảnh tương ứng (' + (imageIndex + 1) + ')';
        function go() { scrollToImage(imageIndex); if (window.nsTrack) nsTrack('Feature Image Opened', { code: vKey, feature: row.querySelector('th').textContent, image: imageIndex + 1 }); }
        row.addEventListener('click', go);
        row.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      }
      function setInfo(key, card) {
        vKey = key;
        vStoryCard = card;
        if (!vInfo) return;
        var all = window.PRODUCT_DETAILS || {}, it = all[key] && all[key][I18N.lang === 'en' ? 'en' : 'vi'];
        var hasStory = setStory(key, it, card);
        vInfo.hidden = !it || hasStory;
        if (vInfo.hidden) return;
        vInfoD.textContent = it.d;
        if (vProfile) {
          vProfile.replaceChildren();
          var en = I18N.lang === 'en';
          function paragraph(label, text) {
            if (!text) return;
            var p = document.createElement('p'), b = document.createElement('b');
            b.textContent = label + ': ';
            p.appendChild(b); p.appendChild(document.createTextNode(text));
            vProfile.appendChild(p);
          }
          paragraph(en ? 'Product audience' : 'Đối tượng sản phẩm', it.a);
          paragraph(en ? 'Problem' : 'Bài toán', it.problem);
          function detailTable(label, className) {
            var table = document.createElement('table'), caption = document.createElement('caption'), body = document.createElement('tbody');
            table.className = 'vw-detail-table ' + className;
            caption.textContent = label;
            table.appendChild(caption); table.appendChild(body); vProfile.appendChild(table);
            return body;
          }
          function detailRow(body, label, text) {
            var row = document.createElement('tr'), name = document.createElement('th'), content = document.createElement('td');
            name.scope = 'row'; name.textContent = label; content.textContent = text;
            row.appendChild(name); row.appendChild(content); body.appendChild(row);
            return content;
          }
          if (it.f && it.f.length) {
            var featuresBody = detailTable(en ? 'Key features' : 'Tính năng nổi bật', 'vw-features');
            it.f.forEach(function (text, index) {
              var separator = text.indexOf(': ');
              var featureCell = detailRow(featuresBody, separator > -1 ? text.slice(0, separator) : String(index + 1), separator > -1 ? text.slice(separator + 2) : text);
              var imageIndex = it.fi && typeof it.fi[index] === 'number' ? it.fi[index] : -1;
              if (imageIndex > -1) linkFeatureRow(featureCell.parentNode, imageIndex, en);
            });
          }
          if (it.cases && it.cases.length) {
            var casesBody = detailTable('Case study', 'vw-cases');
            it.cases.forEach(function (item) {
              var content = detailRow(casesBody, item.name, item.text);
              if (item.url && /^https:\/\//.test(item.url)) {
                var link = document.createElement('a');
                link.href = item.url; link.target = '_blank'; link.rel = 'noopener';
                link.textContent = (en ? 'Visit ' : 'Khám phá ') + item.name + ' ↗';
                content.appendChild(link);
              }
            });
          }
          if (it.source) {
            var source = document.createElement('p'), sourceLink = document.createElement('a');
            source.className = 'profile-source'; sourceLink.href = it.source;
            sourceLink.target = '_blank'; sourceLink.rel = 'noopener';
            sourceLink.textContent = en ? 'NetSpace product profile · 3 Nov 2026' : 'Hồ sơ sản phẩm NetSpace · 03/11/2026';
            source.appendChild(sourceLink);
            source.appendChild(document.createTextNode(en ? ' — figures and outcomes reported in the profile.' : ' — số liệu và kết quả theo công bố trong hồ sơ.'));
            vProfile.appendChild(source);
          }
        }
        vStats.innerHTML = '';
        it.s.forEach(function (x) {
          var li = document.createElement('li'), b = document.createElement('b'), sp = document.createElement('span');
          b.textContent = x[0]; sp.textContent = x[1]; li.appendChild(b); li.appendChild(sp); vStats.appendChild(li);
        });
        vStats.hidden = !it.s.length;
        vInfoR.textContent = it.r || ''; vInfoR.hidden = !it.r;
      }
      document.addEventListener('langchange', function () { if (viewer.open && vKey) setInfo(vKey, vStoryCard); });
      function fillFeat(i) {
        var card = pcards[i];
        var storyUrl = vStory && !vStory.hidden && card.getAttribute('data-demo');
        vEl.code.textContent = storyUrl ? new URL(storyUrl).hostname : card.querySelector('.feat-url').textContent;
        vEl.title.textContent = card.querySelector('.pc-name').textContent;
        vEl.sub.textContent = card.querySelector('.pc-lead').textContent;
        setCount(seqPos({ p: card }));
      }
      function showViewer() {
        if (!viewer.open) {
          lastFocus = document.activeElement;
          viewer.showModal();
          document.body.classList.add('vw-lock');
        }
        if (projectPage) vEl.title.focus({ preventScroll: true });
        vEl.scroll.scrollTo({ top: 0, behavior: 'instant' });
        fitResults();
        scheduleViewerScroll();
      }
      function appendFeatureImage(figure, image, label) {
        var caption = document.createElement('figcaption');
        var number = document.createElement('span');
        number.className = 'code';
        number.textContent = String(vEl.col.childElementCount + 1).padStart(2, '0');
        caption.append(number, ' ' + label);
        figure.append(image, caption);
        vEl.col.appendChild(figure);
      }
      function openFeat(i, fromRoute) {
        vMode = 'feat'; fIdx = i;
        if (!fromRoute) setProjectRoute(pcards[i]);
        if (window.nsTrack) nsTrack('Project Viewed', { code: pcards[i].getAttribute('aria-labelledby'), title: pcards[i].querySelector('.pc-name').textContent, source: 'featured' });
        setInfo(pcards[i].getAttribute('aria-labelledby'), pcards[i]);
        var hasStory = vStory && !vStory.hidden;
        setDemo(pcards[i].dataset.demo, pcards[i].dataset.demoType);
        vEl.col.classList.add('is-feat');
        delete vEl.col.dataset.galleryLayout;
        var card = pcards[i];
        fillFeat(i);
        vEl.col.innerHTML = '';
        var detailCover = card.getAttribute('data-detail-cover');
        if (detailCover && (!vStory || vStory.hidden)) {
          var coverFigure = document.createElement('figure'), coverImage = new Image();
          coverFigure.className = 'vw-fig'; coverImage.src = detailCover;
          coverImage.alt = card.querySelector('.pc-name').textContent;
          appendFeatureImage(coverFigure, coverImage, I18N.lang === 'en' ? 'Product overview' : 'Tổng quan sản phẩm');
        }
        var tabs = [].slice.call(card.querySelectorAll('.feat-item'));
        var notes = { 'ft-race-6': 'passport', 'ft-race-2': 'after', 'ft-race-3': 'after', 'ft-race-4': 'before', 'ft-race-5': 'during', 'ft-race-1': 'roadmap' };
        tabs.forEach(function (t, k) {
          var src = document.getElementById(t.getAttribute('aria-controls'));
          var fig = document.createElement('figure'); fig.className = 'vw-fig';
          var img = new Image(); img.alt = src.alt; img.decoding = 'async';
          img.tabIndex = 0; img.setAttribute('role', 'button');
          if (hasStory) img.dataset.previewNote = notes[t.id] || 'feature-' + k;
          if (hasStory) img.loading = 'lazy';
          if (src.hasAttribute('width') && src.hasAttribute('height')) {
            img.width = src.width;
            img.height = src.height;
          }
          img.src = src.getAttribute('src');
          var title = t.querySelector('.fi-title').textContent;
          appendFeatureImage(fig, img, title);
          var ex = t.getAttribute('data-extra'), exk = (t.getAttribute('data-extra-i18n') || '').split('|');
          var ratios = (t.getAttribute('data-extra-ratios') || '').split('|');
          if (ex) ex.split('|').forEach(function (pair, j) {
            var bits = pair.split('~'), label = (window.I18N && I18N.lang === 'en' && I18N.t && I18N.t(exk[j])) || bits[1];
            var f2 = document.createElement('figure'); f2.className = 'vw-fig';
            var im2 = new Image(); im2.alt = label; im2.decoding = 'async'; im2.loading = 'lazy';
            im2.tabIndex = 0; im2.setAttribute('role', 'button');
            if (hasStory) im2.dataset.previewNote = /\/nr-detect\.(?:jpg|webp)$/.test(bits[0]) ? 'decision' : notes[t.id] || 'feature-' + k;
            if (ratios[j]) {
              var size = ratios[j].split('/');
              im2.width = Number(size[0]);
              im2.height = Number(size[1]);
            }
            im2.src = bits[0];
            appendFeatureImage(f2, im2, title + ' · ' + label);
          });
        });
        showViewer();
        if (window.gsap && !reduce.matches) gsap.fromTo(vEl.col, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out', overwrite: true });
      }
      pcards.forEach(function (card, i) {
        var detail = card.querySelector('.pc-link');
        if (detail) detail.addEventListener('click', function (event) {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          openFeat(i);
        });
      });
      function openWork(a, fromRoute) {
        vMode = 'works';
        var card = a.closest('.work');
        if (!fromRoute) setProjectRoute(card);
        if (window.nsTrack) nsTrack('Project Viewed', { code: a.getAttribute('data-code'), title: a.querySelector('.work-title').textContent, source: 'list' });
        setInfo(a.getAttribute('data-code'), card);
        setDemo(a.hasAttribute('data-demo') ? a.getAttribute('data-demo') : a.getAttribute('href'), a.dataset.demoType);
        var hasStory = vStory && !vStory.hidden;
        vEl.col.classList.toggle('is-feat', Boolean(hasStory));
        vEl.col.dataset.galleryLayout = a.dataset.galleryLayout || '';
        vIdx = workLinks.indexOf(a);
        fill(a);
        var title = a.querySelector('.work-title').textContent;
        vEl.col.innerHTML = '';
        if (projectPage && !hasStory && card.classList.contains('is-locked')) {
          var pending = document.createElement('p');
          pending.className = 'vw-project-pending';
          pending.textContent = $('.work-lock span', card).textContent.trim();
          vEl.col.appendChild(pending);
          if (vInfo && vInfo.hidden) {
            var summary = document.createElement('p');
            summary.className = 'vw-project-pending';
            summary.textContent = vEl.sub.textContent;
            vEl.col.appendChild(summary);
          }
        }
        // data-rows="3-5,6-8": gom các ảnh (đánh số từ 1) thành một hàng nhiều cột
        var rows = (a.getAttribute('data-rows') || '').split(',').filter(Boolean).map(function (r) { var b = r.split('-'); return [Number(b[0]), Number(b[1] || b[0])]; });
        var ratios = (a.getAttribute('data-image-ratios') || '').split('|');
        var rowEl = null, rowEnd = 0;
        (a.getAttribute('data-images') || '').split(',').filter(Boolean).forEach(function (f, i) {
          var n = i + 1;
          var img = new Image();
          img.tabIndex = 0; img.setAttribute('role', 'button');
          img.alt = title + ' — ' + (I18N.lang === 'en' ? 'Image ' : 'Ảnh ') + n;
          img.decoding = 'async';
          if (hasStory || i > 1) img.loading = 'lazy';
          if (hasStory) {
            var figure = document.createElement('figure'), caption = document.createElement('figcaption');
            figure.className = 'vw-fig';
            img.dataset.previewNote = 'image-' + n;
            img.addEventListener('error', function () {
              var fallback = document.createElement('a');
              fallback.className = 'project-story-media-fallback';
              fallback.href = img.src; fallback.target = '_blank'; fallback.rel = 'noopener';
              fallback.textContent = I18N.lang === 'en' ? 'Open original image ↗' : 'Mở ảnh gốc ↗';
              img.replaceWith(fallback);
            }, { once: true });
            if (ratios[i]) {
              var size = ratios[i].split('/');
              img.width = Number(size[0]); img.height = Number(size[1]);
            }
            caption.textContent = img.alt;
            img.src = resolveWorkImage(f);
            figure.appendChild(img); figure.appendChild(caption);
            vEl.col.appendChild(figure);
            return;
          }
          if (!rowEl) {
            var r = rows.filter(function (x) { return x[0] === n; })[0];
            if (r && r[1] > r[0]) { rowEl = document.createElement('div'); rowEl.className = 'vw-row'; rowEl.style.setProperty('--cols', r[1] - r[0] + 1); rowEnd = r[1]; vEl.col.appendChild(rowEl); }
          }
          img.src = resolveWorkImage(f);
          (rowEl || vEl.col).appendChild(img);
          if (rowEl && n >= rowEnd) rowEl = null;
        });
        showViewer();
        if (window.gsap && !reduce.matches) gsap.fromTo(vEl.col, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out', overwrite: true });
      }
      function step(d) {
        var list = seq();
        if (!list.length) return;
        var cur = seqPos(vMode === 'feat' ? { p: pcards[fIdx] } : { w: workLinks[vIdx] });
        var nx = list[(cur + d + list.length) % list.length];
        if (nx.p) openFeat(pcards.indexOf(nx.p)); else openWork(nx.w);
      }
      /* Bấm ảnh trong trang xem trước để xem toàn màn hình; ← → chuyển ảnh, Esc đóng */
      var lb = document.createElement('div'), lbImg = new Image(), lbCap = document.createElement('h3'), lbList = [], lbIdx = 0, lbTrigger;
      lb.className = 'vw-lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = '<button class="btn btn-icon vw-lb-close" type="button" aria-label="Đóng"><svg class="ico" aria-hidden="true"><use href="#i-x"/></svg></button>' +
        '<button class="btn btn-icon vw-lb-nav" type="button" data-lb="-1" aria-label="Ảnh trước"><svg class="ico" aria-hidden="true"><use href="#i-chev-l"/></svg></button>' +
        '<div class="vw-lb-main"><div class="vw-lb-stage"></div><aside class="vw-lb-info" tabindex="0" aria-labelledby="vw-preview-title"><div class="vw-lb-notes"></div></aside></div>' +
        '<button class="btn btn-icon vw-lb-nav" type="button" data-lb="1" aria-label="Ảnh sau"><svg class="ico" aria-hidden="true"><use href="#i-chev-r"/></svg></button>';
      lbCap.className = 'vw-lb-cap';
      lbCap.id = 'vw-preview-title';
      lb.setAttribute('aria-labelledby', lbCap.id);
      lb.querySelector('.vw-lb-stage').appendChild(lbImg);
      var lbNotes = $('.vw-lb-notes', lb);
      lbNotes.before(lbCap);
      viewer.appendChild(lb);
      function lbShow(k) {
        lbIdx = (k + lbList.length) % lbList.length;
        var item = lbList[lbIdx], im = item.matches('img') ? item : $('img', item);
        var figure = item.closest('figure'), caption = figure && $('figcaption', figure);
        lbImg.src = item.href || (im.currentSrc || im.src);
        lbImg.alt = im ? im.alt : item.textContent.trim();
        lbCap.textContent = caption ? caption.textContent.trim() : lbImg.alt;
        var key = item.dataset.storyPreview || item.dataset.previewNote;
        var note = key && vStory && !vStory.hidden && vStory.querySelector('[data-preview-note="' + key + '"]');
        lbNotes.replaceChildren();
        if (note) {
          var content = note.cloneNode(true);
          lbNotes.append.apply(lbNotes, Array.from(content.childNodes));
        } else {
          var description = vInfo && !vInfo.hidden ? vInfoD.textContent : vEl.sub.textContent;
          if (projectPage && window.QKProjectStory) {
            lbNotes.appendChild(window.QKProjectStory.checklist(description));
          } else {
            var paragraph = document.createElement('p');
            paragraph.textContent = description;
            lbNotes.appendChild(paragraph);
          }
        }
        $('.vw-lb-info', lb).scrollTop = 0;
      }
      function lbOpen(trigger) {
        lbTrigger = trigger;
        lbList = trigger.matches('[data-story-preview]') ? $$('[data-story-preview]', vStory) : $$('img', vEl.col);
        lb.hidden = false; viewer.classList.add('lb-open');
        Array.from(viewer.children).forEach(function (part) { if (part !== lb) part.inert = true; });
        lbShow(lbList.indexOf(trigger));
        lb.querySelector('.vw-lb-close').focus();
      }
      function lbClose() {
        if (lb.hidden) return;
        lb.hidden = true;
        viewer.classList.remove('lb-open');
        Array.from(viewer.children).forEach(function (part) { if (part !== lb) part.inert = false; });
        if (viewer.open && lbTrigger && lbTrigger.isConnected) lbTrigger.focus({ preventScroll: true });
      }
      vEl.col.addEventListener('click', function (e) { var im = e.target.closest('img'); if (im) lbOpen(im); });
      vEl.col.addEventListener('keydown', function (e) {
        if (e.target.matches('img') && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault(); lbOpen(e.target);
        }
      });
      lb.addEventListener('click', function (e) {
        var nav = e.target.closest('[data-lb]');
        if (nav) lbShow(lbIdx + Number(nav.getAttribute('data-lb')));
        else if (e.target.closest('.vw-lb-close') || e.target === lb || e.target.matches('.vw-lb-stage')) lbClose();
      });
      viewer.addEventListener('cancel', function (e) { if (!lb.hidden) { e.preventDefault(); lbClose(); } });
      workLinks.forEach(function (a) {
        a.addEventListener('click', function (e) {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;   // giữ mở tab mới như link thường
          e.preventDefault(); openWork(a);
        });
      });
      $$('[data-vw]', viewer).forEach(function (b) { b.addEventListener('click', function () { step(Number(b.getAttribute('data-vw'))); }); });
      $('.vw-close', viewer).addEventListener('click', function () { viewer.close(); });
      viewer.addEventListener('close', function () {
        lbClose(); document.body.classList.remove('vw-lock');
        if (projectPage && routeSlug()) {
          if (history.state && history.state.qkProject) history.back();
          else {
            history.replaceState(null, '', I18N.pageUrl('/du-an' + location.search));
            I18N.syncPageLinks();
          }
        }
        if (lastFocus) lastFocus.focus({ preventScroll: true });
      });
      viewer.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !lb.hidden) {
          e.preventDefault();
          lbClose();
          return;
        }
        if (e.target.closest('.nr-story-tabs, .vw-lb-info')) return;
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        if (!lb.hidden) lbShow(lbIdx + d); else step(d);
      });
      document.addEventListener('langchange', function () { if (viewer.open) { if (vMode === 'feat') fillFeat(fIdx); else fill(workLinks[vIdx]); } });
      if (projectPage) {
        var share = $('.vw-share', viewer), shareStatus = $('#vw-share-status');
        share.addEventListener('click', function () {
          var link = location.origin + I18N.pageUrl(location.pathname + location.search);
          function showLink() { window.prompt(I18N.lang === 'en' ? 'Project link' : 'Link dự án', link); }
          if (!navigator.clipboard) { showLink(); return; }
          navigator.clipboard.writeText(link).then(function () {
            shareStatus.textContent = I18N.lang === 'en' ? 'Project link copied' : 'Đã sao chép link dự án';
            share.classList.add('is-copied');
            setTimeout(function () { share.classList.remove('is-copied'); }, 1400);
          }, showLink);
        });
        function openRoute() {
          I18N.syncPageLinks();
          var card = projectRoutes.get(routeSlug());
          if (!card) {
            if (viewer.open) viewer.close();
            return;
          }
          if (card.matches('.pcard')) openFeat(pcards.indexOf(card), true);
          else openWork($('a.work-link', card), true);
        }
        window.addEventListener('popstate', openRoute);
        openRoute();
      }
    }
  }

  /* ============================================================
     Motion — GSAP
     - Chỉ transform + autoAlpha; ease power2/3.out, không bounce/elastic.
     - Mỗi khối chạy một lần khi cuộn tới; prefers-reduced-motion: không chạy gì.
     - Nếu GSAP không tải được, nội dung vẫn hiển thị.
     ============================================================ */
  function loadMotionScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.fetchPriority = 'low';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  function startMotion() {
    if (reduce.matches || STATIC) return;
    Promise.all([
      loadMotionScript('/assets/vendor/gsap-3.12.5.min.js'),
      loadMotionScript('/assets/vendor/scroll-trigger-3.12.5.min.js')
    ]).then(initMotion, function () { /* The page works without motion. */ });
  }
  window.addEventListener('load', startMotion, { once: true });

  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out', duration: 0.6 });
    // Chỉ để chụp kiểm thử headless (?motion-test): bỏ lag smoothing để thời gian ảo chạy đủ
    if (/[?&]motion-test\b/.test(location.search)) gsap.ticker.lagSmoothing(0);

    // Đếm số: "15.000+" / "15,000+" → đếm từ 0, giữ hậu tố. Bỏ qua dạng khoảng "28–30".
    function countUp(el, vars) {
      var text = el.textContent.trim();
      var m = text.match(/^([\d.,]+)(.*)$/);
      if (!m || /^[–-]/.test(m[2])) return null;
      var target = parseInt(m[1].replace(/[.,]/g, ''), 10);
      var suffix = m[2];
      var obj = { v: 0 };
      return gsap.to(obj, Object.assign({
        v: target, duration: 1.2, ease: 'power2.out',
        onUpdate: function () {
          var fmt = new Intl.NumberFormat(I18N.lang === 'en' ? 'en-US' : 'vi-VN');
          el.textContent = fmt.format(Math.round(obj.v)) + suffix;
        },
        onComplete: function () { var f = I18N.final(el); if (f != null) el.innerHTML = f; else el.textContent = text; }
      }, vars));
    }
    function exists(s) { return document.querySelector(s) !== null; }
    function belowViewport(el) { return el && el.getBoundingClientRect().top >= window.innerHeight; }

    var mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', function () {
      if (STATIC) return;

      /* ---- Lộ trình: từng chặng "chạy" lần lượt ---- */
      if (belowViewport($('.course'))) {
        gsap.set('.cp-bar', { scaleX: 0, transformOrigin: 'left center' });
        gsap.set('.cp > :not(.cp-bar)', { autoAlpha: 0, y: 8 });
        ScrollTrigger.create({
          trigger: '.course', start: 'top 92%', once: true,
          onEnter: function () {
            gsap.timeline({ delay: 0.2 })
              .to('.cp-bar', { scaleX: 1, duration: 0.45, stagger: 0.14, ease: 'power2.inOut' })
              .to('.cp > :not(.cp-bar)', { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.03 }, 0.1);
          }
        });
      }

      /* ---- Tiêu đề section ---- */
      gsap.utils.toArray('.sec-head, .pf-intro').filter(belowViewport).forEach(function (head) {
        gsap.from(head.children, { autoAlpha: 0, y: 20, stagger: 0.1, scrollTrigger: { trigger: head, start: 'top 85%', once: true } });
      });

      /* ---- Thẻ: hiện theo lô (set ẩn trước rồi to — tránh nháy ở mép màn hình) ---- */
      var cards = $$('.codewin, .cap, .area, .skill, .side-card, .job, .seg, .work').filter(belowViewport);
      if (cards.length) {
        gsap.set(cards, { autoAlpha: 0, y: 28 });
        ScrollTrigger.batch(cards, {
          start: 'top 88%', once: true,
          onEnter: function (batch) { gsap.to(batch, { autoAlpha: 1, y: 0, stagger: 0.08, overwrite: true }); }
        });
      }

      /* ---- Bảng thành tích ---- */
      if (belowViewport($('.board-wrap'))) {
        gsap.set('.board-bar', { scaleX: 0, transformOrigin: 'left center' });
        gsap.set('.board tbody tr', { autoAlpha: 0, y: 20 });
        ScrollTrigger.create({
          trigger: '.board-wrap', start: 'top 85%', once: true,
          onEnter: function () {
            var tl = gsap.timeline();
            tl.to('.board-bar', { scaleX: 1, duration: 0.8, ease: 'power2.inOut' })
              .to('.board tbody tr', { autoAlpha: 1, y: 0, stagger: 0.09 }, 0.1);
            $$('.board .big').forEach(function (el, i) {
              var t = countUp(el, { paused: true });
              if (t) tl.add(t.play(), 0.2 + i * 0.09);
            });
          }
        });
      }

      /* ---- % kỹ năng: thanh chạy + số đếm khi cuộn tới ---- */
      $$('.sk-meter').forEach(function (m) {
        var bar = m.querySelector('.sk-bar i'), val = m.querySelector('.sk-val');
        var tl = gsap.timeline({ scrollTrigger: { trigger: m, start: 'top 90%', once: true } });
        tl.from(bar, { scaleX: 0, duration: 1, ease: 'power2.inOut' });
      });

      /* ---- Số pet-tech ---- */
      var pet = $('.pet-num');
      if (pet) countUp(pet, { scrollTrigger: { trigger: pet, start: 'top 88%', once: true } });

      /* ---- Sản phẩm trong từng mảng ---- */
      gsap.utils.toArray('.area').filter(belowViewport).forEach(function (area) {
        gsap.from(area.querySelectorAll('.prods li'), { autoAlpha: 0, x: -8, duration: 0.4, stagger: 0.04, scrollTrigger: { trigger: area, start: 'top 85%', once: true } });
      });

      /* ---- Kinh nghiệm: đường tiến độ theo cuộn ---- */
      if (exists('.timeline')) {
        gsap.fromTo('.track-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: 0.4 } });
      }

      /* ---- Vạch đích ---- */
      if (belowViewport($('.closing'))) {
        gsap.timeline({ scrollTrigger: { trigger: '.closing', start: 'top 80%', once: true } })
          .from('.finish-line', { scaleX: 0, transformOrigin: 'left center', duration: 0.8, ease: 'power2.inOut' })
          .from('.closing-copy > *', { autoAlpha: 0, y: 24, stagger: 0.08 }, 0.15)
          .from('.contact-cards a', { autoAlpha: 0, x: 24, stagger: 0.07 }, 0.25);
      }

      gsap.from('.stripe', { scaleX: 0, transformOrigin: 'left center', duration: 0.8, ease: 'power2.inOut', scrollTrigger: { trigger: 'footer', start: 'top 95%', once: true } });
    });
  }
})();

/* Logo ở header: bấm trên chính trang chủ → làm mới trang, về đầu trang */
(function () {
  var logo = document.querySelector('.nav .wordmark');
  if (!logo) return;
  logo.addEventListener('click', function (e) {
    var target = new URL(logo.href, location.href);
    var here = location.pathname.replace(/(index\.html|\/)$/, '');
    var there = target.pathname.replace(/(index\.html|\/)$/, '');
    if (here !== there || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    location.replace(location.pathname + location.search);
  });
})();

/* Dự án nổi bật: switcher danh sách + ảnh trong khung trình duyệt (tự chuyển, dừng khi rê chuột / focus) */
[].forEach.call(document.querySelectorAll('.feat'), function (root) {
  var tabs = [].slice.call(root.querySelectorAll('.feat-item'));
  var url = root.querySelector('.feat-url');
  var mock = root.querySelector('.br-mock');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var STATIC = /[?&]static\b/.test(location.search);
  var MS = 7000, idx = 0, timer = null, paused = false;
  root.style.setProperty('--feat-ms', MS + 'ms');

  function show(i, focus) {
    if (i === idx && !focus) return;
    var prev = idx; idx = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, k) {
      var on = k === idx;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (on) { p.hidden = false; void p.offsetWidth; p.classList.add('is-on'); }
      else if (k === prev) { p.classList.remove('is-on'); setTimeout(function () { if (tabs[idx] !== t) p.hidden = true; }, 520); }
      else { p.classList.remove('is-on'); p.hidden = true; }
    });
    url.textContent = tabs[idx].getAttribute('data-url');
    if (mock) mock.hidden = !tabs[idx].hasAttribute('data-mock');
    if (focus) tabs[idx].focus();
    restart();
  }
  function restart() {
    clearTimeout(timer);
    if (!root.classList.contains('is-auto')) return;
    var bar = tabs[idx].querySelector('.fi-bar');
    bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
    if (!paused) timer = setTimeout(function () { show(idx + 1); }, MS);
  }
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { show(k); });
    t.addEventListener('keydown', function (e) {
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); show(idx + d, true); }
      else if (e.key === 'Home') { e.preventDefault(); show(0, true); }
      else if (e.key === 'End') { e.preventDefault(); show(tabs.length - 1, true); }
    });
  });
  function pause(on) { paused = on; root.classList.toggle('is-paused', on); if (on) clearTimeout(timer); else restart(); }
  root.addEventListener('mouseenter', function () { pause(true); });
  root.addEventListener('mouseleave', function () { pause(false); });
  root.addEventListener('focusin', function () { pause(true); });
  root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) pause(false); });
  if (!reduce.matches && !STATIC && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) { root.classList.add('is-auto'); restart(); }
        else { root.classList.remove('is-auto'); clearTimeout(timer); }
      });
    }, { threshold: 0.35 }).observe(root);
  }
});

/* Thẻ dự án nổi bật đổi dark/light theo theme của trang */
(function () {
  var html = document.documentElement;
  var els = document.querySelectorAll('[data-theme-follow]');
  if (!els.length) return;
  function sync() { var t = html.getAttribute('data-theme') || 'dark'; [].forEach.call(els, function (el) { el.setAttribute('data-theme', t); }); }
  sync();
  new MutationObserver(sync).observe(html, { attributes: true, attributeFilter: ['data-theme'] });
})();
