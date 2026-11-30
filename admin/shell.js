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
  // PDF → opens export.html (A4 page like the paper form, "print / save as PDF"); Excel → downloads a .csv that Excel opens.
  const ex = document.createElement('div');
  ex.className = 'dialog'; ex.id = 'exportDlg'; ex.setAttribute('role', 'dialog');
  const U = window.UNIT;
  const OPTS = U ? {
    week: U.WEEKS.map(w => [w.key, w.label + ', 2019' + (w.key === U.WEEKS[0].key ? ' (በሂደት ላይ)' : '')]),
    month: [['m2', 'ጥቅምት 2019'], ['m3', 'ኅዳር 2019 (እስካሁን)']],
    quarter: [['q1', '1ኛ ሩብ ዓመት 2019 (መስከረም – ኅዳር, እስካሁን)']],
    year: [['y2019', '2019 ዓ.ም (እስካሁን)']],
  } : {};
  ex.innerHTML = `<div class="flex items-center justify-between"><h3>ሪፖርት አውጣ</h3><button class="x" onclick="closeDialog()" aria-label="ዝጋ"><span class="ms" style="font-size:19px">close</span></button></div>
    <p class="m-0 mt-1 t2 text-[13px] leading-relaxed">ለማተም፣ ለጽ/ቤት ለመላክ ወይም ለማስቀመጥ የሚሆን ፋይል። የጸደቁ ሪፖርቶች ብቻ በድምሩ ይቆጠራሉ።</p>
    <div class="flex flex-col gap-4 mt-4">
      <div><span class="label">ጊዜ</span><div class="flex flex-wrap gap-2" id="exKind"><button class="chip on" data-k="week">ሳምንት</button><button class="chip" data-k="month">ወር</button><button class="chip" data-k="quarter">ሩብ ዓመት</button><button class="chip" data-k="year">ዓመት</button></div></div>
      <div><span class="label">የትኛው</span><select class="input" id="exPer"></select></div>
      <div><span class="label">ግቢ ጉባኤ</span><select class="input" id="exG"><option value="all">ሁሉም (10)</option>${U ? U.GG.map(g => `<option value="${g[0]}">${g[1]}</option>`).join('') : ''}</select></div>
      <div><span class="label">ቅርጸት</span><div class="grid grid-cols-2 gap-2" id="exFmt">
        <button class="btn btn-line on" data-f="pdf" style="border-color:var(--primary);color:var(--primary);height:auto;padding:10px;flex-direction:column;gap:2px"><span class="ms">picture_as_pdf</span>PDF<small class="t2" style="font-weight:400;font-size:11.5px">ለማተም / ለመላክ</small></button>
        <button class="btn btn-line" data-f="xls" style="height:auto;padding:10px;flex-direction:column;gap:2px"><span class="ms">table_view</span>Excel<small class="t2" style="font-weight:400;font-size:11.5px">ቁጥሮቹን ለመስራት</small></button></div></div>
    </div>
    <button class="btn btn-primary w-full mt-5" id="exGo"><span class="ms">download</span>አውጣ</button>`;
  document.body.append(ex);
  let exKind = 'week', exFmt = 'pdf';
  const fillPer = () => { ex.querySelector('#exPer').innerHTML = (OPTS[exKind] || []).map(([v, l], i) => `<option value="${v}" ${exKind === 'week' && i === 1 ? 'selected' : ''}>${l}</option>`).join(''); };
  ex.querySelector('#exKind').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; exKind = b.dataset.k;
    ex.querySelectorAll('#exKind .chip').forEach(x => x.classList.toggle('on', x === b)); fillPer(); };
  ex.querySelector('#exFmt').onclick = e => { const b = e.target.closest('button'); if (!b) return; exFmt = b.dataset.f;
    ex.querySelectorAll('#exFmt button').forEach(x => { const on = x === b; x.style.borderColor = on ? 'var(--primary)' : ''; x.style.color = on ? 'var(--primary)' : ''; }); };
  fillPer();
  ex.querySelector('#exGo').onclick = () => {
    const url = `export.html?k=${exKind}&p=${ex.querySelector('#exPer').value}&g=${ex.querySelector('#exG').value}`;
    closeDialog();
    if (exFmt === 'pdf') window.open(url, '_blank');
    else window.open(url + '&csv=1', '_blank');
  };
  // CSV with BOM so Excel shows Amharic correctly
  window.downloadCSV = (name, rows) => {
    const csv = '\ufeff' + rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  window.openExport = () => openDialog('exportDlg');

  // ---- any other "send" action: ask first, then do it ----
  // ask('ኮድ ይላክ?', 'text…', 'ላክ', () => toast('…'))
  const ak = document.createElement('div');
  ak.className = 'dialog'; ak.id = 'askDlg'; ak.setAttribute('role', 'dialog');
  document.body.append(ak);
  window.ask = (title, text, okLabel, onOk, icon = 'send') => {
    ak.innerHTML = `<div class="flex items-center justify-between"><h3>${title}</h3><button class="x" onclick="closeDialog()" aria-label="ዝጋ"><span class="ms" style="font-size:19px">close</span></button></div>
      <p class="m-0 mt-2 t2 text-[13.5px] leading-relaxed">${text}</p>
      <div class="grid grid-cols-2 gap-2.5 mt-5"><button class="btn btn-line" onclick="closeDialog()">ተመለስ</button>
        <button class="btn btn-primary" id="akGo"><span class="ms">${icon}</span>${okLabel}</button></div>`;
    ak.querySelector('#akGo').onclick = () => { closeDialog(); onOk(); };
    openDialog('askDlg');
  };

  // ---- reminder: always ask first (a reminder goes straight to people's phones) ----
  // remind(['ስም', …], 'start' | 'missing' | 'returned', 'ኅዳር 12 – 18', 'optional note')
  const rm = document.createElement('div');
  rm.className = 'dialog'; rm.id = 'remindDlg'; rm.setAttribute('role', 'dialog');
  document.body.append(rm);
  const TEXT = {
    start: w => `ሰላም! የ${w} ሪፖርት ገና አልተጀመረም። የመጨረሻው ቀን ሰኞ፣ ኅዳር 21 ማታ ነው፤ እባክዎ በጊዜ ይላኩ።`,
    missing: w => `ሰላም! የ${w} ሪፖርት እስከ መጨረሻው ቀን አልደረሰም። እባክዎ በተቻለ ፍጥነት ይላኩ፤ ችግር ካለ ይደውሉልኝ።`,
    returned: w => `ሰላም! የ${w} ሪፖርት ለማስተካከል ተመልሷል። እባክዎ አስተካክለው እስከ ሰኞ፣ ኅዳር 21 ማታ እንደገና ይላኩ።`,
  };
  window.remind = (names, kind = 'start', week = '', note = '') => {
    if (!names.length) { toast('ማስታወሻ የሚላክለት የለም'); return; }
    rm.innerHTML = `<div class="flex items-center justify-between"><h3>ማስታወሻ ይላክ?</h3><button class="x" onclick="closeDialog()" aria-label="ዝጋ"><span class="ms" style="font-size:19px">close</span></button></div>
      <p class="m-0 mt-2 t2 text-[13.5px]">ይህ መልእክት ወደ ስልካቸው (በማሳወቂያ እና በኢሜይል) ይላካል።</p>
      <span class="label mt-4">ለማን <span class="t2" style="font-weight:400">· ስም በመንካት ማስወጣት ይችላሉ</span></span>
      <div class="flex flex-wrap gap-1.5" id="rmWho">${names.map(n => `<button type="button" class="chip on" data-n="${n}"><span class="ms" style="font-size:16px">check</span>${n}</button>`).join('')}</div>
      ${note ? `<p class="m-0 mt-2 text-[12.5px] t2 flex items-center gap-1"><span class="ms" style="font-size:15px">info</span>${note}</p>` : ''}
      <label class="block mt-4"><span class="label">መልእክቱ</span><textarea class="input" rows="3" id="rmTxt">${TEXT[kind](week)}</textarea></label>
      <p class="m-0 mt-1 t2 text-[12px]">— መ/ር ተስፋዬ አበበ · ሳሊተምህረት ማስተባበሪያ</p>
      <div class="grid grid-cols-2 gap-2.5 mt-5"><button class="btn btn-line" onclick="closeDialog()">ተመለስ</button>
        <button class="btn btn-primary" id="rmGo"><span class="ms">send</span>ላክ (${names.length})</button></div>`;
    const t = rm.querySelector('#rmTxt'), go = rm.querySelector('#rmGo');
    const picked = () => [...rm.querySelectorAll('#rmWho .chip.on')].map(c => c.dataset.n);
    const upd = () => { const n = picked().length; go.disabled = !n || !t.value.trim(); go.innerHTML = `<span class="ms">send</span>ላክ (${n})`; };
    rm.querySelector('#rmWho').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; c.classList.toggle('on');
      c.querySelector('.ms').textContent = c.classList.contains('on') ? 'check' : 'add'; upd(); };
    go.onclick = () => { closeDialog(); toast(`ማስታወሻ ለ${picked().join('፣ ')} ተልኳል`); };
    t.oninput = upd;
    openDialog('remindDlg');
  };
})();
