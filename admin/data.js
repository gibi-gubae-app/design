// Demo data shared by the unit-leader pages: one ማስተባበሪያ with 10 Gibi Gubaes, one Astebabari each.
// "Today" in the demo = ዓርብ፣ ኅዳር 18, 2019 (same as the mobile app).
window.UNIT = {
  name: 'ሳሊተምህረት ማስተባበሪያ', leader: 'መ/ር ተስፋዬ አበበ',
  // weeks shown in tables, newest first: [key, label]
  weeks: [['w12', 'ኅዳር 12 – 18'], ['w05', 'ኅዳር 5 – 11'], ['w28', 'ጥቅምት 28 – ኅዳር 4'], ['w21', 'ጥቅምት 21 – 27'], ['w14', 'ጥቅምት 14 – 20'], ['w07', 'ጥቅምት 7 – 13']],
  // id, Gibi Gubae, Astebabari, account status, on-time %, last-week attendance [m, f],
  // status per week (same order as weeks): d=draft(progress) s=sent v=under review r=returned rs=resent a=approved m=missing l=approved but late n=not started
  gg: [
    ['aau',    'አዲስ አበባ ዩኒቨርሲቲ',               'ዳዊት ተክሌ',     'active',  86,  [52, 59], ['d5', 'r', 'v', 'rs', 'l', 'a']],
    ['aait',   'አ.አ.ዩ ቴክኖሎጂ ኢንስቲትዩት',          'ሳምራዊት ገብሬ',  'active',  100, [40, 33], ['s', 'a', 'a', 'a', 'a', 'a']],
    ['health', 'አ.አ.ዩ ጤና ሳይንስ ኮሌጅ',             'ዮናስ ታደሰ',     'active',  93,  [52, 59], ['d3', 'v', 'a', 'a', 'a', 'l']],
    ['kotebe', 'ኮተቤ ትምህርት ዩኒቨርሲቲ',              'ቤተልሔም አለሙ',  'active',  100, [31, 44], ['d6', 'a', 'a', 'a', 'a', 'a']],
    ['astu',   'አ.አ. ሳይንስና ቴክኖሎጂ ዩኒቨርሲቲ',       'ናትናኤል ኃይሉ',  'active',  79,  [38, 27], ['d2', 'rs', 'a', 'l', 'a', 'l']],
    ['smu',    'ቅድስት ማርያም ዩኒቨርሲቲ',               'ሩት መኮንን',     'active',  100, [29, 41], ['s', 'a', 'a', 'a', 'a', 'a']],
    ['unity',  'ዩኒቲ ዩኒቨርሲቲ',                     'ሚካኤል አበራ',    'active',  57,  [0, 0],   ['n', 'm', 'l', 'a', 'm', 'l']],
    ['admas',  'አድማስ ዩኒቨርሲቲ',                    'ሕይወት ወልዴ',    'active',  93,  [24, 30], ['d7', 'a', 'a', 'a', 'l', 'a']],
    ['rift',   'ሪፍት ቫሊ ዩኒቨርሲቲ',                  'ኤርሚያስ ደምሴ',   'active',  86,  [33, 28], ['d1', 's', 'a', 'a', 'a', 'l']],
    ['ecsu',   'ኢትዮጵያ ሲቪል ሰርቪስ ዩኒቨርሲቲ',          'ማርታ ሰለሞን',    'invited', 100, [62, 60], ['n', 'a', 'a', 'a', 'a', 'a']],
  ],
  // what each status code looks like everywhere
  status: {
    d: ['draft', 'በረቂቅ ላይ', 'edit_note'], n: ['none', 'አልጀመረም', 'radio_button_unchecked'], s: ['info', 'ተልኳል', 'send'],
    v: ['info', 'በግምገማ ላይ', 'visibility'], r: ['warn', 'ተመልሷል', 'undo'], rs: ['info', 'እንደገና ተልኳል', 'published_with_changes'],
    a: ['ok', 'ጸድቋል', 'verified'], l: ['ok', 'ጸድቋል · ዘግይቶ', 'schedule'], m: ['err', 'አልገባም', 'error'],
  },
};
// status code → {kind, label, icon, progress}
UNIT.st = code => { const k = code.replace(/\d/g, ''), p = +code.replace(/\D/g, '') || 0; const [c, l, ic] = UNIT.status[k]; return { k, c, l, ic, p }; };
// review link for reports waiting for a decision (demo ids used by review.html)
UNIT.reviewId = (gid, wk) => ({ 'aau:w21': 'dawit-r', 'aau:w28': 'dawit', 'health:w05': 'yonas', 'astu:w05': 'natnael', 'rift:w05': 'ermias', 'smu:w05': 'ruth', 'aait:w12': 'samri', 'smu:w12': 'ruth12' })[gid + ':' + wk] || 'yonas';
