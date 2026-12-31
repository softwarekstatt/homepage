// Läuft im <head>, damit Sprache und ausgeblendete Projekte schon vor dem ersten Bild stimmen.
{
  const root = document.documentElement;
  const read = () => { try { return localStorage.getItem('lang'); } catch { return null; } };

  const setLang = (lang) => {
    root.lang = lang;
    document.title = root.dataset[lang === 'en' ? 'titleEn' : 'titleDe'];
    for (const b of document.querySelectorAll('.lang button')) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    }
  };

  const hidden = Object.keys(PROJEKTE).filter((id) => !PROJEKTE[id]);
  if (hidden.includes(root.dataset.page)) location.replace('../index.html');

  const rules = hidden.map((id) => `[data-project="${id}"]`);
  if (hidden.length === Object.keys(PROJEKTE).length) rules.push('[data-projects]');
  if (rules.length) {
    const style = document.createElement('style');
    style.textContent = `${rules.join(',')}{display:none!important}`;
    document.head.append(style);
  }

  const lang = read() === 'en' ? 'en' : 'de';
  root.lang = lang;
  document.addEventListener('DOMContentLoaded', () => {
    setLang(lang);
    for (const b of document.querySelectorAll('.lang button')) {
      b.addEventListener('click', () => {
        setLang(b.dataset.lang);
        try { localStorage.setItem('lang', b.dataset.lang); } catch { /* ohne Speicher gilt die Wahl nur für diese Seite */ }
      });
    }
  });
}
