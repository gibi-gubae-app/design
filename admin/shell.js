// Sidebar + top bar shared by every admin page.
// Usage: <body data-page="dashboard" data-title="ዳሽቦርድ"> … <div id="content">…</div> <script src="shell.js"></script>
(function () {
  const page = document.body.dataset.page, title = document.body.dataset.title || '';
  const NAV = [
    ['ዋና', [
      ['dashboard', 'space_dashboard', 'ዳሽቦርድ', 'index.html'],
      ['reports', 'description', 'ሪፖርቶች', 'reports.html', 7],
      ['periods', 'date_range', 'ማጠቃለያዎች', 'summaries.html'],
    ]],
    ['ማስተባበሪያ', [
      ['people', 'groups', 'ግቢ ጉባኤያት እና አስተባባሪዎች', 'people.html'],
      ['messages', 'campaign', 'መልእክቶች', 'messages.html'],
    ]],
    ['ሌሎች', [
      ['settings', 'settings', 'መገለጫ እና ቅንብሮች', 'settings.html'],
    ]],
  ];
  const side = document.createElement('aside');
  side.className = 'side';
  side.innerHTML = `
    <div class="brand"><img src="../assets/logo-round.png" alt=""><div><b>ግቢ ጉባኤ</b><small>ሳምንታዊ ሪፖርት · አስተዳደር</small></div></div>
    <div class="unit-chip"><span class="ms">hub</span><div><b style="display:block;font-size:13px">ሳሊተምህረት ማስተባበሪያ</b>10 ግቢ ጉባኤያት</div></div>
    <nav class="nav">${NAV.map(([sec, items]) => `<div class="sec">${sec}</div>` + items.map(([id, ic, label, href, cnt]) =>
      `<a href="${href}" class="${id === page ? 'on' : ''}"><span class="ms">${ic}</span>${label}${cnt ? `<span class="cnt">${cnt}</span>` : ''}</a>`).join('')).join('')}</nav>
    <div class="me"><span class="avatar"><span class="ms">person</span></span><div class="min-w-0"><b>መ/ር ተስፋዬ አበበ</b><small>የማስተባበሪያ ኃላፊ</small></div>
      <a href="../login.html" class="ibtn" style="margin-left:auto;width:34px;height:34px;border:0" title="ውጣ" aria-label="ውጣ"><span class="ms" style="font-size:19px;color:var(--text-2)">logout</span></a></div>`;
  document.body.prepend(side);

  const main = document.querySelector('.main');
  const top = document.createElement('header');
  top.className = 'top';
  top.innerHTML = `
    <button class="ibtn menu-btn" type="button" aria-label="ማውጫ"><span class="ms">menu</span></button>
    <div class="min-w-0">${document.body.dataset.crumb ? `<div class="crumb">${document.body.dataset.crumb}</div>` : ''}<h1>${title}</h1></div>
    <div class="sp"></div>
    <label class="search"><span class="ms" style="font-size:20px">search</span><input placeholder="ግቢ ጉባኤ ወይም አስተባባሪ ፈልግ…"></label>
    <a href="notifications.html" class="ibtn" aria-label="ማሳወቂያዎች"><span class="ms">notifications</span><span class="dot"></span></a>`;
  main.prepend(top);
  top.querySelector('.menu-btn').onclick = e => { e.stopPropagation(); document.body.classList.toggle('nav-open'); };
  document.addEventListener('click', e => { if (document.body.classList.contains('nav-open') && !side.contains(e.target)) document.body.classList.remove('nav-open'); });
  addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 4));

  // small helpers for pages
  window.toast = msg => {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.append(t); }
    t.innerHTML = `<span class="ms fill" style="font-size:18px;color:#8FD3A8">check_circle</span>${msg}`;
    t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2400);
  };
  window.openDialog = id => { document.getElementById(id).classList.add('open'); document.querySelector('.scrim').classList.add('open'); };
  window.closeDialog = () => { document.querySelectorAll('.dialog.open').forEach(d => d.classList.remove('open')); document.querySelector('.scrim')?.classList.remove('open'); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDialog(); });
})();
