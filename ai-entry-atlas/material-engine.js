/* Procedural finishes are clipped to the original SVG alpha.
   One shared texture drives the enlarged mark and the 16 px entry icon. */
window.createLogoMaterial = function createLogoMaterial(container, motionPreference) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  const mask = document.createElement('canvas');
  mask.width = mask.height = size;
  const maskContext = mask.getContext('2d', { willReadFrequently: true });
  const outputs = [...container.querySelectorAll('.studio-glyph')].map(host => {
    const output = document.createElement('canvas');
    output.width = output.height = size;
    output.setAttribute('aria-hidden', 'true');
    host.append(output);
    return output.getContext('2d');
  });
  const previewState = document.querySelector('#preview-state');
  const pointer = { x: -1000, y: -1000 };
  let settings = { paint: 'original', material: 'flat', particles: false };
  let sourceUrl;
  let image;
  let alpha;
  let normals;
  let particles = [];
  let visible = false;
  let dirty = true;
  let phase = 'idle';
  let particleStart = -10000;
  let particleEnd = -10000;
  let frameId = 0;
  let lastFrame = 0;
  let loadVersion = 0;

  function color(hex) {
    return [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16));
  }

  function palette() {
    if (settings.paint === 'solid') return [settings.solid, settings.solid];
    if (settings.paint === 'gradient') return [settings.start, settings.end];
    return ['#683ef5', '#24d7ec'];
  }

  function buildGeometry() {
    alpha = maskContext.getImageData(0, 0, size, size).data;
    const distance = new Float32Array(size * size);
    const diagonal = Math.SQRT2;
    for (let i = 0; i < distance.length; i++) distance[i] = alpha[i * 4 + 3] > 96 ? 1000 : 0;
    // Distance to the unfilled area creates a rounded surface within each path.
    for (let y = 1; y < size - 1; y++) {
      for (let x = 1; x < size - 1; x++) {
        const i = y * size + x;
        distance[i] = Math.min(distance[i], distance[i - 1] + 1, distance[i - size] + 1,
          distance[i - size - 1] + diagonal, distance[i - size + 1] + diagonal);
      }
    }
    for (let y = size - 2; y > 0; y--) {
      for (let x = size - 2; x > 0; x--) {
        const i = y * size + x;
        distance[i] = Math.min(distance[i], distance[i + 1] + 1, distance[i + size] + 1,
          distance[i + size + 1] + diagonal, distance[i + size - 1] + diagonal);
      }
    }
    // Smooth the distance field before taking normals to avoid faceted reflections.
    let smooth = distance;
    for (let pass = 0; pass < 3; pass++) {
      const filtered = new Float32Array(smooth.length);
      for (let y = 2; y < size - 2; y++) {
        for (let x = 2; x < size - 2; x++) {
          const i = y * size + x;
          filtered[i] = (smooth[i] * 4 + smooth[i - 1] + smooth[i + 1]
            + smooth[i - size] + smooth[i + size]) / 8;
        }
      }
      smooth = filtered;
    }
    normals = new Float32Array(size * size * 2);
    const seeds = [];
    for (let y = 2; y < size - 2; y++) {
      for (let x = 2; x < size - 2; x++) {
        const i = y * size + x;
        const curve = .7 / Math.sqrt(1 + distance[i] * .12);
        normals[i * 2] = (smooth[i + 2] - smooth[i - 2]) * curve;
        normals[i * 2 + 1] = (smooth[i + size * 2] - smooth[i - size * 2]) * curve;
        if (x % 5 === 0 && y % 5 === 0 && alpha[i * 4 + 3] > 200) seeds.push({ x, y });
      }
    }
    particles = seeds.map((point, index) => ({
      ...point,
      angle: index * 2.399963,
      radius: 1 + (index % 7) * .23,
      phase: index * 1.618,
      shape: index % 33 === 0 ? 'star' : index % 55 === 0 ? 'triangle' : 'circle'
    }));
  }

  function drawBase(time) {
    const [start, end] = palette();
    if (settings.material === 'flat' && settings.paint === 'original') {
      context.drawImage(mask, 0, 0);
      return;
    }
    const gradient = context.createLinearGradient(15, 15, 235, 240);
    gradient.addColorStop(0, start);
    gradient.addColorStop(1, end);
    if (settings.paint === 'gradient' && settings.material === 'flat') {
      const angle = (settings.angle - 90) * Math.PI / 180;
      const dx = Math.cos(angle) * 128;
      const dy = Math.sin(angle) * 128;
      const custom = context.createLinearGradient(128 - dx, 128 - dy, 128 + dx, 128 + dy);
      custom.addColorStop(0, start);
      custom.addColorStop(1, end);
      context.fillStyle = custom;
    } else {
      context.fillStyle = gradient;
    }
    context.fillRect(0, 0, size, size);
    if (settings.material === 'flow' || settings.material === 'glass') {
      const sweep = Math.sin(time * .00045) * 20;
      const ribbon = context.createLinearGradient(0, 0, 225, 256);
      ribbon.addColorStop(0, '#b339ff80');
      ribbon.addColorStop(.32, '#0055cc44');
      ribbon.addColorStop(.43, '#8df6ffcc');
      ribbon.addColorStop(.47, '#d6ffffee');
      ribbon.addColorStop(.52, '#00b5e58a');
      ribbon.addColorStop(.75, '#003d8955');
      ribbon.addColorStop(1, '#b6fbffbb');
      context.save();
      context.translate(0, sweep);
      context.fillStyle = ribbon;
      context.fillRect(0, -30, size, size + 60);
      context.restore();
      context.strokeStyle = settings.material === 'glass' ? '#e2fdff90' : '#c3faff55';
      context.lineWidth = settings.material === 'glass' ? 1.2 : 3;
      for (let layer = 0; layer < 3; layer++) {
        context.beginPath();
        context.moveTo(-10, 150 + layer * 40 + sweep);
        context.bezierCurveTo(60, 210 + layer * 10, 150, 10 + layer * 50 + sweep, 270, 72 + layer * 22);
        context.stroke();
      }
    }
    context.globalCompositeOperation = 'destination-in';
    context.drawImage(mask, 0, 0);
    context.globalCompositeOperation = 'source-over';
  }

  function drawSurface(time) {
    const material = settings.material;
    if (!['glass', 'metal'].includes(material) || !alpha) return;
    const pixels = context.getImageData(0, 0, size, size);
    const data = pixels.data;
    for (let i = 0; i < size * size; i++) {
      const offset = i * 4;
      if (!alpha[offset + 3]) continue;
      const x = (i % size) / size;
      const y = Math.floor(i / size) / size;
      const nx = normals[i * 2];
      const ny = normals[i * 2 + 1];
      if (material === 'metal') {
        const warped = y * 1.4 + x * .4 + ny * .22 + nx * .16 + Math.sin(x * 5 + time * .00018) * .19;
        const broad = Math.sin(warped * 6.5);
        const highlight = Math.exp(-Math.pow(Math.sin(warped * 4.2 + .7) * 5, 2));
        const reflection = Math.max(24, Math.min(253, 97 + broad * 71 + highlight * 115));
        data[offset] = data[offset + 1] = data[offset + 2] = reflection;
      } else {
        const edge = Math.min(.8, (Math.abs(nx) + Math.abs(ny)) * .18);
        const reflection = Math.max(0, -nx * .18 - ny * .28);
        const coat = Math.min(.85, edge * .2 + reflection);
        for (let c = 0; c < 3; c++) data[offset + c] = data[offset + c] * (1 - coat) + [208, 249, 255][c] * coat;
        data[offset + 3] = alpha[offset + 3] * (.68 + edge * .32);
      }
    }
    context.putImageData(pixels, 0, 0);
  }

  function drawShape(particle, x, y, radius) {
    context.beginPath();
    if (particle.shape === 'circle') {
      context.arc(x, y, radius, 0, Math.PI * 2);
    } else {
      const points = particle.shape === 'star' ? 8 : 3;
      for (let i = 0; i < points; i++) {
        const angle = i / points * Math.PI * 2 - Math.PI / 2;
        const r = particle.shape === 'star' && i % 2 ? radius * .42 : radius;
        context.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
      }
      context.closePath();
    }
    context.fill();
  }

  function drawParticles(time, morph) {
    const [start, end] = palette().map(color);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const angle = p.angle + time * .00022;
      const ringRadius = 81 + Math.sin(p.phase) * 9;
      const targetX = 128 + Math.cos(angle) * ringRadius;
      const targetY = 128 + Math.sin(angle) * ringRadius;
      const drift = settings.material === 'kinetic' ? 1.8 : 0;
      let x = p.x * (1 - morph) + targetX * morph + Math.sin(time * .0014 + p.phase) * drift;
      let y = p.y * (1 - morph) + targetY * morph + Math.cos(time * .0011 + p.phase) * drift;
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 1 && distance < 50) {
        x += dx / distance * (50 - distance) * .42;
        y += dy / distance * (50 - distance) * .42;
      }
      const mix = .5 + Math.sin(angle) * .5;
      const rgb = start.map((v, c) => Math.round(v * (1 - mix) + end[c] * mix));
      if (morph > .1) {
        const metaColors = [[0, 114, 255], [0, 224, 215], [77, 246, 198], [110, 100, 243], [240, 132, 238]];
        const position = (angle / (Math.PI * 2) % 1 + 1) % 1 * (metaColors.length - 1);
        const index = Math.floor(position);
        const fraction = position - index;
        for (let c = 0; c < 3; c++) rgb[c] = Math.round(metaColors[index][c] * (1 - fraction) + metaColors[index + 1][c] * fraction);
      }
      context.fillStyle = `rgb(${rgb.join(',')})`;
      context.globalAlpha = .62 + .38 * Math.sin(p.phase + time * .0008) ** 2;
      // Larger geometric particles punctuate the Meta-inspired orbit.
      const emphasis = i % 11 === 0 ? 6 + i % 8 : .55;
      drawShape(p, x, y, p.radius * (1 - morph) + emphasis * morph);
    }
    context.globalAlpha = 1;
  }

  function particleMorph(time) {
    if (!settings.particles || time < particleStart || time > particleEnd || motionPreference.matches) return 0;
    const enter = Math.min(1, (time - particleStart) / 900);
    const leave = Math.min(1, (particleEnd - time) / 1000);
    const amount = Math.max(0, Math.min(enter, leave));
    return amount * amount * (3 - 2 * amount);
  }

  function render(time) {
    context.clearRect(0, 0, size, size);
    const morph = particleMorph(time);
    context.globalAlpha = 1 - morph;
    drawBase(time);
    drawSurface(time);
    if (settings.material === 'kinetic' || morph > 0) {
      if (settings.material === 'kinetic' && morph === 0) {
        context.globalCompositeOperation = 'destination-out';
        context.fillStyle = '#0009';
        context.fillRect(0, 0, size, size);
        context.globalCompositeOperation = 'source-over';
      }
      // Reduce the solid mark as it breaks into the orbital particle state.
      if (morph > 0) {
        context.globalCompositeOperation = 'destination-out';
        context.globalAlpha = morph;
        context.fillStyle = '#000';
        context.fillRect(0, 0, size, size);
        context.globalCompositeOperation = 'source-over';
      }
      context.globalAlpha = 1;
      drawParticles(time, morph);
    }
    context.globalAlpha = 1;
    for (const output of outputs) {
      output.clearRect(0, 0, size, size);
      output.drawImage(canvas, 0, 0);
    }
    container.dataset.rendered = 'true';
    container.dataset.morph = morph > .1 ? 'active' : 'idle';
    previewState.textContent = morph > .8 ? '粒子环绕' : morph > .1 ? (time - particleStart < 1000 ? '解构为粒子' : '聚合为 Logo') : '材质预览';
  }

  function tick(time) {
    frameId = 0;
    if (!image || !visible || document.hidden) return;
    const moving = !motionPreference.matches && (settings.material !== 'flat' || particleEnd > time);
    if ((dirty || moving) && time - lastFrame > 32) {
      render(motionPreference.matches ? 0 : time);
      lastFrame = time;
      dirty = false;
    }
    if (moving || dirty) frameId = requestAnimationFrame(tick);
  }

  function schedule() {
    dirty = true;
    if (!frameId) frameId = requestAnimationFrame(tick);
  }

  async function update(next) {
    settings = next;
    if (!next.particles) particleEnd = -10000;
    if (sourceUrl !== next.source) {
      sourceUrl = next.source;
      const version = ++loadVersion;
      const nextImage = new Image();
      nextImage.src = next.source;
      try {
        await nextImage.decode();
      } catch {
        container.dataset.rendered = 'false';
        return;
      }
      if (version !== loadVersion) return;
      image = nextImage;
      maskContext.clearRect(0, 0, size, size);
      const scale = Math.min(size / image.naturalWidth, size / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      maskContext.drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
      buildGeometry();
    }
    schedule();
  }

  function playParticles(duration = 5500) {
    if (!settings.particles) return;
    particleStart = performance.now();
    particleEnd = particleStart + duration;
    schedule();
  }

  function setPhase(next) {
    if (next === 'running' && phase !== next) playParticles(4300);
    if (next === 'idle') particleEnd = -10000;
    phase = next;
    schedule();
  }

  const stage = container.querySelector('.preview-stage');
  stage.addEventListener('pointermove', event => {
    const box = stage.querySelector('.studio-glyph').getBoundingClientRect();
    pointer.x = (event.clientX - box.left) / box.width * size;
    pointer.y = (event.clientY - box.top) / box.height * size;
    schedule();
  });
  stage.addEventListener('pointerleave', () => {
    pointer.x = pointer.y = -1000;
    schedule();
  });
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) schedule();
  }).observe(container);
  document.addEventListener('visibilitychange', schedule);
  motionPreference.addEventListener('change', schedule);
  return { update, playParticles, setPhase };
};
