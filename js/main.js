{
  const WA = '918074494631';

  // Mobile menu
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });

  // Footer year
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Contact form: builds a WhatsApp message (a static site has no server to receive forms)
  const form = document.getElementById('msgForm');
  const out = document.getElementById('sendLink');
  const link = document.getElementById('sendA');
  const val = id => document.getElementById(id).value.trim();
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('fName');
    if (!name.value.trim()) { name.focus(); name.setAttribute('aria-invalid', 'true'); return; }
    name.removeAttribute('aria-invalid');
    const lines = [
      'Hello Pushpa Viharam,',
      'Name: ' + val('fName'),
      val('fPhone') && 'Phone: ' + val('fPhone'),
      'Interested in: ' + val('fTopic'),
      val('fArea') && 'Area: ' + val('fArea'),
      val('fMsg') && 'Message: ' + val('fMsg')
    ].filter(Boolean);
    link.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
    out.classList.add('show');
    link.focus();
  });
}
