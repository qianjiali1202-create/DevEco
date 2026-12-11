const cases = window.atlasCases;
const surfaceNames = { selection: '选区浮钮', workspace: '工作区入口', area: '图上定位' };
const caseGrid = document.querySelector('#case-grid');
const search = document.querySelector('#case-search');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#no-results');
const filters = [...document.querySelectorAll('[data-filter]')];
const navigation = [...document.querySelectorAll('.nav a')];
const detail = document.querySelector('#case-dialog');
const detailBody = document.querySelector('#detail-body');
const closeButton = detail.querySelector('.close-button');

let filter = 'all';
let returnTo = '#cases';
let activeCase = '';

function renderCards() {
  const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const visible = cases.filter(item => {
    const searchable = [
      item.product, item.feature, item.cue, item.use, item.route,
      surfaceNames[item.surface], item.visual, item.interaction, item.perception
    ].join(' ').toLowerCase();
    return (filter === 'all' || item.surface === filter) && words.every(word => searchable.includes(word));
  });
  caseGrid.innerHTML = visible.map(item => `
    <a class="case-card" href="#case-${item.id}" aria-label="${item.product}，${item.feature}，查看案例">
      <div class="case-image" data-id="${item.id}"><img loading="lazy" src="assets/${item.id}.jpg" alt="${item.alt}"></div>
      <div class="case-body">
        <div class="case-meta"><strong>${item.product}</strong><span class="badge">${surfaceNames[item.surface]}</span></div>
        <h3>${item.feature}</h3><p>${item.cue}</p><span class="card-link">查看分析</span>
      </div>
    </a>`).join('');
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === filter));
  count.textContent = `${visible.length} 个案例`;
  empty.hidden = visible.length > 0;
}

function renderDetail(item) {
  const zoomStates = item.id === 'zoom' ? `
    <div class="zoom-states">
      <span><img src="assets/zoom-off.png" alt="">未启用</span>
      <span><img src="assets/zoom-on.png" alt="">已启用</span>
    </div>` : '';
  detailBody.innerHTML = `
    <header><span class="detail-product">${item.product}</span><span class="badge">${surfaceNames[item.surface]}</span>
    <h2 id="detail-title" class="detail-title">${item.feature}</h2><p class="detail-use">${item.use}</p></header>
    <figure class="detail-image">
      ${zoomStates}<img src="assets/${item.id}.jpg" alt="${item.alt}">
      <figcaption><strong>${item.cue}</strong><span>${item.evidence}</span></figcaption>
    </figure>
    <p class="route">${item.route}</p>
    <dl class="detail-lenses">
      <div><dt>视觉 · 看到了什么</dt><dd>${item.visual}</dd></div>
      <div><dt>交互 · 从哪里进入</dt><dd>${item.interaction}</dd></div>
      <div><dt>用户感知 · 待验证</dt><dd>${item.perception}</dd></div>
    </dl>
    <p class="detail-test"><strong>如何验证</strong>　${item.test}</p>
    <div class="detail-sources"><strong>来源</strong><ul>${item.links.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a></li>`).join('')}</ul></div>`;
}

function markNavigation(hash) {
  navigation.forEach(link => {
    if (link.hash === hash) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function navigate() {
  const hash = location.hash || '#overview';
  const item = cases.find(entry => hash === `#case-${entry.id}`);
  if (item) {
    if (item.id !== activeCase) {
      activeCase = item.id;
      renderDetail(item);
      if (!detail.open) detail.showModal();
      detail.scrollTop = 0;
      closeButton.focus();
    }
    return;
  }
  activeCase = '';
  if (detail.open) detail.close();
  const target = document.getElementById(hash.slice(1));
  markNavigation(target?.closest('.section') ? `#${target.closest('.section').id}` : hash);
}

function closeDetail() {
  if (location.hash.startsWith('#case-')) {
    history.replaceState(null, '', returnTo);
  }
  navigate();
}

filters.forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  renderCards();
}));
search.addEventListener('input', renderCards);
document.querySelector('#reset-filters').addEventListener('click', () => {
  filter = 'all';
  search.value = '';
  renderCards();
  search.focus();
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#case-"]');
  if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    const current = location.hash;
    if (link.closest('.case-grid')) {
      returnTo = '#cases';
    } else {
      const section = link.closest('.section');
      returnTo = section ? `#${section.id}` : current || '#overview';
    }
  }
});
closeButton.addEventListener('click', closeDetail);
detail.addEventListener('cancel', event => {
  event.preventDefault();
  closeDetail();
});
document.querySelector('.back-to-cases').addEventListener('click', event => {
  event.preventDefault();
  returnTo = '#cases';
  closeDetail();
  document.querySelector('#cases').scrollIntoView();
});
window.addEventListener('hashchange', navigate);

const sections = navigation.map(link => document.querySelector(link.hash));
let activeOnScroll = false;
window.addEventListener('scroll', () => {
  if (activeOnScroll) return;
  activeOnScroll = true;
  requestAnimationFrame(() => {
    activeOnScroll = false;
    if (detail.open) return;
    const current = sections.findLast(section => section.getBoundingClientRect().top <= 155) ?? sections[0];
    markNavigation(`#${current.id}`);
  });
}, { passive: true });

renderCards();
navigate();
