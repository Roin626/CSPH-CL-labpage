const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const jobTabs = [...document.querySelectorAll('.job-tab')];
const jobPanels = [...document.querySelectorAll('.job-panel')];
const drawerQuery = window.matchMedia('(max-width: 780px)');

function updateHeader() {
  header?.classList.toggle('is-scrolled', window.scrollY > 18);
}

function closeMenu() {
  document.body.classList.remove('menu-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}

menuButton?.addEventListener('click', () => {
  const nextState = !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', nextState);
  menuButton.setAttribute('aria-expanded', String(nextState));
});

nav?.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

function syncPanelVisibility() {
  const drawer = drawerQuery.matches;
  jobPanels.forEach((panel) => {
    panel.hidden = drawer ? false : !panel.classList.contains('is-active');
  });
}

function scrollByInstantly(delta) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollBy(0, delta);
  root.style.scrollBehavior = previous;
}

function activateJob(tab, moveFocus = false) {
  const job = tab.dataset.job;
  const drawer = drawerQuery.matches;
  const nextPanel = jobPanels.find((panel) => panel.id === `panel-${job}`);
  const previousPanel = jobPanels.find((panel) => panel !== nextPanel && panel.classList.contains('is-active'));
  const anchorTop = drawer ? tab.getBoundingClientRect().top : null;

  // 手机端：上一张已展开的卡片先立即收起，再补偿滚动，
  // 避免下方被点按的卡片位置突然跳动。
  if (drawer && previousPanel) {
    previousPanel.style.transition = 'none';
    previousPanel.classList.remove('is-active');
    previousPanel.getBoundingClientRect();
    previousPanel.style.transition = '';
  }

  jobTabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });

  jobPanels.forEach((panel) => {
    const active = panel === nextPanel;
    panel.classList.toggle('is-active', active);
    if (!drawer) panel.hidden = !active;
  });

  if (drawer) {
    syncPanelVisibility();
    if (anchorTop !== null) {
      const shift = tab.getBoundingClientRect().top - anchorTop;
      if (Math.abs(shift) > 0.5) scrollByInstantly(shift);
    }
  }

  if (moveFocus) tab.focus();
}

jobTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateJob(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = jobTabs.length - 1;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % jobTabs.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + jobTabs.length) % jobTabs.length;
    activateJob(jobTabs[nextIndex], true);
  });
});

syncPanelVisibility();
if (typeof drawerQuery.addEventListener === 'function') {
  drawerQuery.addEventListener('change', syncPanelVisibility);
} else if (typeof drawerQuery.addListener === 'function') {
  drawerQuery.addListener(syncPanelVisibility);
}

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const label = button.textContent;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = '已复制';
    } catch {
      button.textContent = '请手动复制';
    }
    window.setTimeout(() => { button.textContent = label; }, 1800);
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
