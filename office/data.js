// Demo data for the Tsefet Bet (ጽ/ቤት) pages: 6 ማስተባበሪያዎች, 65 Gibi Gubaes.
// The first unit (ሳሊተምህረት) is the SAME data as the unit leader's website (../admin/data.js), so both sites agree.
// The other 5 units are built with the same builder (UNIT.build), so every number is added up from real report rows.
// Nothing is sent by the leaders: all of this is calculated from the reports. Load ../admin/data.js before this file.
window.OFFICE = (() => {
  const B = window.UNIT;

  const NAMES = ['ኪያሜድ ሜዲካል ኮሌጅ', 'ቅዱስ ጳውሎስ ሚሊኒየም ሜዲካል ኮሌጅ', 'የካቲት 12 ሆስፒታል ሜዲካል ኮሌጅ', 'ኢንፎሊንክ ኮሌጅ', 'ሲፒዩ ኮሌጅ', 'ሆፕ ዩኒቨርሲቲ ኮሌጅ',
    'አ.አ.ዩ ንግድና ኢኮኖሚክስ ኮሌጅ', 'አ.አ.ዩ ትምህርትና ሥነ ባሕሪ ኮሌጅ', 'አ.አ.ዩ ሕግ ትምህርት ቤት', 'አ.አ.ዩ ሥነ ጥበብ ትምህርት ቤት', 'አ.አ.ዩ ልማት ጥናት ኮሌጅ',
    'ጄኔሬሽን ዩኒቨርሲቲ', 'ኒው ጀነሬሽን ኮሌጅ', 'ቤተል ሜዲካል ኮሌጅ', 'ጤና ሳይንስ ኮሌጅ (ቦሌ)', 'ሴንትራል ዩኒቨርሲቲ ኮሌጅ', 'ግሎባል ኮሌጅ', 'ፋርማ ኮሌጅ',
    'ኮልፌ ፖሊቴክኒክ ኮሌጅ', 'ጄኔራል ዊንጌት ፖሊቴክኒክ', 'ተግባረ ዕድ ፖሊቴክኒክ', 'ንፋስ ስልክ ፖሊቴክኒክ', 'የካ ፖሊቴክኒክ', 'አቃቂ ፖሊቴክኒክ',
    'ሚሊኒየም ኮሌጅ', 'ሊድስታር ኮሌጅ', 'ዩኒክ ስታር ኮሌጅ', 'ዲላ ኮሌጅ (ቅርንጫፍ)', 'ኢትዮጵያ ሆቴልና ቱሪዝም ኢንስቲትዩት', 'ፌዴራል ቴክኒክ ኢንስቲትዩት',
    'ኢንተርናሽናል ሊደርሺፕ ኢንስቲትዩት', 'ሪፍት ቫሊ (ለቡ ካምፓስ)', 'አድማስ (ቦሌ ካምፓስ)', 'ቅድስት ማርያም (ሜክሲኮ ካምፓስ)', 'ዩኒቲ (ገርጂ ካምፓስ)',
    'ኮተቤ (ሳይንስ ካምፓስ)', 'አ.አ.ሳ.ቴ.ዩ (ቃሊቲ ካምፓስ)', 'ቴክኖሎጂ ኢንስቲትዩት (ልደታ)', 'ሕክምና ኮሌጅ (ጥቁር አንበሳ)', 'ካቴድራል ኮሌጅ', 'ቅዱስ ዮሴፍ ኮሌጅ',
    'ዊሊንግተን ኮሌጅ', 'አፍሪካ ሜዲካል ኮሌጅ', 'ዳንዲቦሩ ዩኒቨርሲቲ ኮሌጅ', 'ብሉ ናይል ኮሌጅ', 'ሃርመኒ ኮሌጅ', 'ቪክትሪ ኮሌጅ', 'ፓራዳይዝ ቫሊ ኮሌጅ',
    'ሳባ ኮሌጅ', 'ሂልሳይድ ኮሌጅ', 'ብራይት ኮሌጅ', 'ሎሚ ኮሌጅ', 'ቅዱስ ልደታ ኮሌጅ', 'ፊውቸር ኮሌጅ', 'ኦሜጋ ኮሌጅ'];
  const FIRST = ['ዮሴፍ', 'ማህሌት', 'ቢኒያም', 'ሰላማዊት', 'ኪሩቤል', 'ቤዛዊት', 'አቤል', 'ትዕግሥት', 'ናሆም', 'ፍቅርተ', 'ያሬድ', 'ሊድያ', 'ዳንኤል', 'ሶስና', 'ኤልያስ', 'ሔዋን', 'ሚኪያስ', 'ራሔል'];
  const FATHER = ['ገብረ ሕይወት', 'ተሰማ', 'ወልደ ማርያም', 'አሰፋ', 'በቀለ', 'ኃይለ ማርያም', 'ደስታ', 'ታምራት', 'ሙሉጌታ', 'ጌታቸው', 'ከበደ', 'ለማ', 'ሀብቴ'];

  // each unit: this week [sent, draft, not started] · last week [approved, waiting, returned, missing] ·
  // extra reports still waiting for the leader from older weeks {weekIndex: count} · how often reports come late (lower = more)
  const PLAN = [
    { id: 'yared',   name: 'ቅዱስ ያሬድ ማስተባበሪያ',         leader: 'ዲ/ን ሳሙኤል ግርማ',  acc: 'active',  phone: '0912 450 118', n: 11, wk: [4, 5, 2], lw: [9, 1, 0, 1],  old: { 2: 1 },       late: 9 },
    { id: 'tekle',   name: 'አቡነ ተክለ ሃይማኖት ማስተባበሪያ', leader: 'ወ/ሮ ብርሃን ተፈራ',  acc: 'active',  phone: '0913 776 201', n: 12, wk: [6, 4, 2], lw: [11, 1, 0, 0], old: {},             late: 17 },
    { id: 'giorgis', name: 'ቅዱስ ጊዮርጊስ ማስተባበሪያ',       leader: 'አቶ ዮሐንስ መንግሥቱ', acc: 'active',  phone: '0914 302 557', n: 10, wk: [1, 6, 3], lw: [2, 6, 0, 2],  old: { 2: 4, 3: 1 }, late: 4 },
    { id: 'arsema',  name: 'ቅድስት አርሴማ ማስተባበሪያ',       leader: 'ወ/ት ሐና ጥላሁን',   acc: 'invited', phone: '0915 118 940', n: 11, wk: [3, 6, 2], lw: [8, 1, 1, 1],  old: { 2: 1 },       late: 6,
      prev: 'አቶ ግርማ ወልዴ', since: 'ኅዳር 14' },
    { id: 'michael', name: 'ቅዱስ ሚካኤል ማስተባበሪያ',        leader: 'አቶ ኤፍሬም ካሣ',    acc: 'active',  phone: '0916 640 335', n: 11, wk: [5, 5, 1], lw: [10, 1, 0, 0], old: {},             late: 13 },
  ];

  let ni = 0;
  const units = PLAN.map((p, ui) => {
    const GG = [];
    for (let j = 0; j < p.n; j++, ni++) {
      const name = NAMES[ni % NAMES.length], who = `${FIRST[(ni * 5) % FIRST.length]} ${FATHER[(ni * 7) % FATHER.length]}`;
      const w0 = j < p.wk[0] ? 's' : j < p.wk[0] + p.wk[1] ? 'd' + ((j * 3) % 7 + 1) : 'n';
      const r = (j + ui * 3) % p.n;      // which Gibi Gubaes get which status last week (rotated per unit)
      const [a, w, rt] = p.lw;
      const w1 = r < a ? ((j + ui) % p.late === 0 ? 'l' : 'a') : r < a + w ? ['v', 's', 'rs'][r % 3] : r < a + w + rt ? 'r' : 'm';
      const sts = [w0, w1];
      for (let wi = 2; wi < 7; wi++) {
        const extra = p.old[wi] || 0, k = (j + wi) % p.n;
        sts.push(k < extra ? 'v' : (j * 7 + wi * 3 + ui) % p.late === 0 ? 'l' : 'a');
      }
      GG.push([`${p.id}${j + 1}`, name, who, 'active', [20 + (ni * 7) % 31, 22 + (ni * 11) % 33], sts]);
    }
    const U = B.build(GG, { name: p.name, leader: p.leader });
    return { ...p, U };
  });
  const all = [{ id: 'sali', name: B.name, leader: B.leader, acc: 'active', phone: '0911 223 344', n: B.GG.length, U: B }, ...units];

  // ---- add up each unit from its own reports ----
  const sum = rs => rs.reduce((a, r) => a + r.att[0] + r.att[1], 0);
  const UNITS = all.map(u => { const U = u.U, now = U.GG.map((g, gi) => U.rep(gi, 0)), last = U.GG.map((g, gi) => U.rep(gi, 1)), W = U.waiting();
    return { ...u,
      wk: [now.filter(r => r.s.hasReport).length, now.filter(r => r.s.k === 'd').length, now.filter(r => r.s.k === 'n').length],
      lw: [last.filter(r => r.s.done).length, last.filter(r => r.s.waiting).length, last.filter(r => r.s.k === 'r').length, last.filter(r => r.s.k === 'm').length],
      wait: [W.length, W.length ? U.TODAY - W[0].sentDay : 0],
      ot: Math.round(U.GG.reduce((a, g, gi) => a + U.onTime(gi), 0) / U.GG.length),
      att: [sum(last.filter(r => r.s.done)), sum(last)] }; });

  const T = k => UNITS.reduce((a, u) => a.map((x, i) => x + u[k][i]), UNITS[0][k].map(() => 0));
  const n = UNITS.reduce((a, u) => a + u.n, 0);
  const total = { n, wk: T('wk'), lw: T('lw'), att: T('att'),
    wait: [UNITS.reduce((a, u) => a + u.wait[0], 0), Math.max(...UNITS.map(u => u.wait[1]))],
    ot: Math.round(UNITS.reduce((a, u) => a + u.ot * u.n, 0) / n) };

  // programme attendance per finished week, all units together (oldest → newest)
  const weeks = B.WEEKS.slice(1, 7).reverse().map(w => { const wi = B.WEEKS.indexOf(w);
    const rows = UNITS.flatMap(u => u.U.GG.map((g, gi) => u.U.rep(gi, wi)));
    return { w, wi, n: sum(rows), ok: sum(rows.filter(r => r.s.done)), pending: rows.some(r => r.s.hasReport && !r.s.done), missing: rows.filter(r => r.s.k === 'm').length }; });

  // every weekly report of every unit, with its unit attached
  const reports = () => UNITS.flatMap(u => u.U.all().map(r => ({ ...r, unit: u })));
  const byId = id => UNITS.find(u => u.id === id) || UNITS[0];
  const findGG = gid => { for (const u of UNITS) { const gi = u.U.GG.findIndex(g => g[0] === gid); if (gi >= 0) return { u, gi, g: u.U.GG[gi] }; } return null; };

  // numbers of one unit for a period (finished weeks only; the open week is not counted). per = null → all weeks.
  // inPeriod() comes from ../admin/shell.js and is only called later, when a page runs.
  const stats = (u, per) => {
    const rs = u.U.all().filter(r => r.wi > 0 && inPeriod(per, r.week.start)), ok = rs.filter(r => r.s.done);
    const a = ok.reduce((x, r) => [x[0] + r.att[0], x[1] + r.att[1]], [0, 0]);
    return { exp: rs.length, ok: ok.length, wait: rs.filter(r => r.s.waiting).length, ret: rs.filter(r => r.s.k === 'r').length,
      miss: rs.filter(r => r.s.k === 'm').length, late: rs.filter(r => r.s.late).length,
      onTime: rs.length ? Math.round(rs.filter(r => r.s.hasReport && !r.s.late).length / rs.length * 100) : 0,
      m: a[0], f: a[1], att: a[0] + a[1], attAll: sum(rs) };
  };

  return { UNITS, total, weeks, reports, byId, findGG, stats };
})();
