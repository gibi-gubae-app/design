// Demo data for the unit-leader pages — ONE source, so every page shows the same numbers.
// One ማስተባበሪያ, 10 Gibi Gubaes, one Astebabari each. "Today" = ዓርብ፣ ኅዳር 18, 2019 (same as the mobile app).
// Ethiopian 2019 starts on a Friday; weeks run Saturday–Friday; the deadline is the Monday night after the week.
window.UNIT = (() => {
  const M = ['መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜ'];
  const WD = ['ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'ዓርብ', 'ቅዳሜ', 'እሑድ'];
  const idx = (m, d) => (m - 1) * 30 + d;                           // day number in 2019
  const at = i => ({ m: Math.floor((i - 1) / 30) + 1, d: (i - 1) % 30 + 1 });
  const date = i => { const t = at(i); return `${M[t.m - 1]} ${t.d}`; };
  const dayName = i => WD[(4 + i - 1) % 7];
  const dateW = i => `${dayName(i)}፣ ${date(i)}`;
  const TODAY = idx(3, 18);

  // weeks, newest first: key, first day (Saturday)
  const WEEKS = [['w12', idx(3, 12)], ['w05', idx(3, 5)], ['w28', idx(2, 28)], ['w21', idx(2, 21)], ['w14', idx(2, 14)], ['w07', idx(2, 7)], ['w30', idx(1, 30)]]
    .map(([k, s]) => { const a = at(s), b = at(s + 6);
      return { key: k, start: s, label: a.m === b.m ? `${M[a.m - 1]} ${a.d} – ${b.d}` : `${M[a.m - 1]} ${a.d} – ${M[b.m - 1]} ${b.d}`,
               nth: `${M[b.m - 1]} ${Math.ceil(b.d / 7)}ኛ ሳምንት`, month: b.m, short: `${M[a.m - 1].slice(0, 2)} ${a.d}` }; });

  const STATUS = {
    d: ['draft', 'ረቂቅ', 'edit_note'], n: ['none', 'አልጀመረም', 'radio_button_unchecked'], s: ['info', 'ተልኳል', 'send'],
    v: ['info', 'በግምገማ ላይ', 'visibility'], r: ['warn', 'ተመልሷል', 'undo'], rs: ['info', 'እንደገና ተልኳል', 'published_with_changes'],
    a: ['ok', 'ጸድቋል', 'verified'], l: ['ok', 'ጸድቋል', 'verified'], m: ['err', 'አልገባም', 'error'],
  };
  const st = code => { const k = code.replace(/\d/g, ''), p = +code.replace(/\D/g, '') || 0, [c, l, ic] = STATUS[k];
    return { k, c, l, ic, p, late: k === 'l', waiting: ['s', 'v', 'rs'].includes(k), done: k === 'a' || k === 'l', hasReport: !['d', 'n', 'm'].includes(k) }; };
  const TIMES = ['3:40 ማታ', '2:10 ማታ', '9:20 ማታ', '6:05 ማታ', '7:45 ማታ', '6:40 ማታ', '8:30 ማታ', '4:30 ከቀኑ', '4:30 ከቀኑ', '5:15 ማታ'];
  const EARLY = 4;   // መስከረም 2–29: before the demo data, all sent on time and approved

  // build(GG, opt): one ማስተባበሪያ with its own Gibi Gubaes. Used here for ሳሊተምህረት and by the Tsefet Bet pages for the other units.
  function build(GG, opt = {}) {
  const FIX = opt.fix || {}, COMMENTS = opt.comments || {}, MAIN = !!opt.main;
  // id, Gibi Gubae, Astebabari, account, last-week attendance [m, f], status per week (same order as WEEKS),
  // previous Astebabari (if replaced) and since when.
  // codes: d=draft(+sections filled) n=not started s=sent v=under review r=returned rs=resent a=approved l=approved, sent late m=missing

  const COMMENT = 'በመርሐ ግብር 2 ላይ የተሳታፊ ቁጥር በወንድ እና ሴት ተለይቶ አልተጻፈም፤ እባክዎ ይለዩ። መምህሩ ያልተገኙበትን ምክንያት ይጻፉ።';

  function att(gi, wi) {
    const s = st(GG[gi][5][wi]); if (!s.hasReport) return [0, 0];
    const [m, f] = GG[gi][4]; return wi === 1 || (MAIN && gi === 0) ? [m, f] : [m + (wi * 3 + gi) % 7, f + (wi * 5 + gi) % 9];   // Dawit = the app's demo numbers every week
  }
  // one weekly report with its own dates, numbers and history
  function rep(gi, wi) {
    const g = GG[gi], W = WEEKS[wi], s = st(g[5][wi]), id = `${g[0]}.${W.key}`, fx = FIX[id] || {};
    const who = g[6] && wi > 0 ? g[6] : g[2];
    const sentDay = fx.sent || (s.late ? W.start + 11 : W.start + 8), time = fx.time || TIMES[gi % TIMES.length];
    const ev = [];
    if (s.hasReport) ev.push(['', 'send', 'ተልኳል', `${dateW(sentDay)} · ${time}${s.late ? ' · ዘግይቶ ገብቷል' : ''}`]);
    if (s.k === 'r' || s.k === 'rs') ev.push(['warn', 'undo', 'ለማስተካከል ተመልሷል (እርስዎ)', dateW(fx.back || sentDay + 2)]);
    if (s.k === 'rs') ev.push(['', 'published_with_changes', 'እንደገና ተልኳል', dateW(fx.again || sentDay + 4)]);
    if (s.k === 'v') ev.push(['', 'visibility', 'ከፍተውታል · ውሳኔ ይጠበቃል', dateW(fx.open || sentDay + 2)]);
    if (s.done) ev.push(['ok', 'verified', 'ጸድቋል (እርስዎ)', dateW(fx.ok || sentDay + (s.late ? 1 : 2))]);
    if (fx.extra) ev.push(...fx.extra);
    if (s.k === 'm') ev.push(['err', 'error', 'አልገባም', `${dateW(W.start + 9)} ማታ የመጨረሻው ቀን አልፏል`]);
    const lastDay = s.k === 'rs' ? (fx.again || sentDay + 4) : sentDay;
    return { id, gi, wi, gid: g[0], g: g[1], who, prev: wi > 0 && g[6] ? g[2] : '', week: W, s, att: att(gi, wi),
             sentDay: lastDay, sent: s.hasReport ? `${dateW(lastDay)} · ${time}` : '', events: ev,
             comment: s.k === 'r' || s.k === 'rs' ? (COMMENTS[id] || COMMENT) : '', due: s.k === 'r' ? 'ሰኞ፣ ኅዳር 21 ማታ' : '' };
  }
  const ALIAS = MAIN ? { 'dawit-r': 'aau.w21', dawit: 'aau.w28', yonas: 'health.w05', natnael: 'astu.w05', ermias: 'rift.w05', samri: 'aait.w12', ruth12: 'smu.w12', ruth: 'smu.w05' } : {};
  const byId = id => { id = ALIAS[id] || id || (MAIN ? 'health.w05' : GG[0][0] + '.w05'); const [gid, wk] = id.split('.');
    return rep(GG.findIndex(g => g[0] === gid), WEEKS.findIndex(w => w.key === wk)); };
  const all = () => GG.flatMap((g, gi) => WEEKS.map((w, wi) => rep(gi, wi)));
  const waiting = () => all().filter(r => r.s.waiting).sort((a, b) => a.sentDay - b.sentDay);
  const age = day => { const n = TODAY - day; return n <= 0 ? 'ዛሬ' : n === 1 ? 'ትናንት' : `ከ${n} ቀን በፊት`; };
  const onTime = gi => { const sts = GG[gi][5].slice(1).map(st).filter(s => s.k !== 'd'); const ok = sts.filter(s => s.hasReport && !s.late).length;
    return Math.round((ok + EARLY) / (sts.length + EARLY) * 100); };
  const MAIL = { 'ዳዊት ተክሌ': 'dawit.tekle', 'ሳምራዊት ገብሬ': 'samrawit.g', 'ዮናስ ታደሰ': 'yonas.t', 'ቤተልሔም አለሙ': 'betty.alemu', 'ናትናኤል ኃይሉ': 'natnael.h',
    'ሩት መኮንን': 'ruth.m', 'ሚካኤል አበራ': 'michael.a', 'ሕይወት ወልዴ': 'hiwot.w', 'ኤርሚያስ ደምሴ': 'ermias.d', 'ማርታ ሰለሞን': 'marta.s', 'ሰላም ተስፋዬ': 'selam.t' };
  const mail = who => (MAIL[who] || 'astebabari.' + (GG.find(g => g[2] === who) || ['x'])[0]) + '@example.com';
  const link = r => r.s.hasReport ? `review.html?r=${r.id}` : null;

  return { EARLY, mail, M, WEEKS, GG, st, rep, byId, all, waiting, age, onTime, link, att, date, dateW, dayName, idx, at, TODAY,
           name: opt.name || '', leader: opt.leader || '', Q4: opt.Q4, YR: opt.YR };
  }

  // ---- ሳሊተምህረት ማስተባበሪያ: the unit leader's own unit (same numbers as the mobile app) ----
  const MAIN_GG = [
    ['aau',    'አዲስ አበባ ዩኒቨርሲቲ',          'ዳዊት ተክሌ',    'active',  [42, 44], ['d5', 'r', 'v', 'rs', 'l', 'a', 'a']],
    ['aait',   'አ.አ.ዩ ቴክኖሎጂ ኢንስቲትዩት',     'ሳምራዊት ገብሬ', 'active',  [40, 33], ['s', 'a', 'a', 'a', 'a', 'a', 'a']],
    ['health', 'አ.አ.ዩ ጤና ሳይንስ ኮሌጅ',        'ዮናስ ታደሰ',    'active',  [52, 59], ['d3', 'v', 'a', 'a', 'a', 'l', 'a']],
    ['kotebe', 'ኮተቤ ትምህርት ዩኒቨርሲቲ',         'ቤተልሔም አለሙ', 'active',  [31, 44], ['d6', 'a', 'a', 'a', 'a', 'a', 'a']],
    ['astu',   'አ.አ. ሳይንስና ቴክኖሎጂ ዩኒቨርሲቲ',  'ናትናኤል ኃይሉ', 'active',  [38, 27], ['d2', 'rs', 'a', 'l', 'a', 'l', 'a']],
    ['smu',    'ቅድስት ማርያም ዩኒቨርሲቲ',          'ሩት መኮንን',    'active',  [29, 41], ['s', 'a', 'a', 'a', 'a', 'a', 'a']],
    ['unity',  'ዩኒቲ ዩኒቨርሲቲ',                'ሚካኤል አበራ',   'active',  [21, 17], ['n', 'm', 'l', 'a', 'm', 'l', 'l']],
    ['admas',  'አድማስ ዩኒቨርሲቲ',               'ሕይወት ወልዴ',   'active',  [24, 30], ['d7', 'a', 'a', 'a', 'l', 'a', 'a']],
    ['rift',   'ሪፍት ቫሊ ዩኒቨርሲቲ',             'ኤርሚያስ ደምሴ',  'active',  [33, 28], ['d1', 's', 'a', 'a', 'a', 'l', 'a']],
    ['ecsu',   'ኢትዮጵያ ሲቪል ሰርቪስ ዩኒቨርሲቲ',     'ማርታ ሰለሞን',   'invited', [62, 60], ['n', 'a', 'a', 'a', 'a', 'a', 'a'], 'ሰላም ተስፋዬ', 'ኅዳር 16'],
  ];
  // exact days for the reports the mobile app also shows (keeps app and web in agreement)
  const FIX = {
    'aau.w05': { sent: idx(3, 13), back: idx(3, 17) },
    'aau.w21': { sent: idx(2, 29), back: idx(2, 30), again: idx(3, 1) }, 'health.w05': { sent: idx(3, 14), open: idx(3, 15) },
    'astu.w05': { sent: idx(3, 13), back: idx(3, 15), again: idx(3, 17) }, 'rift.w05': { sent: idx(3, 13) },
    'aait.w12': { sent: TODAY, time: '2:10 ከቀኑ' }, 'smu.w12': { sent: TODAY, time: '11:30 ጠዋት' },
    'aau.w28': { sent: idx(3, 6), open: idx(3, 8), time: '2:10 ማታ' }, 'aau.w14': { ok: idx(2, 27) },
    // undone and approved again (shown in the leader's activity log)
    'kotebe.w28': { extra: [['warn', 'lock_open', 'ጽድቁ ተነስቷል (እርስዎ) · ምክንያት፡ የሴት ተሳታፊ ቁጥር ስህተት', 'ማክሰኞ፣ ኅዳር 15'], ['', 'published_with_changes', 'እንደገና ተልኳል', 'ማክሰኞ፣ ኅዳር 15'], ['ok', 'verified', 'እንደገና ጸድቋል (እርስዎ)', 'ረቡዕ፣ ኅዳር 16']] },
  };
  const COMMENTS = { 'astu.w05': 'የሸፈነው መምህር ስም ይጻፍ፤ የሴት ተሳታፊ ቁጥርም እንደገና ይታይ።' };
  // approved period reports, per Gibi Gubae (same order as GG): [numbers changed by the Astebabari, programme attendance]
  // 4th quarter 2018 (ሰኔ – ጳጉሜ) and the year 2018 (from the 4 approved quarterly reports; AAU = the app's 2,460)
  const Q4 = [[1, 600], [0, 540], [2, 610], [0, 480], [3, 390], [1, 455], [0, 210], [0, 330], [2, 420], [1, 760]];
  const YR = [[1, 2460], [0, 2214], [1, 2501], [0, 1968], [2, 1599], [0, 1866], [1, 861], [0, 1353], [1, 1722], [0, 3116]];
  const U = build(MAIN_GG, { main: true, fix: FIX, comments: COMMENTS, name: 'ሳሊተምህረት ማስተባበሪያ', leader: 'መ/ር ተስፋዬ አበበ', Q4, YR });
  U.build = build;
  return U;
})();
