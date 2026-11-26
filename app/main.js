// Router and interactions for Statbook USA. Hash routes only, no network:
// #/ is the overview, #/population, #/economy, #/labour, #/prices,
// #/health, #/states and #/sources are the sections. State kept here is
// the year in focus, the chart type, and the states page's search, filter,
// sort and selection — all of it local, all of it reflected in the page.

import { PAGES, NAV } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

const state = {
  year: 2024,
  chart: 'line',
  q: '',
  region: 'All',
  sort: 'pop',
  selected: null,
};

function route() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0];
  return PAGES[path] ? path : '/';
}

function render() {
  const path = route();
  nav.innerHTML = NAV.map(([p, label]) => `<a href="#${p}" class="${p === path ? 'on' : ''}" ${p === path ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  app.innerHTML = PAGES[path](state);
  document.title = `Statbook USA — ${NAV.find(([p]) => p === path)[1]}`;
  window.scrollTo(0, 0);
}

function rerender() {
  render();
  const search = document.getElementById('state-search');
  if (search) {
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
  }
}

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'year') {
    state.year = Number(el.dataset.year);
    render();
  } else if (action === 'chart') {
    state.chart = el.dataset.chart;
    render();
  } else if (action === 'sort') {
    state.sort = el.dataset.sort;
    render();
  } else if (action === 'pick-state') {
    state.selected = el.dataset.state;
    render();
  } else if (action === 'clear-state') {
    state.selected = null;
    render();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  const el = event.target.closest('[data-action="pick-state"]');
  if (el) {
    state.selected = el.dataset.state;
    render();
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'state-search') {
    state.q = event.target.value;
    rerender();
  }
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'region-select') {
    state.region = event.target.value;
    render();
  }
});

window.addEventListener('hashchange', render);
render();
