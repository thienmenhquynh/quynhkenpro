(() => {
  const canvas = document.querySelector('.particle-field');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const main = canvas.parentElement;
  const sections = [...main.querySelectorAll(':scope > section')];
  const portrait = main.querySelector('.avatar-stage');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const staticPreview = new URLSearchParams(location.search).has('static');
  const tau = 2 * Math.PI;
  const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);

  // Seed positions once so each point retains its identity through every morph.
  let seed = 14561;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const rotateX = ([x, y, z], angle) => [
    x, y * Math.cos(angle) - z * Math.sin(angle), y * Math.sin(angle) + z * Math.cos(angle)
  ];
  const rotateZ = ([x, y, z], angle) => [
    x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle), z
  ];
  const rotateY = ([x, y, z], angle) => [
    x * Math.cos(angle) + z * Math.sin(angle), y, z * Math.cos(angle) - x * Math.sin(angle)
  ];

  function particleContour(paths) {
    let length = 0;
    const edges = paths.flatMap(path => path.slice(1).map((end, index) => {
      const start = path[index];
      const distance = Math.hypot(end[0] - start[0], end[1] - start[1]);
      length += distance;
      return { start, end, distance, finish: length };
    }));
    return (u, v, w) => {
      const position = u * length;
      const edge = edges.find(edge => edge.finish > position);
      const t = 1 - (edge.finish - position) / edge.distance;
      return [
        lerp(edge.start[0], edge.end[0], t) + (v - .5) * .026,
        lerp(edge.start[1], edge.end[1], t) + (w - .5) * .026,
        (v - .5) * .23
      ];
    };
  }

  const carContour = particleContour([
    // Low body, front wing and rear wing.
    [[-1.07, .21], [-.95, .13], [-.63, .14], [-.41, -.04], [-.28, -.08],
      [-.16, .04], [.10, .07], [.48, .18], [1.04, .23], [1.10, .34],
      [.65, .34], [.40, .31], [.18, .40], [-.29, .40], [-.49, .34], [-1.06, .32], [-1.07, .21]],
    [[-1.09, -.11], [-.77, -.11], [-.74, -.03], [-1.06, -.03], [-1.09, -.11]],
    [[-.92, -.03], [-.92, .14]],
    [[-.72, -.03], [-.69, .15]],
    [[.87, .34], [1.11, .34], [1.12, .40], [.88, .40]],
    // Open cockpit and edge highlights along the chassis.
    [[-.48, .05], [-.35, -.03], [-.26, -.02], [-.17, .08], [-.02, .11], [.10, .08]],
    [[-.97, .25], [-.46, .21], [-.16, .19], [.20, .22], [.49, .25], [.93, .28]],
    [[-.41, .34], [-.14, .31], [.27, .29], [.54, .35]]
  ]);
  const towerContour = particleContour([
    // The three receding floors, archways and low island of Tháp Rùa.
    [[-.38, -.17], [-.27, -.21], [-.16, -.21], [-.13, -.27], [.45, -.27], [.49, -.21], [.65, -.21]],
    [[-.13, -.27], [-.13, -.49], [.45, -.49], [.45, -.27]],
    [[-.16, -.50], [-.08, -.54], [.40, -.54], [.48, -.50]],
    [[-.07, -.54], [-.07, -.69], [.39, -.69], [.39, -.54]],
    [[-.10, -.70], [-.03, -.74], [.35, -.74], [.42, -.70]],
    [[.01, -.74], [.01, -.85], [.31, -.85], [.31, -.74]],
    [[-.02, -.85], [.04, -.89], [.16, -.94], [.28, -.89], [.34, -.85]],
    [[-.06, -.28], [-.06, -.40], [-.02, -.44], [.02, -.40], [.02, -.28]],
    [[.12, -.28], [.12, -.40], [.16, -.44], [.20, -.40], [.20, -.28]],
    [[.30, -.28], [.30, -.40], [.34, -.44], [.38, -.40], [.38, -.28]],
    [[.01, -.55], [.01, -.63], [.06, -.66], [.11, -.63], [.11, -.55]],
    [[.21, -.55], [.21, -.63], [.26, -.66], [.31, -.63], [.31, -.55]],
    [[.12, -.75], [.12, -.81], [.16, -.83], [.20, -.81], [.20, -.75]]
  ]);
  const speedContour = particleContour([
    [[-1.10, .53], [-.97, .53], [-.82, .50]],
    [[-1.14, .67], [-.68, .70], [-.33, .70], [-.03, .67]],
    [[.20, .71], [.55, .73], [.94, .73], [1.10, .69]]
  ]);

  function raceScene(u, v, w) {
    if (w < .31) {
      const rear = u < .52;
      const ring = w < .22 ? .96 : .55;
      const radius = (rear ? .218 : .199) * (ring + (u * 2 % 1 - .5) * .10);
      const angle = v * tau;
      return [
        (rear ? -.70 : .62) + Math.cos(angle) * radius,
        .43 + Math.sin(angle) * radius,
        .24 + (u - .5) * .12
      ];
    }
    if (w < .73) return carContour(u, v, w);
    if (w < .94) return towerContour(u, v, w);
    return speedContour(u, v, w);
  }

  function orbit(u, v, w) {
    const angle = u * tau;
    const cross = v * tau;
    const tube = .105 + .095 * w;
    const r = .89 + tube * Math.cos(cross);
    return rotateZ(rotateX([r * Math.cos(angle), r * Math.sin(angle), tube * Math.sin(cross)], .81), -.35);
  }

  function helix(u, v, w) {
    const angle = u * tau * 2.2;
    const strand = v < .5 ? -1 : 1;
    const radius = w > .26 ? strand * (.40 + .09 * w) : (v - .5) * .82;
    return rotateZ([u * 2.45 - 1.225, Math.sin(angle) * radius, Math.cos(angle) * radius], -.54);
  }

  function cube(u, v, w) {
    const face = Math.floor(u * 6);
    const axis = Math.floor(face / 2);
    const side = face % 2 ? .63 : -.63;
    const a = v * 1.26 - .63;
    const b = w > .42 ? (w > .71 ? .62 : -.62) : w * 3 - .63;
    const point = [a, b, side];
    if (axis === 0) point.push(point.shift());
    if (axis === 1) point.unshift(point.pop());
    return rotateZ(rotateX(rotateY(point, .62), .46), .17);
  }

  function diamond(u, v, w) {
    const facet = Math.floor(u * 4);
    const angle = facet * Math.PI / 2;
    const drop = 1 - Math.sqrt(v);
    const edge = lerp(.08, .92, w);
    const radius = .82 * (1 - drop);
    const x = radius * (Math.cos(angle) * edge + Math.cos(angle + Math.PI / 2) * (1 - edge));
    const z = radius * (Math.sin(angle) * edge + Math.sin(angle + Math.PI / 2) * (1 - edge));
    return rotateZ(rotateY([x, (u * 4 % 1 < .5 ? 1 : -1) * drop * 1.18, z], .35), -.18);
  }

  function infinity(u, v, w) {
    const angle = u * tau;
    const width = .75 + v * .28;
    return rotateZ([
      Math.cos(angle) * 1.26 * width,
      Math.sin(angle * 2) * .43 * width + (w - .5) * .14,
      Math.sin(angle) * .36 + (w - .5) * .13
    ], -.28);
  }

  const forms = [raceScene, orbit, helix, cube, diamond, infinity];
  const particles = Array.from({ length: 4740 }, () => {
    const u = random(), v = random(), w = random();
    const dust = random() < .22;
    const radius = 1.07 + Math.pow(w, 1.6) * 1.63;
    const dustPoint = [Math.cos(u * tau) * radius, Math.sin(u * tau) * radius * .73, v - .5];
    const size = .48 + Math.pow(random(), 2.8) * 1.95;
    const shade = random(), phase = random() * tau;
    const scatterDistance = (dust ? .10 : .35) * (.52 + shade * .48);
    return {
      targets: dust ? forms.map(() => dustPoint) : forms.map(form => form(u, v, w)),
      dust, size, shade, phase,
      scatterX: Math.cos(phase) * scatterDistance,
      scatterY: Math.sin(phase) * scatterDistance * .85,
      offsetX: 0, offsetY: 0
    };
  });

  // The world layer sits between section backgrounds and their content.
  let palette, glowColors;
  let width = 0, height = 0, density = 1, count = 0, frame = 0;
  let sectionTops = [], portraitBox, mainBottom = 0, scrollLimit = 0;
  let pointer, scroll = window.scrollY, previousFrame = 0, elapsed = 0;
  let sceneIndex = 0, sceneChanged = true, lastPaint = 0;

  const driftDuration = 2.8;
  let driftStarted = 0;
  let driftAngle = Math.random() * tau;
  let driftFrom = { x: 0, y: 0 };
  let driftTo = nextDriftPoint();
  let nextScatter = 5.5;

  function nextDriftPoint() {
    driftAngle += 1.6 + Math.random() * 2.2;
    const radius = .72 + Math.random() * .28;
    return { x: Math.cos(driftAngle) * radius, y: Math.sin(driftAngle) * radius };
  }

  function drift() {
    if (elapsed - driftStarted >= driftDuration) {
      driftStarted += driftDuration;
      driftFrom = driftTo;
      driftTo = nextDriftPoint();
    }
    const t = ease((elapsed - driftStarted) / driftDuration);
    return { x: lerp(driftFrom.x, driftTo.x, t), y: lerp(driftFrom.y, driftTo.y, t) };
  }

  function scatterAmount() {
    const age = elapsed - nextScatter;
    if (age < 0) return 0;
    const release = .55;
    const duration = 1.85;
    if (age >= duration) {
      nextScatter += duration + 7 + Math.random() * 4;
      return 0;
    }
    return age < release ? ease(age / release) : 1 - ease((age - release) / (duration - release));
  }

  function measure() {
    const offset = window.scrollY;
    sectionTops = sections.map(section => section.getBoundingClientRect().top + offset);
    mainBottom = main.getBoundingClientRect().bottom + offset;
    scrollLimit = document.documentElement.scrollHeight - window.innerHeight;
    const box = portrait.getBoundingClientRect();
    portraitBox = { center: box.left + box.width / 2, top: box.top + offset, width: box.width, height: box.height };
    sceneChanged = true;
    schedule();
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    density = Math.min(devicePixelRatio || 1, width < 680 ? 1.5 : 1.75);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    ctx.setTransform(density, 0, 0, density, 0, 0);
    count = width < 680 ? 2080 : width < 1080 ? 3250 : particles.length;
    const heroBounds = sections[0].getBoundingClientRect();
    if (heroBounds.height) measure();
  }

  function viewportScene(still) {
    let from = 0, to = 0, t = 0;
    for (let i = 1; i < sectionTops.length; i++) {
      const finish = Math.min(sectionTops[i] - height * .27, scrollLimit);
      const start = Math.min(sectionTops[i] - height * .89, finish - height * .35);
      if (scroll <= start) break;
      to = i;
      if (scroll < finish) {
        t = ease((scroll - start) / (finish - start));
        break;
      }
      from = to;
    }
    if (still) {
      from = to = t >= .5 ? to : from;
      t = 0;
    }
    return { from, to, t };
  }

  function pose(index, still) {
    const narrow = width < 981;
    if (!index) {
      const mobile = width < 560;
      const portraitEdge = portraitBox.center + portraitBox.width / 2;
      const room = width - portraitEdge;
      const y = portraitBox.top + portraitBox.height * (mobile ? 1 : .66) + (mobile ? 99 : 0);
      return {
        x: mobile ? width * .74 : portraitEdge + room * .52,
        y: clamp(y - (still ? 0 : scroll), height * .25, height * .77),
        size: mobile ? width * .218 : clamp(room * .445, 56, 134)
      };
    }
    const left = narrow ? .30 : .235;
    const x = index % 2 === 1 ? left : 1 - left;
    const y = still ? height * .45 : clamp(sectionTops[index] - scroll + 58, height * .32, height * .77);
    return { x: width * x, y, size: narrow ? Math.min(width * .30, 184) : Math.min(width * .168, height * .29, 250) };
  }

  function paintAura(x, y, radius, alpha) {
    const halo = ctx.createRadialGradient(x, y, radius * .15, x, y, radius * 1.65);
    halo.addColorStop(0, glowColors.ambient);
    halo.addColorStop(.52, glowColors.ambientEdge);
    halo.addColorStop(1, 'transparent');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = halo;
    ctx.fillRect(x - radius * 1.65, y - radius * 1.65, radius * 3.3, radius * 3.3);
  }

  function render(still, { from, to, t }, step) {
    ctx.clearRect(0, 0, width, height);
    const start = pose(from, still), end = pose(to, still);
    const size = lerp(start.size, end.size, t);
    const morph = Math.sin(t * Math.PI);
    const scatter = still ? 0 : scatterAmount() * (1 - morph * .78);
    const spreadSize = size * (1 + scatter * .14);
    const offset = still ? { x: 0, y: 0 } : drift();
    const raceStrength = lerp(from === 0 ? 1 : 0, to === 0 ? 1 : 0, t);
    const driftWidth = Math.min(width * .078, 86) * lerp(1, .24, raceStrength);
    const driftHeight = Math.min(height * .075, 66) * lerp(1, .52, raceStrength);
    const margin = size * lerp(.74, 1.13, raceStrength);
    const x = clamp(lerp(start.x, end.x, t) + offset.x * driftWidth, margin, width - margin);
    const y = clamp(lerp(start.y, end.y, t) + offset.y * driftHeight + morph * height * .08, size * .62, height - size * .62);
    const sway = Math.sin(elapsed * .28) * .16;
    const cos = Math.cos(sway), sin = Math.sin(sway);
    const fade = clamp((mainBottom - scroll) / (height * .67));
    // The galaxy has its own particle layer before the first scroll transition.
    const opacity = fade * .70 * (1 - raceStrength);
    if (opacity < .004) return;
    const bottom = Math.min(height, mainBottom - scroll);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, bottom);
    ctx.clip();
    paintAura(x, y, spreadSize, opacity * lerp(1, .60, raceStrength) * (1 - scatter * .20));
    const hoverRadius = width < 980 ? 73 : 118;
    const cursor = !still && pointer;
    const smoothing = 1 - Math.exp(-step * 11);
    const displayScale = width < 680 ? .85 : 1;
    const fromForm = from % forms.length, toForm = to % forms.length;

    for (let i = 0; i < count; i++) {
      const point = particles[i];
      const a = point.targets[fromForm], b = point.targets[toForm];
      const travel = ease(clamp(t + morph * (point.shade - .5) * .28));
      const px = lerp(a[0], b[0], travel) + morph * Math.cos(point.phase) * .27;
      const py = lerp(a[1], b[1], travel) + morph * Math.sin(point.phase) * .25;
      const pz = lerp(a[2], b[2], travel);
      const z = pz * cos - px * sin;
      const perspective = 1 + z * .10;
      const flutter = Math.sin(elapsed * (.65 + point.shade * .55) + point.phase);
      const homeX = x + ((px * cos + pz * sin) * perspective + flutter * .014 + point.scatterX * scatter) * spreadSize;
      const homeY = y + (py * perspective + flutter * .011 + point.scatterY * scatter) * spreadSize;
      let repelX = 0, repelY = 0, force = 0;
      if (cursor) {
        const dx = homeX - cursor.x, dy = homeY - cursor.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared < hoverRadius * hoverRadius) {
          const distance = Math.sqrt(distanceSquared);
          force = (1 - distance / hoverRadius) ** 2;
          const impulse = (point.dust ? 125 : 87) * force;
          repelX = impulse * dx / Math.max(8, distance);
          repelY = impulse * dy / Math.max(8, distance);
        }
      }
      point.offsetX = still ? 0 : lerp(point.offsetX, repelX, smoothing);
      point.offsetY = still ? 0 : lerp(point.offsetY, repelY, smoothing);
      const drawX = homeX + point.offsetX, drawY = homeY + point.offsetY;
      if (drawX < -3 || drawX > width + 3 || drawY < -3 || drawY > bottom + 3) continue;

      const particleSize = point.size * displayScale * (perspective + force * .42);
      const strength = point.dust ? .22 : lerp(.48, .88, raceStrength);
      const brightness = clamp(strength * (.67 + .25 * flutter + .23 * perspective) + force * .5);
      ctx.globalAlpha = brightness * opacity;
      const tint = clamp(.5 + (px * .985 + py * .174) * .40 + (point.shade - .5) * .12);
      ctx.fillStyle = palette[Math.round(tint * (palette.length - 1))];
      if (!point.dust && particleSize > 1.8) {
        // A broad soft pixel around the brightest grains adds depth to the cluster.
        ctx.globalAlpha *= .23;
        ctx.fillRect(drawX - particleSize, drawY - particleSize, particleSize * 2, particleSize * 2);
        ctx.globalAlpha = brightness * opacity;
      }
      ctx.fillRect(drawX - particleSize / 2, drawY - particleSize / 2, particleSize, particleSize);
    }
    ctx.restore();
  }

  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    frame = 0;
    if (!width || !height || !portraitBox || scroll >= mainBottom) {
      if (width && height) ctx.clearRect(0, 0, width, height);
      previousFrame = 0;
      return;
    }

    const still = reduce.matches || staticPreview;
    const scene = viewportScene(still);
    const interval = width < 680 ? 33 : 22;
    if (sceneChanged || (!still && now - lastPaint >= interval) || scene.from !== sceneIndex) {
      const step = previousFrame ? clamp((now - previousFrame) / 1000, 0, .064) : 1 / 40;
      if (!still) elapsed += step;
      previousFrame = now;
      lastPaint = now;
      sceneIndex = scene.from;
      render(still, scene, step);
      sceneChanged = false;
    }
    if (!still) schedule();
  }

  function brandPalette(stops) {
    const colors = stops.map(hex => {
      const value = Number.parseInt(hex.slice(1), 16);
      return [value >> 16, (value >> 8) & 255, value & 255];
    });
    // Match the 48% middle stop of the design system gradient.
    return Array.from({ length:101 }, (_, index) => {
      const t = index / 100;
      const start = t <= .48 ? 0 : 1;
      const amount = start === 0 ? t / .48 : (t - .48) / .52;
      const channels = colors[start].map((channel, i) => Math.round(lerp(channel, colors[start + 1][i], amount)));
      return `rgb(${channels.join(',')})`;
    });
  }

  function theme() {
    const style = getComputedStyle(main);
    const color = name => style.getPropertyValue(name).trim();
    const stops = ['--brand-cyan-50', '--brand-cyan', '--brand-lime'].map(color);
    palette = brandPalette(stops);
    glowColors = {
      ambient: stops[1] + '24',
      ambientEdge: stops[2] + '14'
    };
    sceneChanged = true;
    schedule();
  }

  main.classList.add('has-particle-field');
  resize();
  theme();
  new ResizeObserver(measure).observe(main);
  new MutationObserver(theme).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  window.addEventListener('resize', resize, { passive:true });
  window.addEventListener('scroll', () => {
    scroll = window.scrollY;
    schedule();
  }, { passive:true });
  window.addEventListener('pointermove', event => {
    if (finePointer.matches && event.pointerType !== 'touch') {
      pointer = event.target instanceof Element && main.contains(event.target)
        ? { x: event.clientX, y: event.clientY } : null;
    }
  }, { passive:true });
  window.addEventListener('pointerout', event => {
    if (!event.relatedTarget) pointer = null;
  }, { passive:true });
  window.addEventListener('blur', () => { pointer = null; });
  const syncMotion = () => {
    pointer = null;
    previousFrame = 0;
    sceneChanged = true;
    schedule();
  };
  finePointer.addEventListener('change', syncMotion);
  reduce.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
})();
