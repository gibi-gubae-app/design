// Sidebar + top bar + shared dialogs for every admin page.
// Usage: <body data-page="dashboard" data-title="ዳሽቦርድ"> <div class="main">…</div>
//        <script src="data.js"></script><script src="shell.js"></script>
(function () {
  const page = document.body.dataset.page, title = document.body.dataset.title || '';
  // the same shell serves two websites: the unit leader's (admin/) and Tsefet Bet's (office/, <body data-role="office">)
  const OFF = document.body.dataset.role === 'office';
  const waiting = window.UNIT && !OFF ? UNIT.waiting().length : '';
  const ME = OFF ? ['ዲ/ን ዘላለም ታደሰ', 'ጽሕፈት ቤት (ጽ/ቤት)'] : ['መ/ር ተስፋዬ አበበ', 'የማስተባበሪያ ኃላፊ'];
  const NAV = OFF ? [
    ['ዋና', [
      ['dashboard', 'space_dashboard', 'ዳሽቦርድ', 'index.html'],
      ['units', 'hub', 'ማስተባበሪያዎች', 'units.html'],
      ['reports', 'description', 'ሪፖርቶች', 'reports.html'],
      ['periods', 'date_range', 'ማጠቃለያዎች', 'summaries.html'],
    ]],
    ['አደረጃጀት', [
      ['structure', 'account_tree', 'መዋቅር እና ኃላፊዎች', 'structure.html'],
      ['messages', 'campaign', 'መልእክት ለኃላፊዎች', 'messages.html'],
    ]],
    ['ሌሎች', [
      ['activity', 'history', 'የውሳኔዎች መዝገብ', 'activity.html'],
      ['settings', 'settings', 'የጽ/ቤት ቡድን እና ቅንብሮች', 'settings.html'],
    ]],
  ] : [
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
    <div class="unit-chip"><span class="ms">${OFF ? 'account_balance' : 'hub'}</span><div>${OFF ? '<b style="display:block;font-size:13px">ጽሕፈት ቤት</b>6 ማስተባበሪያዎች · 65 ግቢ ጉባኤያት' : '<b style="display:block;font-size:13px">ሳሊተምህረት ማስተባበሪያ</b>10 ግቢ ጉባኤያት'}</div></div>
    <nav class="nav">${NAV.map(([sec, items]) => `<div class="sec">${sec}</div>` + items.map(([id, ic, label, href, cnt]) =>
      `<a href="${href}" class="${id === page ? 'on' : ''}"><span class="ms">${ic}</span>${label}${cnt ? `<span class="cnt">${cnt}</span>` : ''}</a>`).join('')).join('')}</nav>
    <div class="me"><span class="avatar"><span class="ms">person</span></span><div class="min-w-0"><b>${ME[0]}</b><small>${ME[1]}</small></div>
      <a href="login.html" class="ibtn" style="margin-left:auto;width:34px;height:34px;border:0" title="ውጣ" aria-label="ውጣ"><span class="ms" style="font-size:19px;color:var(--text-2)">logout</span></a></div>`;
  document.body.prepend(side);

  const unread = localStorage.getItem(OFF ? 'off-read' : 'adm-read') !== '1';
  const main = document.querySelector('.main');
  const top = document.createElement('header');
  top.className = 'top';
  top.innerHTML = `
    <button class="ibtn menu-btn" type="button" aria-label="ማውጫ"><span class="ms">menu</span></button>
    <div class="min-w-0">${document.body.dataset.crumb ? `<div class="crumb">${document.body.dataset.crumb}</div>` : ''}<h1>${title}</h1></div>
    <div class="sp"></div>
    <form class="search" action="reports.html"><span class="ms" style="font-size:20px">search</span><input name="q" placeholder="${OFF ? 'ማስተባበሪያ፣ ግቢ ጉባኤ ወይም ሰው ፈልግ…' : 'ግቢ ጉባኤ ወይም አስተባባሪ ፈልግ…'}"></form>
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
    <p class="m-0 mt-1 t2 text-[13px] leading-relaxed">ለማተም${OFF ? '' : '፣ ለጽ/ቤት ለመላክ'} ወይም ለማስቀመጥ የሚሆን ፋይል። የጸደቁ ሪፖርቶች ብቻ በድምሩ ይቆጠራሉ።</p>
    <div class="flex flex-col gap-4 mt-4">
      <div><span class="label">ጊዜ</span><div class="flex flex-wrap gap-2" id="exKind"><button class="chip on" data-k="week">ሳምንት</button><button class="chip" data-k="month">ወር</button><button class="chip" data-k="quarter">ሩብ ዓመት</button><button class="chip" data-k="year">ዓመት</button></div></div>
      <div><span class="label">የትኛው</span><select class="input" id="exPer"></select></div>
      <div><span class="label">${OFF ? 'ማስተባበሪያ' : 'ግቢ ጉባኤ'}</span><select class="input" id="exG">${OFF && window.OFFICE
        ? `<option value="all">ሁሉም ማስተባበሪያዎች (6) · በአንድ ላይ</option><option value="cmp">ሁሉም · ጎን ለጎን ማወዳደሪያ</option>` + OFFICE.UNITS.map(u => `<option value="${u.id}">${u.name}</option>`).join('')
        : `<option value="all">ሁሉም (10)</option>${U ? U.GG.map(g => `<option value="${g[0]}">${g[1]}</option>`).join('') : ''}`}</select></div>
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

  // ---- Ethiopian calendar period picker: week / month / quarter / year, any year ----
  // periodPicker(button, current, onPick); current/pick = null (all time) or {kind, y, m?, q?, start?}
  const EM = ['መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜ'];
  const yLen = y => (y % 4 === 3 ? 366 : 365);                       // ጳጉሜ 6 when year % 4 = 3
  const firstWd = y => { let d = 4; for (let k = 2019; k < y; k++) d += yLen(k); for (let k = y; k < 2019; k++) d -= yLen(k); return ((d % 7) + 7) % 7; }; // Monday = 0; 2019 starts Friday
  const dim = (y, m) => (m < 13 ? 30 : (y % 4 === 3 ? 6 : 5));
  const dIdx = (m, d) => (m - 1) * 30 + d;
  const satCol = (y, i) => ((firstWd(y) + i - 1) % 7 + 2) % 7;      // Saturday = column 0
  const dLabel = i => { const m = Math.floor((i - 1) / 30) + 1, d = (i - 1) % 30 + 1; return `${EM[m - 1]} ${d}`; };
  const TODAY_Y = 2019, TODAY_I = window.UNIT ? UNIT.TODAY : dIdx(3, 18);
  const future = (y, i) => y > TODAY_Y || (y === TODAY_Y && i > TODAY_I);
  const QM = [[1, 3], [4, 6], [7, 9], [10, 13]];
  window.periodLabel = p => !p ? 'ሁሉም ጊዜ'
    : p.kind === 'week' ? `${dLabel(p.start)} – ${dLabel(Math.min(p.start + 6, 365 + (p.y % 4 === 3)))}, ${p.y}`.replace(/^(\S+) (\d+) – \1 /, '$1 $2 – ')
    : p.kind === 'month' ? `${EM[p.m - 1]} ${p.y}` : p.kind === 'quarter' ? `${p.q}ኛ ሩብ ዓመት ${p.y}` : `${p.y} ዓ.ም`;
  // does a report week (2019 day number) fall in the chosen period?
  window.inPeriod = (p, start, year = 2019) => { if (!p) return true; if (p.y !== year) return false;
    const end = start + 6, m = Math.floor((Math.min(end, 365) - 1) / 30) + 1;          // a week belongs to the month it ends in
    return p.kind === 'week' ? p.start === start : p.kind === 'month' ? p.m === m : p.kind === 'quarter' ? m >= QM[p.q - 1][0] && m <= QM[p.q - 1][1] : true; };
  const pp = document.createElement('div'); pp.className = 'pp'; document.body.append(pp);
  // clicks inside the calendar redraw it; don't let them count as 'clicked outside' (which closes it)
  pp.addEventListener('click', e => e.stopPropagation());
  let ppAnchor = null;
  document.addEventListener('click', e => { if (ppAnchor && !pp.contains(e.target) && !ppAnchor.contains(e.target)) { pp.classList.remove('open'); ppAnchor = null; } });
  window.periodPicker = (btn, cur, onPick) => {
    if (ppAnchor === btn) { pp.classList.remove('open'); ppAnchor = null; return; }
    ppAnchor = btn;
    const hasWeek = new Set(window.UNIT ? UNIT.WEEKS.map(w => w.start) : []);
    let y = cur ? cur.y : TODAY_Y, kind = cur ? cur.kind : 'week', m = cur && cur.m ? cur.m : cur && cur.start ? Math.floor((cur.start - 1) / 30) + 1 : 3;
    const pick = p => { pp.classList.remove('open'); ppAnchor = null; onPick(p); };
    const render = () => {
      let body = '';
      if (kind === 'week') {
        const lead = satCol(y, dIdx(m, 1)), days = dim(y, m);
        body = `<div class="pp-head" style="margin-bottom:6px"><button class="pp-nav" data-mn="-1" ${m === 1 ? 'disabled' : ''}><span class="ms">chevron_left</span></button><b style="font-size:14px">${EM[m - 1]}</b>
          <button class="pp-nav" data-mn="1" ${m === 13 ? 'disabled' : ''}><span class="ms">chevron_right</span></button></div>
          <div class="pp-grid">${['ቅዳ', 'እሑ', 'ሰኞ', 'ማክ', 'ረቡ', 'ሐሙ', 'ዓር'].map(w => `<span class="wd">${w}</span>`).join('')}${'<span></span>'.repeat(lead)}`;
        for (let d = 1; d <= days; d++) {
          const i = dIdx(m, d), col = satCol(y, i), start = i - col, sel = cur && cur.kind === 'week' && cur.y === y && cur.start === start;
          const has = y === 2019 && hasWeek.has(start) && col === 0;
          body += `<button data-d="${i}" class="${sel ? 'sel' : ''} ${col === 0 ? 'first' : ''} ${col === 6 ? 'last' : ''} ${has ? 'has' : ''}" ${future(y, i) ? 'disabled' : ''}>${d}</button>`;
        }
        body += '</div>';
      } else if (kind === 'month') {
        body = `<div class="pp-list">${EM.map((n, k) => { const mm = k + 1, sel = cur && cur.kind === 'month' && cur.y === y && cur.m === mm;
          const has = y === 2019 && [...hasWeek].some(st => Math.floor((Math.min(st + 6, 365) - 1) / 30) + 1 === mm);
          return `<button data-m="${mm}" class="${sel ? 'sel' : ''} ${has ? 'has' : ''}" ${future(y, dIdx(mm, 1)) ? 'disabled' : ''}>${n}</button>`; }).join('')}</div>`;
      } else if (kind === 'quarter') {
        body = `<div class="pp-list q">${QM.map(([a, b], k) => { const sel = cur && cur.kind === 'quarter' && cur.y === y && cur.q === k + 1, has = y === 2019 && k === 0;
          return `<button data-q="${k + 1}" class="${sel ? 'sel' : ''} ${has ? 'has' : ''}" ${future(y, dIdx(a, 1)) ? 'disabled' : ''}>${k + 1}ኛ ሩብ ዓመት<small>${EM[a - 1]} – ${EM[b - 1]}</small></button>`; }).join('')}</div>`;
      } else {
        body = `<div class="pp-list q"><button data-y="${y}" class="${cur && cur.kind === 'year' && cur.y === y ? 'sel' : ''} ${y === 2019 ? 'has' : ''}" style="grid-column:1/-1">${y} ዓ.ም<small>መስከረም 1 – ጳጉሜ ${dim(y, 13)}</small></button></div>`;
      }
      pp.innerHTML = `<div class="pp-head"><button class="pp-nav" data-y="-1"><span class="ms">chevron_left</span></button><b>${y} ዓ.ም</b>
          <button class="pp-nav" data-y="1" ${y >= TODAY_Y ? 'disabled' : ''}><span class="ms">chevron_right</span></button></div>
        <div class="pp-kinds">${[['week', 'ሳምንት'], ['month', 'ወር'], ['quarter', 'ሩብ ዓመት'], ['year', 'ዓመት']].map(([k, l]) => `<button data-k="${k}" class="${k === kind ? 'on' : ''}">${l}</button>`).join('')}</div>
        ${body}
        <div class="pp-foot"><span>${kind === 'week' ? 'ቀን ሲነኩ ሳምንቱ (ቅዳሜ–ዓርብ) ይመረጣል' : ''}<span style="color:var(--gold)"> ●</span> ሪፖርት ያለበት</span><button data-all>ሁሉም ጊዜ</button></div>`;
      pp.querySelectorAll('.pp-head [data-y]').forEach(b => b.onclick = () => { y = Math.min(TODAY_Y, y + +b.dataset.y); render(); });
      pp.querySelectorAll('[data-mn]').forEach(b => b.onclick = () => { m = Math.min(13, Math.max(1, m + +b.dataset.mn)); render(); });
      pp.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { kind = b.dataset.k; render(); });
      pp.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const i = +b.dataset.d; pick({ kind: 'week', y, start: Math.max(1, i - satCol(y, i)) }); });
      pp.querySelectorAll('[data-m]').forEach(b => b.onclick = () => pick({ kind: 'month', y, m: +b.dataset.m }));
      pp.querySelectorAll('[data-q]').forEach(b => b.onclick = () => pick({ kind: 'quarter', y, q: +b.dataset.q }));
      pp.querySelectorAll('.pp-list [data-y]').forEach(b => b.onclick = () => pick({ kind: 'year', y }));
      pp.querySelector('[data-all]').onclick = () => pick(null);
      // highlight the hovered week row
      pp.querySelectorAll('.pp-grid [data-d]').forEach(b => b.onmouseenter = () => { const i = +b.dataset.d, st = i - satCol(y, i);
        pp.querySelectorAll('.pp-grid [data-d]').forEach(x => { const j = +x.dataset.d; x.classList.toggle('wk', !x.classList.contains('sel') && j >= st && j < st + 7); }); });
      const r = btn.getBoundingClientRect();
      pp.style.top = (r.bottom + scrollY + 6) + 'px';
      pp.style.left = Math.max(12, Math.min(r.left + scrollX, innerWidth - pp.offsetWidth - 12)) + 'px';
    };
    pp.classList.add('open'); render();
  };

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
    leader: w => `ሰላም! ${w} እባክዎ በተቻለ ፍጥነት ይገምግሙ፤ እርዳታ ካስፈለገ ይደውሉልን።`,
    leaderMiss: w => `ሰላም! ${w} እባክዎ ከአስተባባሪዎቹ ጋር ተነጋግረው እንዲልኩ ያድርጉ።`,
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
      <p class="m-0 mt-1 t2 text-[12px]">— ${OFF ? 'ጽሕፈት ቤት' : 'መ/ር ተስፋዬ አበበ · ሳሊተምህረት ማስተባበሪያ'}</p>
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
