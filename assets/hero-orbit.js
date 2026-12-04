(() => {
  const stage = document.querySelector('[data-galaxy-orbit]');
  if (!stage) return;

  const products = stage.querySelector('.galaxy-products');
  const cards = [...products.querySelectorAll('.galaxy-card')];
  const toggle = stage.querySelector('.galaxy-motion');
  const ring = stage.querySelector('.galaxy-satellites');
  const satellites = [...ring.children];
  const stars = [...stage.querySelectorAll('.galaxy-star')];
  const rotor = stage.querySelector('.hero-portrait-rotor');
  const typedName = rotor?.querySelector('.hero-portrait-type');
  const names = [typedName?.textContent, 'Quỳnh Ken'];
  const flightDuration = 10000;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const staticView = new URLSearchParams(location.search).has('static');
  stage.toggleAttribute('data-orbit-static', staticView);
  const turn = 2 * Math.PI;
  const slope = -16 * Math.PI / 180;
  const cos = Math.cos(slope), sin = Math.sin(slope);
  let phase = -.58, radiusX = 0, radiusY = 0, flightTime = 0;
  let frame = 0, last = 0, visible = true, paused = false;
  let hovered, focused, nameIndex = 0;

  function labels() {
    const english = document.documentElement.lang === 'en';
    products.setAttribute('aria-label', english ? 'Selected products' : 'Sản phẩm tiêu biểu');
    toggle.setAttribute('aria-label', english ? 'Pause orbit' : 'Tạm dừng quỹ đạo');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.title = paused
      ? english ? 'Resume orbit' : 'Tiếp tục quỹ đạo'
      : toggle.getAttribute('aria-label');
  }

  function paintBody(body, angle, radius, rotation = 0) {
    const x = radiusX * radius * Math.cos(angle);
    const y = radiusY * radius * Math.sin(angle);
    const depth = (Math.sin(angle) + 1) / 2;
    body.style.opacity = String(.62 + .38 * depth);
    body.style.transform = `translate3d(calc(-50% + ${x * cos - y * sin}px), calc(-50% + ${x * sin + y * cos}px), 0) rotate(${rotation}deg) scale(${.70 + .30 * depth})`;
  }

  function paint() {
    satellites.forEach((satellite, index) => {
      paintBody(satellite, phase + index * turn / satellites.length, 1);
    });
    stars.forEach((star, index) => {
      const angle = phase * 2 + (index + .4) * turn / stars.length;
      paintBody(star, angle, 1.24 - index * .14, 12);
    });
  }

  function paintName() {
    const previous = names[nameIndex];
    const next = names[(nameIndex + 1) % names.length];
    const elapsed = Math.max(0, flightTime - 980);
    const remaining = previous.length - Math.floor(elapsed / 42);
    const nextLength = Math.max(0, Math.floor((elapsed - previous.length * 42 - 95) / 54));
    const text = remaining > 0 ? previous.slice(0, remaining) : next.slice(0, nextLength);
    if (typedName.textContent !== text) typedName.textContent = text;
  }

  function tick(now) {
    if (last) {
      const elapsed = Math.min(now - last, 60);
      phase = (phase + elapsed * turn / 40000) % turn;
      if (rotor) {
        flightTime += elapsed;
        if (flightTime >= flightDuration) {
          flightTime -= flightDuration;
          nameIndex = (nameIndex + 1) % names.length;
        }
        if (typedName) paintName();
        const showBack = flightTime >= 3000 && flightTime < 7400;
        if (rotor.hasAttribute('data-show-back') !== showBack) rotor.toggleAttribute('data-show-back', showBack);
      }
    }
    last = now;
    paint();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    const canAnimate = !motion.matches && !staticView;
    toggle.hidden = !canAnimate;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    radiusX = ring.clientWidth * .42;
    radiusY = ring.clientHeight * .28;
    paint();
    if (!canAnimate && typedName) typedName.textContent = names[0];
    if (canAnimate && !paused && !hovered && !focused && visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  function linkSatellite() {
    satellites.forEach((satellite, index) => satellite.classList.toggle('is-linked', cards[index] === (focused || hovered)));
    sync();
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    stage.toggleAttribute('data-orbit-paused', paused);
    labels();
    sync();
  });

  function productAt(target) {
    return target instanceof Element ? target.closest('.galaxy-card') : null;
  }

  products.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    hovered = productAt(event.target);
    linkSatellite();
  });
  products.addEventListener('pointerout', event => {
    hovered = productAt(event.relatedTarget);
    linkSatellite();
  });
  products.addEventListener('focusin', event => {
    focused = productAt(event.target);
    linkSatellite();
  });
  products.addEventListener('focusout', event => {
    focused = productAt(event.relatedTarget);
    linkSatellite();
  });

  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('langchange', labels);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      stage.toggleAttribute('data-orbit-outside', !visible);
      sync();
    }).observe(stage);
  }
  new ResizeObserver(sync).observe(stage);
  labels();
  sync();
})();
