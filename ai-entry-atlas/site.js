const root = document.documentElement;
const schemes = window.pixsoLogos;
const pixsoPage = document.querySelector('#pixso-link').href;
const schemeGrid = document.querySelector('#scheme-grid');
const schemeTemplate = document.querySelector('#scheme-card-template');
const editorTemplate = document.querySelector('#editor-template');
const studioForm = document.querySelector('.studio-controls');
const studio = document.querySelector('#studio-preview');
const schemePicker = document.querySelector('#studio-choice');
const soloColor = document.querySelector('#solo-color');
const gradientStart = document.querySelector('#gradient-start');
const gradientEnd = document.querySelector('#gradient-end');
const gradientAngle = document.querySelector('#gradient-angle');
const presetGroup = document.querySelector('#gradient-presets');
const flowSetting = document.querySelector('#border-flow');
const breatheSetting = document.querySelector('#logo-breathe');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const navigation = [...document.querySelectorAll('.nav a')];
const themeChoices = [...document.querySelectorAll('[data-theme-choice]')];
const layoutChoices = [...document.querySelectorAll('[data-layout]')].filter(item => item.matches('button'));
const gradientPresets = [
  { name: '品牌蓝紫', start: '#5553ff', end: '#bf42fe', angle: '130' },
  { name: '冰蓝', start: '#245ccf', end: '#58cadc', angle: '90' },
  { name: '紫粉', start: '#6544c2', end: '#dc5d91', angle: '130' },
  { name: '蓝绿', start: '#126eae', end: '#35cdaa', angle: '180' }
];
const materialNames = { flat: '平面', enamel: '珐琅', glass: '玻璃', metal: '液态金属' };

const presetControls = gradientPresets.map(preset => {
  const button = document.createElement('button');
  const swatch = document.createElement('i');
  button.type = 'button';
  button.className = 'swatch-button';
  swatch.className = 'swatch-color';
  swatch.style.setProperty('--swatch', `linear-gradient(${preset.angle}deg,${preset.start},${preset.end})`);
  button.append(swatch, document.createTextNode(preset.name));
  button.addEventListener('click', () => {
    studioForm.elements.paint.value = 'gradient';
    gradientStart.value = preset.start;
    gradientEnd.value = preset.end;
    gradientAngle.value = preset.angle;
    updateStudio();
  });
  presetGroup.append(button);
  return button;
});
const designNotes = {
  '5:502': {
    label: '方案一', title: 'C＋星芒',
    idea: '保留品牌 C 的开口与主体轮廓，把双星芒放到开口附近。C 承接原有品牌识别，星芒为同一图形增加智能入口的线索。',
    entry: '选区 TIP 缩小后，重点比较 C 的开口和小星芒是否仍能分别看清。'
  },
  '5:9751': {
    label: '方案二', title: '拟人 C',
    idea: '以 C 作外轮廓，内部的双眼把图形读成一个辅助角色，右侧星芒延续智能提示。视觉重点从单个功能转向「有一个助手在这里」。',
    entry: '侧栏或面板有更多空间表现角色感。放到 16 px 的入口时，注意双眼和星芒的识别。'
  },
  '5:10838': {
    label: '方案三 · 实心', title: '实心星芒',
    idea: '用完整的四角星芒表达通用 AI 入口。实心轮廓有较大的着色面积，方便在小尺寸里用单色或渐变建立对比。',
    entry: '适合紧凑工具栏和选区入口。品牌来源可由邻近文案、产品上下文或稳定配色补充。'
  },
  '5:10834': {
    label: '方案三 · 描边', title: '描边星芒',
    idea: '沿用四角星芒的外形，通过描边和内部留白减轻视觉重量。和实心版本相比，描边更接近一排线性工具的视觉密度。',
    entry: '适合与线性图标并列。缩小后要检查尖角和弧线的连续性，避免渐变亮部遮住细线。'
  }
};

function frameLink(id) {
  const url = new URL(pixsoPage);
  url.searchParams.set('item-id', id);
  return url.href;
}

function setTheme(theme) {
  root.dataset.theme = theme;
  themeChoices.forEach(button => button.setAttribute('aria-pressed', button.dataset.themeChoice === theme));
}
try {
  const saved = localStorage.getItem('deveco-entry-visual-theme');
  if (themeChoices.some(button => button.dataset.themeChoice === saved)) setTheme(saved);
} catch {
  // 本地文件禁止存储时，主题切换在当前页面内生效。
}
themeChoices.forEach(button => button.addEventListener('click', () => {
  setTheme(button.dataset.themeChoice);
  try {
    localStorage.setItem('deveco-entry-visual-theme', button.dataset.themeChoice);
  } catch {
    // 主题已经应用。
  }
}));
layoutChoices.forEach(button => button.addEventListener('click', () => {
  schemeGrid.dataset.layout = button.dataset.layout;
  layoutChoices.forEach(option => option.setAttribute('aria-pressed', option === button));
}));

function updateNavigation() {
  const section = location.hash || '#schemes';
  for (const link of navigation) {
    if (link.hash === section) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', updateNavigation);
updateNavigation();

for (const [index, source] of schemes.entries()) {
  const note = designNotes[source.nodeId];
  const glyph = source.markUrl || source.url;
  const fragment = schemeTemplate.content.cloneNode(true);
  fragment.querySelector('.scheme-label').textContent = note.label;
  fragment.querySelector('h3').textContent = note.title;
  fragment.querySelector('.scheme-idea').textContent = note.idea;
  fragment.querySelector('.scheme-entry').textContent = note.entry;
  fragment.querySelector('.scheme-source').href = frameLink(source.context.design);
  const logo = fragment.querySelector('.scheme-mark');
  logo.src = glyph;
  logo.alt = note.title + '原稿';
  fragment.querySelectorAll('.scheme-sizes img').forEach(image => { image.src = glyph; });
  fragment.querySelector('.scheme-try').setAttribute('aria-label', '试搭' + note.title);
  fragment.querySelector('.scheme-try').addEventListener('click', () => {
    schemePicker.value = String(index);
    updateStudio();
  });
  schemeGrid.append(fragment);
  const choice = document.createElement('option');
  choice.value = String(index);
  choice.textContent = note.label + ' · ' + note.title;
  schemePicker.append(choice);
}

function createEditor(scene, label) {
  const fragment = editorTemplate.content.cloneNode(true);
  const frame = fragment.querySelector('.editor-case');
  const surface = fragment.querySelector('.editor-surface');
  const viewport = fragment.querySelector('.editor-code');
  const selectionLayer = fragment.querySelector('.editor-selection-layer');
  const pre = fragment.querySelector('pre');
  const code = pre.querySelector('code');
  const tip = fragment.querySelector('.editor-tip');
  const tipLabel = fragment.querySelector('.tip-label');
  const status = fragment.querySelector('.editor-status');
  let timer;
  let selectedRange;
  let selectedLines;

  frame.dataset.scene = scene;
  fragment.querySelector('.editor-caption').textContent = label;
  tip.setAttribute('aria-label', label + ' · AI分析');

  function setPhase(phase) {
    surface.dataset.phase = phase;
    tip.setAttribute('aria-busy', phase === 'running');
    tipLabel.textContent = phase === 'running' ? '分析中' : 'AI分析';
    const message = {
      idle: '划选代码以显示 AI分析',
      selected: `已划选 ${selectedLines} 行 · 可点击 AI分析`,
      running: `正在分析 ${selectedLines} 行 · 演示`,
      result: `演示完成 · 已处理选中的 ${selectedLines} 行代码`
    };
    status.textContent = message[phase];
  }

  function drawSelection() {
    if (!selectedRange) return;
    const area = viewport.getBoundingClientRect();
    const codeArea = pre.getBoundingClientRect();
    const rectangles = [...selectedRange.getClientRects()]
      .filter(box => box.width > 0 && box.height > 0 && box.right > codeArea.left && box.left < codeArea.right);
    selectionLayer.replaceChildren(...rectangles.map(box => {
      const shape = document.createElement('span');
      const left = Math.max(box.left, codeArea.left);
      shape.style.left = `${left - area.left}px`;
      shape.style.top = `${box.top - area.top}px`;
      shape.style.width = `${Math.min(box.right, codeArea.right) - left}px`;
      shape.style.height = `${box.height}px`;
      return shape;
    }));
    if (rectangles.length) {
      const right = Math.max(...rectangles.map(box => box.right));
      const top = Math.min(...rectangles.map(box => box.top));
      viewport.style.setProperty('--tip-x', `${Math.max(7, Math.min(right - area.left + 8, area.width - 80))}px`);
      viewport.style.setProperty('--tip-y', `${Math.max(4, top - area.top - 26)}px`);
    }
  }

  function reset() {
    clearTimeout(timer);
    selectedRange = undefined;
    selectedLines = undefined;
    selectionLayer.replaceChildren();
    setPhase('idle');
  }

  function selectRange(range) {
    const text = range.toString().trim();
    if (!text) return;
    clearTimeout(timer);
    selectedRange = range.cloneRange();
    selectedLines = text.split('\n').length;
    drawSelection();
    setPhase('selected');
    if (!motionPreference.matches) {
      tip.animate([{ opacity: .3, transform: 'translateY(3px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 165, easing: 'ease-out' });
    }
  }

  function selectExample() {
    const range = document.createRange();
    range.selectNodeContents(code);
    selectRange(range);
  }

  function readSelection(event) {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) {
      if (event.type === 'pointerup') reset();
      return;
    }
    const range = selection.getRangeAt(0);
    if (code.contains(range.startContainer) && code.contains(range.endContainer)) selectRange(range);
  }

  function analyze() {
    if (!selectedRange || surface.dataset.phase === 'running') return;
    clearTimeout(timer);
    setPhase('running');
    timer = setTimeout(() => setPhase('result'), 1850);
  }
  function play() {
    reset();
    timer = setTimeout(() => {
      selectExample();
      timer = setTimeout(analyze, 440);
    }, 145);
  }
  fragment.querySelector('.editor-select').addEventListener('click', selectExample);
  pre.addEventListener('pointerup', readSelection);
  pre.addEventListener('keyup', event => { if (event.shiftKey) readSelection(event); });
  pre.addEventListener('scroll', drawSelection, { passive: true });
  surface.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const selection = window.getSelection();
    if (selection && code.contains(selection.anchorNode)) selection.removeAllRanges();
    reset();
    pre.focus();
  });
  tip.addEventListener('click', analyze);
  new ResizeObserver(drawSelection).observe(viewport);
  document.querySelector('#editor-pair').append(fragment);
  return { play, reset };
}

const editors = [createEditor('light','浅色编辑器'), createEditor('dark','深色编辑器')];
let previewTimer;

function updateStudio() {
  const source = schemes[Number(schemePicker.value)];
  const note = designNotes[source.nodeId];
  const paint = studioForm.elements.paint.value;
  const material = studioForm.elements.material.value;
  studio.dataset.paint = paint;
  studio.dataset.material = material;
  studio.dataset.flow = flowSetting.checked ? 'on' : 'off';
  studio.dataset.breathe = breatheSetting.checked ? 'on' : 'off';
  studio.dataset.tipOutline = Boolean(source.context.outlinedTip);
  studio.style.setProperty('--studio-logo', `url(${JSON.stringify(source.markUrl || source.url)})`);
  studio.style.setProperty('--paint-solid', soloColor.value);
  studio.style.setProperty('--paint-a', paint === 'solid' ? soloColor.value : gradientStart.value);
  studio.style.setProperty('--paint-b', paint === 'solid' ? soloColor.value : gradientEnd.value);
  studio.style.setProperty('--paint-angle', gradientAngle.value + 'deg');
  document.querySelector('#solid-settings').hidden = paint !== 'solid';
  document.querySelector('#gradient-settings').hidden = paint !== 'gradient';
  const presetIndex = paint === 'gradient' ? gradientPresets.findIndex(preset =>
    preset.start === gradientStart.value && preset.end === gradientEnd.value && preset.angle === gradientAngle.value) : -1;
  presetControls.forEach((button, index) => button.setAttribute('aria-pressed', index === presetIndex));
  for (const input of [soloColor, gradientStart, gradientEnd]) {
    input.nextElementSibling.value = input.value.toUpperCase();
  }

  document.querySelector('#preview-name').textContent = note.title;
  document.querySelector('#preview-summary').textContent = [
    gradientPresets[presetIndex]?.name ?? { original: '原稿色', solid: '单色', gradient: '自定义渐变' }[paint],
    materialNames[material],
    ...[flowSetting.checked && '描边流光', breatheSetting.checked && '图标呼吸'].filter(Boolean)
  ].join(' · ');
  const context = source.context;
  const contextLink = document.querySelector('#context-link');
  contextLink.href = frameLink(context.board);
  contextLink.textContent = ['','方案一','方案二','方案三'][context.number] + '实际效果画板';
  const contextNote = document.querySelector('#context-note');
  contextNote.textContent = context.note || '';
  contextNote.hidden = !context.note;
}

studioForm.addEventListener('input', updateStudio);
document.querySelectorAll('[data-recipe]').forEach(link => {
  link.addEventListener('click', () => {
    const mixed = link.dataset.recipe === 'mixed';
    studioForm.elements.paint.value = mixed ? 'gradient' : 'solid';
    if (!mixed) studioForm.elements.material.value = 'flat';
    flowSetting.checked = mixed;
    breatheSetting.checked = false;
    updateStudio();
  });
});
document.querySelector('#play-studio').addEventListener('click', () => {
  clearTimeout(previewTimer);
  studio.dataset.playing = 'true';
  editors.forEach(editor => editor.play());
  previewTimer = setTimeout(() => { studio.dataset.playing = 'false'; }, 2500);
});
document.querySelector('#studio-reset').addEventListener('click', () => {
  const selected = schemePicker.value;
  studioForm.reset();
  schemePicker.value = selected;
  clearTimeout(previewTimer);
  studio.dataset.playing = 'false';
  document.querySelector('#gradient-settings').open = false;
  editors.forEach(editor => editor.reset());
  updateStudio();
});
updateStudio();
