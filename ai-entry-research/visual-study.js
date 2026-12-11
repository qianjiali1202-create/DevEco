const visualLab = document.querySelector('.lab-layout');
const labControls = visualLab.querySelector('.lab-controls');
const labGlyphs = visualLab.querySelectorAll('.lab-tip use');
const labReplay = document.querySelector('#lab-replay');
const labFeedback = document.querySelector('#lab-feedback');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const video = document.querySelector('#motion video');

const treatments = {
  still: { button: '播放直接出现', feedback: '框选完成，TIP 直接显示。' },
  enter: { button: '播放选区浮现', feedback: '框选完成，TIP 短暂淡入并向上移动 3 px。' },
  confirm: { button: '播放点击确认', feedback: '点击入口，边缘高亮一次，TIP 保持原位。' }
};

let playbackTimer;
let removeFeedbackTimer;

function resetPreview() {
  clearTimeout(playbackTimer);
  clearTimeout(removeFeedbackTimer);
  visualLab.classList.remove('is-awaiting-selection', 'is-replaying');
}

labControls.addEventListener('change', event => {
  const control = event.target;
  if (!control.matches('input[type="radio"]')) return;
  resetPreview();
  visualLab.dataset[control.name] = control.value;
  if (control.name === 'shape') {
    labGlyphs.forEach(glyph => glyph.setAttribute('href', `#lab-glyph-${control.value}`));
  }
  if (control.name === 'motion') {
    labReplay.textContent = treatments[control.value].button;
  }
  labFeedback.textContent = '两个主题已同步更新。';
});

labReplay.addEventListener('click', () => {
  resetPreview();
  const mode = visualLab.dataset.motion;

  function showFeedback() {
    visualLab.classList.remove('is-awaiting-selection');
    visualLab.classList.add('is-replaying');
    labFeedback.textContent = reducedMotion.matches
      ? (mode === 'confirm' ? '入口已接收点击。' : '框选完成，TIP 已显示。')
      : treatments[mode].feedback;
    removeFeedbackTimer = setTimeout(() => visualLab.classList.remove('is-replaying'), 300);
  }

  if (reducedMotion.matches) {
    showFeedback();
  } else if (mode === 'confirm') {
    playbackTimer = setTimeout(showFeedback, 32);
  } else {
    visualLab.classList.add('is-awaiting-selection');
    playbackTimer = setTimeout(showFeedback, 140);
  }
});

document.querySelectorAll('[data-video-start]').forEach(link => {
  link.addEventListener('click', () => {
    const start = Number(link.dataset.videoStart);
    video.currentTime = start;
  });
});
