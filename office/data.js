// Demo data for the Tsefet Bet (ጽ/ቤት) pages: 6 ማስተባበሪያዎች, 65 Gibi Gubaes.
// The first unit (ሳሊተምህረት) is the SAME data as the unit leader's website (../admin/data.js), so both sites agree.
// "Today" = ዓርብ፣ ኅዳር 18, 2019. Load ../admin/data.js before this file.
window.OFFICE = (() => {
  const U = window.UNIT;
  const now = U.GG.map((g, gi) => U.rep(gi, 0)), last = U.GG.map((g, gi) => U.rep(gi, 1));
  const W = U.waiting();
  const sum = rs => rs.reduce((a, r) => a + r.att[0] + r.att[1], 0);
  const onTime1 = Math.round(U.GG.reduce((a, g, gi) => a + U.onTime(gi), 0) / U.GG.length);

  // one row per unit
  // n: Gibi Gubaes · wk: this week [sent, draft, not started] · lw: last week [approved, waiting for the leader, returned, missing]
  // wait: all reports waiting for the leader [count, oldest in days] · ot: on-time % · att: last week [approved only, all sent]
  // scale: attendance size compared with ሳሊተምህረት (for the weekly chart)
  const UNITS = [
    { id: 'sali', name: 'ሳሊተምህረት ማስተባበሪያ', leader: U.leader, phone: '0911 223 344', n: U.GG.length,
      wk: [now.filter(r => r.s.hasReport).length, now.filter(r => r.s.k === 'd').length, now.filter(r => r.s.k === 'n').length],
      lw: [last.filter(r => r.s.done).length, last.filter(r => r.s.waiting).length, last.filter(r => r.s.k === 'r').length, last.filter(r => r.s.k === 'm').length],
      wait: [W.length, U.TODAY - W[0].sentDay], ot: onTime1,
      att: [sum(last.filter(r => r.s.done)), sum(last)], scale: 1 },
    { id: 'yared',   name: 'ቅዱስ ያሬድ ማስተባበሪያ',          leader: 'ዲ/ን ሳሙኤል ግርማ',  phone: '0912 450 118', n: 11, wk: [4, 5, 2], lw: [9, 1, 0, 1],  wait: [2, 4],  ot: 88, att: [690, 776], scale: 1.08 },
    { id: 'tekle',   name: 'አቡነ ተክለ ሃይማኖት ማስተባበሪያ',  leader: 'ወ/ሮ ብርሃን ተፈራ',  phone: '0913 776 201', n: 12, wk: [6, 4, 2], lw: [11, 1, 0, 0], wait: [1, 2],  ot: 93, att: [905, 988], scale: 1.38 },
    { id: 'giorgis', name: 'ቅዱስ ጊዮርጊስ ማስተባበሪያ',        leader: 'አቶ ዮሐንስ መንግሥቱ', phone: '0914 302 557', n: 10, wk: [1, 6, 3], lw: [2, 6, 0, 2],  wait: [11, 15], ot: 71, att: [168, 612], scale: .86 },
    { id: 'arsema',  name: 'ቅድስት አርሴማ ማስተባበሪያ',        leader: 'ወ/ት ሐና ጥላሁን',   phone: '0915 118 940', n: 11, wk: [3, 6, 2], lw: [8, 1, 1, 1],  wait: [3, 6],  ot: 84, att: [604, 718], scale: 1.0 },
    { id: 'michael', name: 'ቅዱስ ሚካኤል ማስተባበሪያ',         leader: 'አቶ ኤፍሬም ካሣ',    phone: '0916 640 335', n: 11, wk: [5, 5, 1], lw: [10, 1, 0, 0], wait: [1, 3],  ot: 95, att: [812, 861], scale: 1.2 },
  ];
  const T = k => UNITS.reduce((a, u) => a.map((x, i) => x + u[k][i]), UNITS[0][k].map(() => 0));
  const total = { n: UNITS.reduce((a, u) => a + u.n, 0), wk: T('wk'), lw: T('lw'), att: T('att'),
    wait: [UNITS.reduce((a, u) => a + u.wait[0], 0), Math.max(...UNITS.map(u => u.wait[1]))],
    ot: Math.round(UNITS.reduce((a, u) => a + u.ot * u.n, 0) / UNITS.reduce((a, u) => a + u.n, 0)) };

  // programme attendance per week, all units together (oldest → newest; the last 6 finished weeks)
  // ሳሊተምህረት = real sums from its reports; other units = its size × a small weekly change
  const weeks = U.WEEKS.slice(1, 7).reverse().map(w => { const wi = U.WEEKS.indexOf(w);
    const sali = sum(U.GG.map((g, gi) => U.rep(gi, wi)));
    const per = UNITS.map((u, ui) => ui === 0 ? sali : Math.round(sali * u.scale * (1 + (((wi * 3 + ui) % 5) - 2) / 40)));
    // last week: use the real "all sent" totals so the chart and the cards agree
    if (wi === 1) UNITS.forEach((u, ui) => { per[ui] = u.att[1]; });
    return { w, per, n: per.reduce((a, b) => a + b, 0), pending: wi <= 3 }; });

  return { UNITS, total, weeks, byId: id => UNITS.find(u => u.id === id) || UNITS[0] };
})();
