initPreferences();

function initMenu() {
  const header = document.querySelector('.site-header');
  const menu = header.querySelector('.menu');
  const nav = header.querySelector('nav');
  function show(open) {
    menu.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
    if (open) nav.firstElementChild.focus();
  }
  menu.addEventListener('click', () => show(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', () => show(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      show(false);
      menu.focus();
    }
  });
  for (const event of ['click', 'focusin']) {
    document.addEventListener(event, (e) => {
      if (!header.contains(e.target)) show(false);
    });
  }
  matchMedia('(min-width: 901px)').addEventListener('change', () => show(false));
}

function initProjectsNav() {
  const projects = document.querySelector('#projects');
  if (!projects) return;
  const home = document.querySelector('nav [aria-current]');
  const link = document.querySelector('nav [href="#projects"]');
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        home.removeAttribute('aria-current');
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
        home.setAttribute('aria-current', 'page');
      }
    },
    { rootMargin: '0px 0px -24% 0px' },
  ).observe(projects);
}

function initPublications() {
  const form = document.querySelector('.filters');
  if (!form) return;
  const articles = [...document.querySelectorAll('#publications-container article')];
  const buttons = [...form.querySelectorAll('[data-type]')];
  const input = form.querySelector('input');
  const year = form.querySelector('#filter-year');
  const format = form.querySelector('#filter-presentation');
  const empty = document.querySelector('.empty');
  const output = form.querySelector('output');
  const reset = form.querySelector('[type="reset"]');
  const normalize = (text) =>
    text
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const years = [...new Set(articles.map((item) => item.dataset.year))].sort().reverse();
  years.forEach((value) => year.add(new Option(value, value)));
  let type = 'all';

  for (const button of buttons) {
    const value = button.dataset.type;
    button.querySelector('.count').textContent = articles.filter(
      (item) => value === 'all' || item.dataset.type === value,
    ).length;
    button.addEventListener('click', () => {
      type = value;
      if (type !== 'all' && type !== 'conference') format.value = '';
      filter();
    });
  }

  function filter() {
    const terms = normalize(input.value).split(' ');
    format.disabled = type !== 'all' && type !== 'conference';
    buttons.forEach((button) => button.setAttribute('aria-pressed', button.dataset.type === type));
    let count = 0;
    for (const item of articles) {
      const data = item.dataset;
      const text = normalize(item.textContent);
      item.hidden =
        (type !== 'all' && type !== data.type) ||
        (year.value && year.value !== data.year) ||
        (format.value && format.value !== data.format) ||
        !terms.every((term) => text.includes(term));
      if (!item.hidden) count++;
    }
    const label = root.lang === 'fr' ? 'résultat' : 'result';
    output.value = count + ' ' + label + (count === 1 ? '' : 's');
    empty.hidden = count !== 0;
    reset.hidden = type === 'all' && !year.value && !format.value && !input.value;
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('input', filter);
  form.addEventListener('reset', () => {
    type = 'all';
    queueMicrotask(filter);
    input.focus();
  });
  document.addEventListener('languagechange', filter);
  form.hidden = false;
  filter();
}

function initContact() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const recipient = document.querySelector('#contact .email').href;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const body = fields.get('message') + '\r\n\r\n' + fields.get('name') + '\r\n' + fields.get('email');
    const subject = encodeURIComponent(fields.get('subject'));
    window.location.href = recipient + '?subject=' + subject + '&body=' + encodeURIComponent(body);
  });
  form.hidden = false;
}

// A static field of points behind the portrait, drawn only when its size changes.
function initWave() {
  const canvas = document.querySelector('.wave');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  function draw() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const scale = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = w * scale;
    canvas.height = h * scale;
    ctx.scale(scale, scale);
    ctx.fillStyle = '#497dff';
    const rows = 48;
    for (let row = 0; row < rows; row++) {
      const v = row / rows;
      for (let x = 0; x < w; x += 6) {
        const u = x / w;
        const bend = Math.sin(u * 8 + v * 2.8);
        const y = h * (0.39 + 0.235 * bend + 0.27 * v + 0.076 * Math.cos(u * 13 - v * 2));
        ctx.globalAlpha = (0.23 + 0.45 * v) * Math.min(1, u * 3);
        ctx.beginPath();
        ctx.arc(x + v * 38, y, 0.66 + 0.5 * v, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  new ResizeObserver(draw).observe(canvas);
}

initMenu();
initProjectsNav();
initPublications();
initContact();
initWave();
