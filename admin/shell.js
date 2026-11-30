// Sidebar + top bar + shared dialogs for every admin page.
// Usage: <body data-page="dashboard" data-title="ዳሽቦርድ"> <div class="main">…</div>
//        <script src="data.js"></script><script src="shell.js"></script>
(function () {
  const page = document.body.dataset.page, title = document.body.dataset.title || '';
  const waiting = window.UNIT ? UNIT.waiting().length : '';
  const NAV = [
    ['ዋና', [
      ['dashboard', 'space_dashboard', 'ዳሽቦርድ', 'index.html'],
      ['reports', 'description', 'ሪፖርቶች', 'reports.html', waiting],
      ['periods', 'date_range', 'ማጠቃለያዎች', 'summaries.html'],
    ]],
    ['ማስተባበሪያ', [
      ['people', 'groups', 'ግቢ ጉባኤያት እና አስተባባሪዎች', 'people.html'],
      ['messages', 'campaign', 'መልእክቶች', 'messages.html'],
    ]],
    ['ሌሎች', [
      ['activity', 'history', 'የእኔ እንቅስቃሴ', 'activity.html'],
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
      <a href="login.html" class="ibtn" style="margin-left:auto;width:34px;height:34px;border:0" title="ውጣ" aria-label="ውጣ"><span class="ms" style="font-size:19px;color:var(--text-2)">logout</span></a></div>`;
  document.body.prepend(side);

  const unread = localStorage.getItem('adm-read') !== '1';
  const main = document.querySelector('.main');
  const top = document.createElement('header');
  top.className = 'top';
  top.innerHTML = `
    <button class="ibtn menu-btn" type="button" aria-label="ማውጫ"><span class="ms">menu</span></button>
    <div class="min-w-0">${document.body.dataset.crumb ? `<div class="crumb">${document.body.dataset.crumb}</div>` : ''}<h1>${title}</h1></div>
    <div class="sp"></div>
    <form class="search" action="reports.html"><span class="ms" style="font-size:20px">search</span><input name="q" placeholder="ግቢ ጉባኤ ወይም አስተባባሪ ፈልግ…"></form>
    <a href="notifications.html" class="ibtn" aria-label="ማሳወቂያዎች"><span class="ms">notifications</span>${unread ? '<span class="dot"></span>' : ''}</a>`;
  main.prepend(top);
  top.querySelector('.menu-btn').onclick = e => { e.stopPropagation(); document.body.classList.toggle('nav-open'); };
  document.addEventListener('click', e => { if (document.body.classList.contains('nav-open') && !side.contains(e.target)) document.body.classList.remove('nav-open'); });
  addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 4));

  // ---- toast + dialogs ----
  window.toast = msg => {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.append(t); }
    t.innerHTML = `<span class="ms fill" style="font-size:18px;color:#A9C4EC">check_circle</span>${msg}`;
    t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
  };
  if (!document.querySelector('.scrim')) { const s = document.createElement('div'); s.className = 'scrim'; s.onclick = () => closeDialog(); document.body.append(s); }
  window.openDialog = id => { document.getElementById(id).classList.add('open'); document.querySelector('.scrim').classList.add('open'); };
  window.closeDialog = () => { document.querySelectorAll('.dialog.open').forEach(d => d.classList.remove('open')); document.querySelector('.scrim')?.classList.remove('open'); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDialog(); });

  // ---- one export dialog for every page (SRS: exports show period and scope) ----
  const ex = document.createElement('div');
  ex.className = 'dialog'; ex.id = 'exportDlg'; ex.setAttribute('role', 'dialog');
  const weeks = window.UNIT ? UNIT.WEEKS.slice(1).map(w => `<option>${w.label}, 2019</option>`).join('') : '';
  ex.innerHTML = `<div class="flex items-center justify-between"><h3>ሪፖርት አውጣ</h3><button class="x" onclick="closeDialog()" aria-label="ዝጋ"><span class="ms" style="font-size:19px">close</span></button></div>
    <p class="m-0 mt-1 t2 text-[13px]">የጸደቁ ሪፖርቶች ብቻ በይፋዊ ድምሩ ውስጥ ይካተታሉ። ፋይሉ ጊዜውን እና ማስተባበሪያውን ያሳያል።</p>
    <div class="flex flex-col gap-4 mt-4">
      <div><span class="label">ጊዜ</span><div class="flex flex-wrap gap-2" data-pick><button class="chip on">ሳምንት</button><button class="chip">ወር</button><button class="chip">ሩብ ዓመት</button><button class="chip">ዓመት</button></div></div>
      <div><span class="label">የትኛው</span><select class="input">${weeks}</select></div>
      <div><span class="label">ግቢ ጉባኤ</span><select class="input"><option>ሁሉም (10)</option>${window.UNIT ? UNIT.GG.map(g => `<option>${g[1]}</option>`).join('') : ''}</select></div>
      <div><span class="label">ቅርጸት</span><div class="grid grid-cols-2 gap-2" data-pick>
        <button class="btn btn-line on"><span class="ms">picture_as_pdf</span>PDF</button><button class="btn btn-line"><span class="ms">table_view</span>Excel</button></div></div>
    </div>
    <button class="btn btn-primary w-full mt-5" onclick="closeDialog();toast('ፋይሉ እየተዘጋጀ ነው…')"><span class="ms">download</span>አውርድ</button>`;
  document.body.append(ex);
  ex.querySelectorAll('[data-pick]').forEach(g => g.onclick = e => { const b = e.target.closest('button'); if (!b) return;
    g.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); if (x.classList.contains('btn')) { x.style.borderColor = x === b ? 'var(--primary)' : ''; x.style.color = x === b ? 'var(--primary)' : ''; } }); });
  ex.querySelector('.btn-line.on').style.cssText = 'border-color:var(--primary);color:var(--primary)';
  window.openExport = () => openDialog('exportDlg');
})();
