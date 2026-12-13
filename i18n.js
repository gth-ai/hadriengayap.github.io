// Read the theme before the first paint. Storage may be blocked by the browser.
const root = document.documentElement;
function preference(key, fallback) {
  try {
    return localStorage.getItem('portfolio-' + key) || fallback;
  } catch {
    return fallback;
  }
}

function remember(key, value) {
  try {
    localStorage.setItem('portfolio-' + key, value);
  } catch {
    // The controls still work for the current page.
  }
}

root.classList.add('js');
root.dataset.theme = preference('theme', 'light');

function initPreferences() {
  const theme = document.querySelector('.theme');
  const languages = document.querySelectorAll('.languages button');
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
    remember('theme', root.dataset.theme);
  });

  // The original French copy and its English equivalent live together in HTML.
  const translations = [];
  for (const [suffix, attribute] of [
    ['', null],
    ['-label', 'aria-label'],
    ['-placeholder', 'placeholder'],
    ['-content', 'content'],
  ]) {
    const key = 'data-en' + suffix;
    for (const element of document.querySelectorAll('[' + key + ']')) {
      const fr = attribute ? element.getAttribute(attribute) : element.textContent;
      const en = element.getAttribute(key);
      translations.push((lang) => {
        const value = lang === 'en' ? en : fr;
        if (attribute) element.setAttribute(attribute, value);
        else element.textContent = value;
      });
    }
  }

  function translate(lang) {
    root.lang = lang;
    translations.forEach((apply) => apply(lang));
    languages.forEach((button) => button.setAttribute('aria-pressed', button.lang === lang));
    document.dispatchEvent(new Event('languagechange'));
  }

  languages.forEach((button) =>
    button.addEventListener('click', () => {
      remember('lang', button.lang);
      translate(button.lang);
    }),
  );
  const detected = navigator.language.startsWith('fr') ? 'fr' : 'en';
  translate(preference('lang', detected) === 'en' ? 'en' : 'fr');
}
