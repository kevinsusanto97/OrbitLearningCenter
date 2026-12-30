/* Orbit site shell helpers: table labels on phones, copy buttons, nav highlight. */
{
  const label = () => {
    for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
      let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan;
      c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
    }
  };
  label();

  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  let tt;
  const say = m => { toast.textContent = m; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 1800); };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const src = b.dataset.copy.startsWith('#') ? document.querySelector(b.dataset.copy) : null;
    const text = src ? (src.tagName === 'TEMPLATE' ? src.innerHTML.trim() : src.outerHTML) : b.dataset.copy;
    navigator.clipboard.writeText(text).then(() => say('Disalin'), () => say('Tidak bisa menyalin di sini'));
  });

  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const secs = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  if (secs.length && 'IntersectionObserver' in window) {
    const navObs = new IntersectionObserver(es => {
      for (const en of es) if (en.isIntersecting) {
        links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
      }
    }, { rootMargin: '-80px 0px -70% 0px' });
    secs.forEach(s => navObs.observe(s));
  }
}
