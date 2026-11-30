(function () {
'use strict';

/* ---------------- helpers & state ---------------- */
const KEY = 'unlockedstudy.v1';
const esc = MD.esc;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const today = () => Math.floor(Date.now() / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const main = $('#main');
const fmt = new Intl.NumberFormat();

/* one icon set: 24px grid, 1.75 stroke */
const ICONS = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  theme: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  flip: '<path d="M4 8a8 8 0 0 1 14-3l2 2M20 16a8 8 0 0 1-14 3l-2-2"/><path d="M20 3v4h-4M4 21v-4h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>'
};
function ic(name, cls) {
  return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + '</svg>';
}

let S = {};
function load() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  S = Object.assign({ theme: 'dark', over: {}, cc: [], cu: {}, prog: {}, star: {}, qh: {}, recent: [], frq: {}, open: {}, opt: {}, learn: {} }, raw || {});
}
let saveT;
function save() { clearTimeout(saveT); saveT = setTimeout(saveNow, 200); }
function saveNow() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save: browser storage is blocked or full. Export a backup in Settings.'); } }

function toast(msg) {
  const t = $('#toast'); t.innerHTML = '<div>' + esc(msg) + '</div>';
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.innerHTML = ''; }, 3200);
}
function docTitle(t) { document.title = (t ? t + ' · ' : '') + 'Unlocked Study'; }

/* ---------------- data access ---------------- */
function courses() { return KC.courses.concat(S.cc); }
function course(id) { return courses().find(c => c.id === id); }

function findCustom(id) {
  for (const cid in S.cu) { const u = S.cu[cid].find(x => x.id === id); if (u) return u; }
  return null;
}
function getUnit(id) {
  const cu = findCustom(id);
  if (cu) {
    const cid = Object.keys(S.cu).find(k => S.cu[k].includes(cu));
    return { id, course: cid, n: 0, title: cu.title, label: cu.title, notes: cu.notes || '', cards: cu.cards || [], quiz: cu.quiz || [], frq: cu.frq || [], custom: true };
  }
  const k = id.lastIndexOf('-');
  const cid = id.slice(0, k), n = +id.slice(k + 1);
  const c = course(cid);
  if (!c || !c.units[n - 1]) return null;
  const base = KC.units[id] || {};
  const o = S.over[id] || {};
  const pick = f => (o[f] !== undefined ? o[f] : (base[f] || (f === 'notes' ? '' : [])));
  return { id, course: cid, n, title: c.units[n - 1], label: 'Unit ' + n + ': ' + c.units[n - 1], notes: pick('notes'), cards: pick('cards'), quiz: pick('quiz'), frq: pick('frq'), edited: !!S.over[id] };
}
function setField(id, field, val) {
  const cu = findCustom(id);
  if (cu) cu[field] = val; else { S.over[id] = S.over[id] || {}; S.over[id][field] = val; }
  save();
}
function unitsOf(cid) {
  const c = course(cid); if (!c) return [];
  const base = (c.units || []).map((t, i) => getUnit(cid + '-' + (i + 1)));
  const extra = (S.cu[cid] || []).map(u => getUnit(u.id));
  return base.concat(extra);
}
function allUnits() { return courses().flatMap(c => unitsOf(c.id)); }

/* flashcard progress: {b: box 0-5, d: due day} */
const INTERVALS = [0, 1, 3, 7, 14, 30];
function pget(uid, f) { return (S.prog[uid] || {})[f]; }
function pset(uid, f, know) {
  const p = S.prog[uid] = S.prog[uid] || {};
  const cur = p[f] || { b: 0, d: 0 };
  if (know) { cur.b = Math.min(5, cur.b + 1); cur.d = today() + INTERVALS[cur.b]; }
  else { cur.b = 0; cur.d = today(); }
  p[f] = cur; save();
}
function cardStats(u) {
  let nw = 0, learning = 0, mastered = 0, due = 0;
  u.cards.forEach(c => {
    const p = pget(u.id, c[0]);
    if (!p) { nw++; due++; } else { if (p.b >= 3) mastered++; else learning++; if (p.d <= today()) due++; }
  });
  return { nw, learning, mastered, due, total: u.cards.length };
}

/* ---------------- shell ---------------- */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', S.theme);
  const m = $('meta[name=theme-color]'); if (m) m.content = S.theme === 'dark' ? '#0e0f13' : '#f6f7fb';
}
function initChrome() { $('#menubtn').innerHTML = ic('menu'); $('#themebtn').innerHTML = ic('theme'); }

let sideForm = false;
function renderSide(activeCourse) {
  const hash = location.hash || '#/';
  const parts = hash.split('/');
  let h = '<a class="brand" href="#/"><span class="logo" aria-hidden="true"></span>Unlocked Study</a>';
  h += '<a class="nl' + (hash === '#/' || hash === '' ? ' on' : '') + '" href="#/"' + (hash === '#/' ? ' aria-current="page"' : '') + '>Home</a>';
  h += '<a class="nl' + (hash.startsWith('#/search') ? ' on' : '') + '" href="#/search">Search</a>';
  h += '<div class="slabel">Courses</div>';
  courses().forEach(c => {
    const open = S.open[c.id] || c.id === activeCourse;
    h += '<div><button class="chead" data-act="toggle" data-id="' + c.id + '" aria-expanded="' + !!open + '"><span class="dot" style="background:' + c.color + '" aria-hidden="true"></span>' + esc(c.short || c.name) + ic('chev') + '</button>';
    if (open) {
      h += '<a class="nl sub' + (hash === '#/c/' + c.id ? ' on' : '') + '" href="#/c/' + c.id + '">Overview &amp; practice test</a>';
      unitsOf(c.id).forEach(u => {
        const on = hash.startsWith('#/u/') && parts[2] === u.id;
        h += '<a class="nl sub' + (on ? ' on' : '') + '" href="#/u/' + u.id + '"' + (on ? ' aria-current="page"' : '') + '>' + esc(u.label) + '</a>';
      });
    }
    h += '</div>';
  });
  h += '<div class="sgap"></div>';
  if (sideForm) h += '<form class="sideform" data-submit="newcourse" autocomplete="off"><label class="sr" for="nc">Course name</label><input id="nc" name="course" type="text" placeholder="Course name…" required><div class="row"><button class="btn primary sm" type="submit">Create Course</button><button class="btn sm" type="button" data-act="cancelcourse">Cancel</button></div></form>';
  else h += '<button class="nl" data-act="newcourse">+ New course</button>';
  h += '<a class="nl' + (hash.startsWith('#/settings') ? ' on' : '') + '" href="#/settings">Settings &amp; backup</a>';
  $('#side').innerHTML = h;
  if (sideForm) $('#nc').focus();
}

function setMain(html) { main.innerHTML = html; window.scrollTo(0, 0); }

/* ---------------- router ---------------- */
let study = null, quiz = null, browse = null, learn = null, ui = {}, lastHash = location.hash;
function route() {
  study = null; quiz = null; browse = null; learn = null; ui = {};
  lastHash = location.hash;
  const h = location.hash.slice(1) || '/';
  const qi = h.indexOf('?');
  const path = qi < 0 ? h : h.slice(0, qi);
  const qs = qi < 0 ? '' : h.slice(qi + 1);
  const p = path.split('/').filter(Boolean);
  document.body.classList.remove('menu');
  let ac = null;
  if (p[0] === 'u') { const u = getUnit(p[1]); if (u) ac = u.course; }
  if (p[0] === 'c') ac = p[1];
  renderSide(ac);
  if (!p.length) return home();
  if (p[0] === 'c') return coursePage(p[1]);
  if (p[0] === 'u') return unitPage(p[1], p[2] || 'notes');
  if (p[0] === 'practice') return practiceSetup(p[1]);
  if (p[0] === 'search') return searchPage(decodeURIComponent((qs.match(/q=([^&]*)/) || [])[1] || ''));
  if (p[0] === 'settings') return settingsPage();
  home();
}

/* ---------------- home ---------------- */
function home() {
  docTitle('');
  const us = allUnits();
  let due = 0, mastered = 0, totalCards = 0, quizzes = 0;
  us.forEach(u => { const s = cardStats(u); due += s.due; mastered += s.mastered; totalCards += s.total; });
  Object.keys(S.qh).forEach(k => { quizzes += S.qh[k].n || 0; });
  let h = '<div class="page-head"><h1>Today</h1><p class="summary tnum">' + fmt.format(due) + ' cards due · ' + fmt.format(mastered) + ' of ' + fmt.format(totalCards) + ' cards mastered · ' + fmt.format(quizzes) + ' quizzes taken</p></div>';
  const rec = S.recent.map(getUnit).filter(Boolean).slice(0, 4);
  if (rec.length) h += '<h2 class="sh">Continue</h2><div class="ulist">' + rec.map(unitRow).join('') + '</div>';
  h += '<h2 class="sh">Courses</h2><div class="clist2">';
  courses().forEach(c => {
    const cus = unitsOf(c.id); let m = 0, t = 0, q = 0;
    cus.forEach(u => { const s = cardStats(u); m += s.mastered; t += s.total; q += u.quiz.length; });
    const pct = t ? Math.round(100 * m / t) : 0;
    h += '<a class="crow" href="#/c/' + c.id + '"><span class="dot" style="background:' + c.color + '" aria-hidden="true"></span><span><b>' + esc(c.name) + '</b><br><span class="muted small tnum">' + cus.length + ' units · ' + fmt.format(t) + ' flashcards · ' + fmt.format(q) + ' quiz questions</span></span><span class="meter" aria-hidden="true"><i style="width:' + pct + '%"></i></span><span class="pct tnum">' + pct + '%</span></a>';
  });
  h += '</div>';
  setMain(h);
}

function unitRow(u) {
  const s = cardStats(u);
  const qh = S.qh['u:' + u.id];
  const c = course(u.course);
  return '<a class="urow" href="#/u/' + u.id + '"><span class="num" aria-hidden="true">' + (u.n || '•') + '</span><span style="flex:1;min-width:0"><b>' + esc(u.title) + '</b><span class="muted small" style="display:block">' + esc(c.short || c.name) + '</span>' +
    '<span class="chips"><span class="chip">' + (u.notes ? 'Notes' : 'No notes') + '</span><span class="chip tnum' + (s.mastered && s.mastered === s.total ? ' ok' : '') + '">' + s.total + ' cards' + (s.total ? ' · ' + s.mastered + ' mastered' : '') + '</span><span class="chip tnum' + (qh ? ' ok' : '') + '">' + u.quiz.length + ' questions' + (qh ? ' · best ' + qh.best + '%' : '') + '</span>' + (u.frq.length ? '<span class="chip tnum">' + u.frq.length + ' FRQ</span>' : '') + '</span></span></a>';
}

/* ---------------- course page ---------------- */
function coursePage(cid) {
  const c = course(cid); if (!c) return home();
  docTitle(c.name);
  const us = unitsOf(cid);
  let cards = 0, qs = 0;
  us.forEach(u => { cards += u.cards.length; qs += u.quiz.length; });
  let h = '<div class="crumbs"><a href="#/">Home</a> / Course</div><div class="unit-head"><h1>' + esc(c.name) + '</h1><p class="summary tnum">' + us.length + ' units · ' + fmt.format(cards) + ' flashcards · ' + fmt.format(qs) + ' quiz questions</p></div>';
  h += '<div class="toolbar" style="margin-top:16px"><a class="btn primary" href="#/practice/' + cid + '">Take a Practice Test</a><button class="btn" data-act="newunit">' + ic('plus', 'sm') + ' Add unit</button>' + (!KC.courses.includes(c) ? '<button class="btn bad" data-act="delcourse" data-id="' + cid + '">Delete course</button>' : '') + '</div>';
  if (ui.addUnit) h += '<form class="inline-form" data-submit="newunit" data-id="' + cid + '" autocomplete="off"><label class="sr" for="nu">Unit title</label><input id="nu" name="unit" type="text" placeholder="Unit title, e.g. Unit 10: Review…" required><button class="btn primary" type="submit">Create Unit</button><button class="btn" type="button" data-act="newunit">Cancel</button></form>';
  if (!us.length) h += '<div class="empty"><p>No units in this course yet.</p><p class="small">Add your first unit to start writing notes, flashcards, and quizzes.</p></div>';
  else h += '<div class="ulist">' + us.map(unitRow).join('') + '</div>';
  setMain(h);
  if (ui.addUnit) $('#nu').focus();
}

/* ---------------- unit page ---------------- */
function unitPage(id, tab) {
  const u = getUnit(id); if (!u) return home();
  S.recent = [id].concat(S.recent.filter(x => x !== id)).slice(0, 8); save();
  const c = course(u.course);
  docTitle(u.label);
  const tabs = [['notes', 'Notes', ''], ['cards', 'Flashcards', u.cards.length], ['quiz', 'Quiz', u.quiz.length], ['frq', 'Free response', u.frq.length]];
  let h = '<div class="crumbs"><a href="#/c/' + c.id + '">' + esc(c.name) + '</a> / ' + esc(u.custom ? u.title : 'Unit ' + u.n) + '</div><div class="unit-head"><h1>' + esc(u.label) + '</h1></div>';
  h += '<nav class="tabs" aria-label="Unit sections">' + tabs.map(t => '<a class="' + (t[0] === tab ? 'on' : '') + '" href="#/u/' + id + '/' + t[0] + '"' + (t[0] === tab ? ' aria-current="page"' : '') + '>' + t[1] + (t[2] !== '' ? '<span class="n">' + t[2] + '</span>' : '') + '</a>').join('') + '</nav><div id="pane"></div>';
  setMain(h);
  if (tab === 'cards') paneCards(u); else if (tab === 'quiz') paneQuiz(u); else if (tab === 'frq') paneFrq(u); else paneNotes(u);
}
function curUnitId() { return (location.hash.match(/^#\/u\/([^/?]+)/) || [])[1]; }
function curTab() { return location.hash.split('/')[3] || 'notes'; }

/* ---- notes ---- */
function paneNotes(u) {
  const pane = $('#pane');
  if (ui.edit) {
    pane.innerHTML = '<div class="toolbar">' +
      '<button class="btn sm" data-act="ins" data-ins="## " aria-label="Insert section heading">Section</button>' +
      '<button class="btn sm" data-act="ins" data-ins="### " aria-label="Insert subsection heading">Subsection</button>' +
      '<button class="btn sm" data-act="ins" data-ins="**" aria-label="Bold key term">Key term</button>' +
      '<button class="btn sm" data-act="ins" data-ins="- " aria-label="Insert bullet">Bullet</button>' +
      '<button class="btn sm" data-act="ins" data-ins=":::exam Exam Focus\\nTypical question patterns:\\n- \\nCommon mistakes:\\n- \\n:::\\n">Exam box</button>' +
      '<button class="btn sm" data-act="ins" data-ins=":::tip\\n\\n:::\\n">Tip box</button><span class="sp"></span>' +
      (u.edited ? '<button class="btn sm bad" data-act="resetnotes">Reset to original</button>' : '') +
      '<button class="btn primary sm" data-act="doneedit">Finish Editing</button></div>' +
      '<div class="split"><div><label class="sr" for="ed">Note text</label><textarea class="ed" id="ed" spellcheck="true"></textarea></div><div class="preview note" id="pv" aria-label="Preview"></div></div>' +
      '<p class="muted small">Changes save automatically. Use <code>## Heading</code> for collapsible sections, <code>**term**</code> for key terms (they become flashcards and “test myself” blanks), <code>:::exam … :::</code> for callout boxes, and <code>| a | b |</code> for tables.</p>';
    const ed = $('#ed'); ed.value = u.notes;
    const upd = () => { $('#pv').innerHTML = MD.render(ed.value).html; };
    upd();
    ed.addEventListener('input', () => { setField(u.id, 'notes', ed.value); clearTimeout(upd.t); upd.t = setTimeout(upd, 150); });
    return;
  }
  const r = MD.render(u.notes);
  let h = '';
  if (ui.gen) {
    h += '<div class="panel" style="margin-bottom:16px"><b>Add ' + ui.gen.length + ' draft flashcards from your bold terms?</b><p class="muted small" style="margin:4px 0 0">Untick any you do not want.</p><div class="genlist">' +
      ui.gen.map((c, i) => '<label class="chk"><input type="checkbox" class="gc" data-i="' + i + '" checked><span><b>' + esc(c[0]) + '</b><br><span class="muted">' + esc(c[1]) + '</span></span></label>').join('') +
      '</div><div class="row"><button class="btn primary" data-act="addgen">Add Selected Cards</button><button class="btn" data-act="cancelgen">Cancel</button></div></div>';
  }
  h += '<div class="toolbar"><button class="btn sm" data-act="editnotes">' + ic('edit', 'sm') + ' Edit notes</button><button class="btn sm" data-act="gencards">Make flashcards from bold terms</button><button class="btn sm' + (ui.test ? ' on' : '') + '" data-act="testmode" aria-pressed="' + !!ui.test + '">Test myself (hide terms)</button><button class="btn sm" data-act="collapse">Collapse all</button><button class="btn sm" data-act="expand">Expand all</button><button class="btn sm" data-act="dlnotes">Download .md</button><button class="btn sm" data-act="print">Print</button></div>';
  if (!u.notes.trim()) h += '<div class="empty"><p>No notes in this unit yet.</p><button class="btn primary" data-act="editnotes">Write Notes</button></div>';
  else h += '<div class="notes-wrap"><article class="note' + (ui.test ? ' test-mode' : '') + '" id="note">' + r.html + '</article><nav class="toc" aria-label="In this unit"><span class="toc-h">In this unit</span>' + r.toc.map(t => '<button data-act="goto" data-id="' + t.id + '">' + esc(t.text) + '</button>').join('') + '</nav></div>';
  pane.innerHTML = h;
}

/* ---- flashcards ---- */
function paneCards(u) {
  const pane = $('#pane');
  if (ui.edit) {
    pane.innerHTML = '<p class="muted">One card per line: <code>term :: definition</code>. Paste as many as you like.</p><label class="sr" for="ed">Flashcards, one per line</label><textarea class="ed" id="ed" style="min-height:55vh" spellcheck="false"></textarea><div class="row" style="margin-top:10px">' + (u.edited ? '<button class="btn bad" data-act="resetcards">Reset to original</button>' : '') + '<span class="sp"></span><button class="btn" data-act="cancelcards">Cancel</button><button class="btn primary" data-act="savecards">Save Cards</button></div>';
    $('#ed').value = u.cards.map(c => c[0].replace(/\n/g, ' ') + ' :: ' + c[1].replace(/\n/g, ' ')).join('\n');
    return;
  }
  if (!u.cards.length) { pane.innerHTML = '<div class="empty"><p>No flashcards yet.</p><div class="row" style="justify-content:center"><button class="btn primary" data-act="editcards">Add Flashcards</button><a class="btn" href="#/u/' + u.id + '/notes">Generate from notes</a></div></div>'; return; }
  const s = cardStats(u);
  const o = S.opt;
  const pm = Math.round(100 * s.mastered / s.total), pl = Math.round(100 * s.learning / s.total);
  let h = '<div class="panel"><div class="seg" role="img" aria-label="' + s.mastered + ' mastered, ' + s.learning + ' learning, ' + s.nw + ' new"><i class="m" style="width:' + pm + '%"></i><i class="l" style="width:' + pl + '%"></i></div><div class="legend tnum"><span>' + s.mastered + ' mastered</span><span>' + s.learning + ' learning</span><span>' + s.nw + ' new</span><span>' + s.due + ' due</span></div>' +
    '<div class="opts"><label><input type="checkbox" id="o-shuf"' + (o.shuf !== false ? ' checked' : '') + '> Shuffle</label><label><input type="checkbox" id="o-star"' + (o.star ? ' checked' : '') + '> Starred only</label></div>' +
    '<div class="modes">' + modeBlock('learnstart', 'Learn', 'Multiple choice, then typing, until you master every card.' + learnSummary(u),
      '<label><input type="checkbox" id="l-mc"' + (o.mc !== false ? ' checked' : '') + '> Multiple choice</label><label><input type="checkbox" id="l-wr"' + (o.wr !== false ? ' checked' : '') + '> Written</label>', true) +
      modeBlock('browse', 'Flip through', 'Go through the set card by card. Nothing to grade.',
      '<label><input type="checkbox" id="o-rev"' + (o.rev ? ' checked' : '') + '> Start with definition</label>') +
      modeBlock('study', 'Know / still learning', 'Sort cards and repeat the ones you miss.',
      '<label><input type="checkbox" id="o-due"' + (o.due ? ' checked' : '') + '> Only cards due</label>') + '</div>' +
    '<div class="row"><button class="btn" data-act="editcards">' + ic('edit', 'sm') + ' Edit cards</button><button class="btn" data-act="dlcards">Export</button><span class="sp"></span>' + (S.learn[u.id] ? '<button class="btn sm" data-act="learnreset">Restart Learn</button>' : '') + '<button class="btn bad sm" data-act="resetprog">Reset progress</button></div></div>';
  h += '<h2 class="sh">All cards</h2><div class="panel cardlist" style="padding:6px 0">';
  u.cards.forEach((c, i) => {
    const on = S.star[u.id + '|' + c[0]];
    h += '<div class="item"><div>' + MD.inline(c[0]) + '</div><div class="muted">' + MD.inline(c[1]) + '</div><button class="star' + (on ? ' on' : '') + '" data-act="star" data-i="' + i + '" aria-label="' + (on ? 'Unstar' : 'Star') + ' card: ' + esc(MD.strip(c[0])) + '" aria-pressed="' + !!on + '">' + ic('star') + '</button></div>';
  });
  h += '</div>';
  pane.innerHTML = h;
}

function modeBlock(act, name, desc, extra, primary) {
  return '<div class="mode"><button class="btn' + (primary ? ' primary' : '') + '" data-act="' + act + '">' + name + '</button><div class="mode-text"><span class="muted small">' + desc + '</span><span class="mode-opts">' + extra + '</span></div></div>';
}
function readOpts() {
  const opt = { shuf: $('#o-shuf').checked, due: $('#o-due').checked, star: $('#o-star').checked, rev: $('#o-rev').checked, mc: $('#l-mc').checked, wr: $('#l-wr').checked };
  S.opt = Object.assign(S.opt, opt); save();
  return opt;
}
function pickCards(u, opt, useDue) {
  let idx = u.cards.map((c, i) => i);
  if (opt.star) idx = idx.filter(i => S.star[u.id + '|' + u.cards[i][0]]);
  if (useDue && opt.due) idx = idx.filter(i => { const p = pget(u.id, u.cards[i][0]); return !p || p.d <= today(); });
  if (!idx.length) { toast(useDue ? 'No cards match those options. Untick “Only cards due” or “Starred only”.' : 'No starred cards yet. Untick “Starred only” or star some cards.'); return null; }
  return opt.shuf ? shuffle(idx) : idx;
}
function startStudy() {
  const u = getUnit(curUnitId());
  const opt = readOpts();
  const idx = pickCards(u, opt, true);
  if (idx) beginStudy(u.id, idx, opt);
}
/* two-sided card used by both flashcard modes */
function flipHTML(flipped, c, rev) {
  const front = rev ? c[1] : c[0], back = rev ? c[0] : c[1];
  return '<button class="flip' + (flipped ? ' flipped' : '') + '" id="flip" data-act="flip" aria-label="Flip card. Showing ' + (flipped ? 'answer' : 'question') + '"><span class="inner"><span class="face front" aria-hidden="' + flipped + '"><span class="lab">' + (rev ? 'Definition' : 'Term') + '</span>' + MD.inline(front) + '</span><span class="face back" aria-hidden="' + !flipped + '"><span class="lab">' + (rev ? 'Term' : 'Definition') + '</span>' + MD.inline(back) + '</span></span></button>';
}
function starButton(uid, front) {
  const on = !!S.star[uid + '|' + front];
  return '<button class="star' + (on ? ' on' : '') + '" data-act="starcur" aria-label="' + (on ? 'Unstar' : 'Star') + ' this card" aria-pressed="' + on + '">' + ic('star') + '</button>';
}

/* ---- flip through: no grading ---- */
function startBrowse() {
  const u = getUnit(curUnitId());
  const opt = readOpts();
  const idx = pickCards(u, opt, false);
  if (!idx) return;
  browse = { uid: u.id, order: idx, i: 0, flipped: false, opt };
  renderBrowse();
}
function renderBrowse() {
  const b = browse, u = getUnit(b.uid), n = b.order.length;
  if (b.i >= n) {
    docTitle('End of set');
    setMain('<div class="fullpage"><h1>That’s the whole set</h1><p class="muted tnum">You went through ' + n + ' cards.</p><div class="row"><button class="btn primary" data-act="browseagain">Go Through Again</button><button class="btn" data-act="browseprev">Back to Last Card</button><a class="btn" href="#/u/' + u.id + '/cards">Back to Unit</a></div></div>');
    return;
  }
  docTitle('Flip through ' + u.label);
  const c = u.cards[b.order[b.i]];
  setMain('<div class="fullpage"><div class="sbar"><a class="btn sm" href="#/u/' + u.id + '/cards">' + ic('x', 'sm') + ' Exit</a><div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="' + n + '" aria-valuenow="' + (b.i + 1) + '"><i style="width:' + Math.round(100 * (b.i + 1) / n) + '%"></i></div><span class="muted small tnum">' + (b.i + 1) + ' / ' + n + '</span>' + starButton(u.id, c[0]) + '</div>' +
    flipHTML(b.flipped, c, b.opt.rev) +
    '<div class="sact"><button class="btn" data-act="browseprev"' + (b.i ? '' : ' disabled') + '>' + ic('arrow', 'sm back') + ' Previous</button><button class="btn primary" data-act="browsenext">' + (b.i === n - 1 ? 'Finish' : 'Next') + ' ' + ic('arrow', 'sm') + '</button></div>' +
    '<p class="hint">Space or ↑ ↓ flips · ← previous · → next · S stars</p></div>');
  const f = $('#flip'); if (f) f.focus({ preventScroll: true });
}
function moveBrowse(d) {
  if (!browse) return;
  const i = Math.max(0, Math.min(browse.order.length, browse.i + d));
  if (i === browse.i) return;
  browse.i = i; browse.flipped = false; renderBrowse();
}

/* ---- learn mode ---- */
const ROUND = 7;
// fronts that read as questions or descriptions can't fairly be typed from memory
const QUESTIONY = /\?\s*$|^(why|how|what|where|which|does|do|is|are|can|who|when)\b/i;
const DESCRIPTIVE = /^(effects?|examples?|sources?|ways|factors|steps|number|common|reading|interpreting|describing|choosing|conditions|properties|traits|methods|strategies|relationship|using|finding|computing|checking|meaning|purpose|causes?|benefits|if|comparing|telling|getting|subtracting|estimating)\b|\bvs\.?\s|[:=]/i;
const asksFront = front => QUESTIONY.test(front) || DESCRIPTIVE.test(front);
const plainAscii =s => !/[^\x00-\x7f]/.test(s.normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[’‘“”–—−×]/g, ''));
function norm(s) {
  return MD.strip(String(s)).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}
function canType(front) { return front.length <= 45 && !QUESTIONY.test(front) && !DESCRIPTIVE.test(front) && plainAscii(front) && !!norm(front); }
// accepted spellings: the term, the term without "(…)", and an abbreviation inside "(…)"
function variants(front) {
  const out = [front];
  const bare = front.replace(/\s*\([^)]*\)/g, '').trim();
  if (bare && bare !== front) out.push(bare);
  (front.match(/\(([^)]*)\)/g) || []).forEach(p => { const in_ = p.slice(1, -1); if (/^[A-Z0-9₀-₉]{1,8}$/.test(in_)) out.push(in_); });
  return out.map(norm).filter(Boolean);
}
function editDistance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
// returns 'exact', 'close' (one-letter typo) or '' (wrong)
function checkTyped(typed, front, otherFronts) {
  const t = norm(typed); if (!t) return '';
  const squash = s => s.replace(/ /g, '');
  const targets = variants(front);
  if (targets.some(x => squash(x) === squash(t))) return 'exact';
  if (otherFronts.some(f => variants(f).includes(t))) return '';   // they typed a different term
  const numbers = s => s.split(' ').filter(w => /^(i{1,3}|iv|v|\d+)$/.test(w)).join(',');
  const close = targets.some(x => x.length >= 8 && x[0] === t[0] && x.split(' ').length === t.split(' ').length && numbers(x) === numbers(t) && editDistance(t, x) === 1);
  return close ? 'close' : '';
}
function stepsFor(front, types) {
  const written = types.wr && canType(front);
  if (types.mc && written) return ['mc', 'written'];
  if (types.mc) return ['mc', 'mc'];
  return written ? ['written'] : ['mc'];
}
function lget(uid) { return S.learn[uid] || (S.learn[uid] = { s: {}, m: {} }); }
function learnSummary(u) {
  const d = S.learn[u.id]; if (!d) return '';
  const types = { mc: S.opt.mc !== false, wr: S.opt.wr !== false };
  const done = u.cards.filter(c => (d.s[c[0]] || 0) >= stepsFor(c[0], types).length).length;
  return ' <b class="tnum">' + done + ' of ' + u.cards.length + ' mastered.</b>';
}
function startLearn() {
  const u = getUnit(curUnitId());
  const opt = readOpts();
  if (!opt.mc && !opt.wr) { toast('Pick at least one question type for Learn.'); return; }
  const order = pickCards(u, opt, false);
  if (order) beginLearn(u.id, order, { mc: opt.mc, wr: opt.wr }, opt);
}
function beginLearn(uid, order, types, opt) {
  lget(uid); save();
  learn = { uid, order, types, opt, round: [], pos: 0, q: null, res: [], roundNo: 0 };
  nextRound();
}
const stepOf = (u, i) => lget(u.id).s[u.cards[i][0]] || 0;
const isLearned = (u, i) => stepOf(u, i) >= stepsFor(u.cards[i][0], learn.types).length;
function nextRound() {
  const u = getUnit(learn.uid), d = lget(u.id);
  const rem = learn.order.filter(i => !isLearned(u, i));
  if (!rem.length) { learn.q = null; renderLearnEnd(true); return; }
  // cards already in progress (or missed) come back before new ones
  const seen = i => stepOf(u, i) > 0 || d.m[u.cards[i][0]];
  const queue = rem.filter(seen).concat(rem.filter(i => !seen(i)));
  learn.round = shuffle(queue.slice(0, ROUND)); learn.pos = 0; learn.res = []; learn.roundNo++;
  makeQuestion();
}
function makeQuestion() {
  const u = getUnit(learn.uid), i = learn.round[learn.pos], c = u.cards[i];
  const steps = stepsFor(c[0], learn.types), k = stepOf(u, i), type = steps[Math.min(k, steps.length - 1)];
  const isQ = asksFront(c[0]);
  // "front" prompts show the term; otherwise show the definition and ask for the term
  const front = type === 'mc' && (isQ || (steps[0] === 'mc' && steps[1] === 'mc' && k === 0));
  const q = { i, type, front, answered: false, prompt: front ? c[0] : hideTerm(c[1], c[0]), answer: front ? c[1] : c[0] };
  if (type === 'mc') {
    const side = front ? 1 : 0;
    const same = u.cards.filter((x, j) => j !== i && asksFront(x[0]) === isQ);
    const rest = u.cards.filter((x, j) => j !== i && asksFront(x[0]) !== isQ);
    let pool = shuffle(same).concat(shuffle(rest));
    if (pool.length < 3) pool = pool.concat(shuffle(unitsOf(u.course).filter(x => x.id !== u.id).flatMap(x => x.cards)));
    const wrong = [];
    // skip any card that shares the prompt: its answer would also be correct
    for (const x of pool) { if (wrong.length === 3) break; if (x[1 - side] !== c[1 - side] && x[side] !== q.answer && !wrong.includes(x[side])) wrong.push(x[side]); }
    q.choices = shuffle([q.answer].concat(wrong));
  }
  learn.q = q; renderLearn();
}
// don't let the definition give the term away
function hideTerm(def, term) {
  const bare = term.replace(/\s*\([^)]*\)/g, '').trim();
  if (bare.length < 4) return def;
  return def.replace(new RegExp('(^|[^A-Za-z])' + bare.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z])', 'gi'), '$1_____');
}
function learnBar(u) {
  let done = 0, total = 0, learned = 0;
  learn.order.forEach(i => { const n = stepsFor(u.cards[i][0], learn.types).length; total += n; done += Math.min(n, stepOf(u, i)); if (isLearned(u, i)) learned++; });
  return '<div class="sbar"><a class="btn sm" href="#/u/' + u.id + '/cards">' + ic('x', 'sm') + ' Exit</a><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '"><i style="width:' + Math.round(100 * done / total) + '%"></i></div><span class="muted small tnum">' + learned + ' / ' + learn.order.length + ' mastered</span></div>';
}
function renderLearn() {
  const u = getUnit(learn.uid), q = learn.q;
  docTitle('Learn ' + u.label);
  const label = q.type === 'written' ? 'Type the term' : (q.front ? (asksFront(u.cards[q.i][0]) ? 'Choose the answer' : 'Choose the definition') : 'Choose the term');
  let h = '<div class="fullpage">' + learnBar(u) + '<div class="qcard"><div class="muted small tnum" style="margin-bottom:8px">Round ' + learn.roundNo + ' · ' + (learn.pos + 1) + ' of ' + learn.round.length + ' · ' + label + '</div><div class="qtext">' + MD.inline(q.prompt) + '</div>';
  if (q.type === 'mc') {
    q.choices.forEach((c, n) => {
      const cls = q.answered ? (c === q.answer ? ' right' : (c === q.given ? ' wrong' : '')) : '';
      h += '<button class="choice' + cls + '" data-act="lpick" data-i="' + n + '"' + (q.answered ? ' disabled' : '') + '><span class="k" aria-hidden="true">' + (n + 1) + '</span><span>' + MD.inline(c) + '</span></button>';
    });
    if (!q.answered) h += '<div class="row"><span class="sp"></span><button class="btn sm" data-act="ldunno">Don’t know</button></div>';
  } else {
    h += '<form class="answer" data-submit="learnanswer" autocomplete="off"><label class="sr" for="la">Your answer</label><input id="la" name="answer" type="text" placeholder="Type the term…" spellcheck="false" autocapitalize="off" value="' + esc(q.given || '') + '"' + (q.answered ? ' readonly' : '') + '>' + (q.answered ? '' : '<div class="row"><button class="btn primary" type="submit">Answer</button><button class="btn" type="button" data-act="ldunno">Don’t know</button></div>') + '</form>';
  }
  if (q.answered) {
    const msg = q.ok ? (q.close ? '<b>Close enough.</b> Correct spelling: ' + MD.inline(q.answer) : '<b>Correct.</b>') : '<b>Not quite.</b> Correct answer: ' + MD.inline(q.answer);
    h += '<div class="why ' + (q.ok ? 'ok' : 'no') + '" role="status">' + msg + '</div><div class="row" style="margin-top:16px">' + (!q.ok && q.type === 'written' && q.given ? '<button class="btn sm" data-act="loverride">I was right</button>' : '') + '<span class="sp"></span><button class="btn primary" data-act="lnext">Continue ' + ic('arrow', 'sm') + '</button></div>';
  }
  h += '</div><p class="hint">' + (q.type === 'mc' ? 'Press 1–' + q.choices.length + ' to answer · Enter to continue' : 'Enter to answer, then Enter to continue') + '</p></div>';
  setMain(h);
  const f = q.answered ? $('[data-act=lnext]') : $('#la'); if (f) f.focus({ preventScroll: true });
}
// record a result; `before` lets "I was right" replace an earlier miss cleanly
function scoreLearn(ok) {
  const u = getUnit(learn.uid), q = learn.q, f = u.cards[q.i][0], d = lget(u.id);
  if (!q.before) q.before = { s: d.s[f] || 0, m: !!d.m[f], p: JSON.stringify(pget(u.id, f) || null) };
  const b = q.before, p = JSON.parse(b.p);
  S.prog[u.id] = S.prog[u.id] || {};
  if (p) S.prog[u.id][f] = p; else delete S.prog[u.id][f];
  if (ok) {
    d.s[f] = b.s + 1; if (b.m) d.m[f] = 1; else delete d.m[f];
    if (d.s[f] >= stepsFor(f, learn.types).length) {
      // finished with no misses counts as mastered for spaced repetition
      const cur = S.prog[u.id][f] || { b: 0, d: 0 };
      cur.b = Math.min(5, b.m ? Math.max(1, cur.b + 1) : Math.max(3, cur.b + 1));
      cur.d = today() + INTERVALS[cur.b]; S.prog[u.id][f] = cur;
    }
  } else { d.s[f] = b.s; d.m[f] = 1; pset(u.id, f, false); }
  learn.res[learn.pos] = { i: q.i, ok };
  q.ok = ok; q.answered = true; save();
}
function answerLearn(given, ok, close) {
  if (!learn || !learn.q || learn.q.answered) return;
  learn.q.given = given; learn.q.close = close; scoreLearn(ok); renderLearn();
}
function renderLearnEnd(all) {
  const u = getUnit(learn.uid);
  let nw = 0, fam = 0, done = 0;
  learn.order.forEach(i => { if (isLearned(u, i)) done++; else if (stepOf(u, i) > 0 || lget(u.id).m[u.cards[i][0]]) fam++; else nw++; });
  const n = learn.order.length;
  docTitle(all ? 'Set mastered' : 'Round complete');
  let h = '<div class="fullpage">' + (all ? '<h1>You’ve mastered this set</h1><p class="muted tnum">All ' + n + ' cards are done.</p>' : '<h1>Round ' + learn.roundNo + ' complete</h1><p class="muted tnum">' + learn.res.filter(r => r.ok).length + ' of ' + learn.res.length + ' correct this round.</p>') +
    '<div class="panel" style="margin:16px 0"><div class="seg" role="img" aria-label="' + done + ' mastered, ' + fam + ' still learning, ' + nw + ' new"><i class="m" style="width:' + (100 * done / n) + '%"></i><i class="l" style="width:' + (100 * fam / n) + '%"></i></div><div class="legend tnum"><span>' + done + ' mastered</span><span>' + fam + ' still learning</span><span>' + nw + ' new</span></div></div>' +
    '<div class="row">' + (all ? '<button class="btn primary" data-act="learnagain">Learn Again</button>' : '<button class="btn primary" data-act="lround">Continue ' + ic('arrow', 'sm') + '</button>') + '<a class="btn" href="#/u/' + u.id + '/cards">Back to Unit</a></div>';
  if (!all) h += '<div class="panel" style="margin-top:16px">' + learn.res.map(r => '<div class="rev"><span class="tag ' + (r.ok ? 'ok' : 'no') + '">' + (r.ok ? 'Correct' : 'Missed') + '</span><b>' + MD.inline(u.cards[r.i][0]) + '</b><div class="small muted" style="margin-top:4px">' + MD.inline(u.cards[r.i][1]) + '</div></div>').join('') + '</div>';
  setMain(h + '</div>');
  const f = $('[data-act=lround], [data-act=learnagain]'); if (f) f.focus({ preventScroll: true });
}
function beginStudy(uid, idx, opt) {
  study = { uid, queue: idx.slice(), total: idx.length, know: [], learn: [], flipped: false, opt, hist: [] };
  renderStudy();
}
function renderStudy() {
  const u = getUnit(study.uid);
  const st = study;
  if (!st.queue.length) {
    const learn = st.learn.filter(i => !st.know.includes(i));
    docTitle('Study complete');
    setMain('<div class="fullpage"><h1>Nice work</h1><p class="muted tnum">You went through ' + st.total + ' cards: ' + st.know.length + ' known, ' + learn.length + ' needed extra practice.</p>' +
      '<div class="row">' + (learn.length ? '<button class="btn primary" data-act="restudy">Study the ' + learn.length + ' Tricky Cards</button>' : '') + '<button class="btn" data-act="restart">Start Over</button><a class="btn" href="#/u/' + u.id + '/cards">Back to Unit</a></div></div>');
    return;
  }
  docTitle('Studying ' + u.label);
  const c = u.cards[st.queue[0]];
  const done = st.know.length;
  setMain('<div class="fullpage"><div class="sbar"><a class="btn sm" href="#/u/' + u.id + '/cards">' + ic('x', 'sm') + ' Exit</a><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + st.total + '" aria-valuenow="' + done + '"><i style="width:' + Math.round(100 * done / st.total) + '%"></i></div><span class="muted small tnum">' + done + ' / ' + st.total + ' known · ' + st.queue.length + ' left</span>' + starButton(u.id, c[0]) + '</div>' +
    flipHTML(st.flipped, c, st.opt.rev) +
    '<div class="sact"><button class="btn bad" data-act="learn">' + ic('x', 'sm') + ' Still learning</button><button class="btn good" data-act="know">' + ic('check', 'sm') + ' Know it</button></div>' +
    '<div class="row" style="justify-content:center;margin-top:12px"><button class="btn sm" data-act="undo"' + (st.hist.length ? '' : ' disabled') + '>' + ic('undo', 'sm') + ' Undo</button><button class="btn sm" data-act="skipcard">Skip</button></div>' +
    '<p class="hint">Space or ↑ ↓ flips · ← still learning · → know it · S stars · U undoes</p></div>');
  const f = $('#flip'); if (f) f.focus({ preventScroll: true });
}
function markCard(k) {
  const st = study; if (!st || !st.queue.length) return;
  const u = getUnit(st.uid);
  const i = st.queue.shift();
  const f = u.cards[i][0];
  st.hist.push({ i, k, prev: JSON.stringify(pget(st.uid, f) || null), wasLearn: st.learn.includes(i) });
  pset(st.uid, f, k);
  if (k) st.know.push(i); else { if (!st.learn.includes(i)) st.learn.push(i); st.queue.push(i); }
  st.flipped = false; renderStudy();
}
function undoCard() {
  const st = study; if (!st || !st.hist.length) return;
  const h = st.hist.pop(); const u = getUnit(st.uid); const f = u.cards[h.i][0];
  if (h.k) st.know = st.know.filter(x => x !== h.i);
  else { const p = st.queue.lastIndexOf(h.i); if (p >= 0) st.queue.splice(p, 1); if (!h.wasLearn) st.learn = st.learn.filter(x => x !== h.i); }
  st.queue.unshift(h.i);
  const prev = JSON.parse(h.prev); if (prev) S.prog[st.uid][f] = prev; else if (S.prog[st.uid]) delete S.prog[st.uid][f];
  save(); st.flipped = false; renderStudy();
}

/* ---- quiz pane ---- */
function paneQuiz(u) {
  const pane = $('#pane');
  if (ui.edit) {
    pane.innerHTML = '<p class="muted">Format: <code>Q: question</code>, then choices <code>A) …</code> (put <code>*</code> before the correct one, like <code>*B) …</code>), then an optional <code>Why: …</code>. Leave a blank line between questions.</p><label class="sr" for="ed">Quiz questions</label><textarea class="ed" id="ed" style="min-height:55vh" spellcheck="false"></textarea><div class="row" style="margin-top:10px">' + (u.edited ? '<button class="btn bad" data-act="resetquiz">Reset to original</button>' : '') + '<span class="sp"></span><button class="btn" data-act="cancelquiz">Cancel</button><button class="btn primary" data-act="savequiz">Save Questions</button></div>';
    $('#ed').value = quizToText(u.quiz);
    return;
  }
  if (!u.quiz.length) { pane.innerHTML = '<div class="empty"><p>No quiz questions yet.</p><button class="btn primary" data-act="editquiz">Add Questions</button></div>'; return; }
  const qh = S.qh['u:' + u.id], o = S.opt;
  pane.innerHTML = '<div class="panel"><h2 style="font-size:19px;margin-bottom:6px">' + u.quiz.length + ' practice questions</h2>' + (qh ? '<div class="muted tnum">Last: ' + qh.last + '% · Best: ' + qh.best + '% · Attempts: ' + qh.n + '</div>' : '<div class="muted">Not attempted yet.</div>') +
    '<div class="opts"><label><input type="checkbox" id="q-sq"' + (o.sq !== false ? ' checked' : '') + '> Shuffle questions</label><label><input type="checkbox" id="q-sc"' + (o.sc !== false ? ' checked' : '') + '> Shuffle answer choices</label><label><input type="checkbox" id="q-in"' + (o.inst !== false ? ' checked' : '') + '> Show answer after each question</label></div>' +
    '<div class="row"><button class="btn primary" data-act="startquiz">Start Quiz</button><button class="btn" data-act="editquiz">' + ic('edit', 'sm') + ' Edit questions</button></div></div>';
}
function quizToText(qs) {
  return qs.map(q => 'Q: ' + q[0].replace(/\n/g, ' ') + '\n' + q[1].map((c, i) => (i === q[2] ? '*' : '') + String.fromCharCode(65 + i) + ') ' + c).join('\n') + (q[3] ? '\nWhy: ' + q[3] : '')).join('\n\n');
}
function textToQuiz(t) {
  return t.replace(/\r/g, '').split(/\n\s*\n/).map(b => {
    const lines = b.split('\n').map(l => l.trim()).filter(Boolean);
    let q = '', ch = [], ans = -1, why = '';
    lines.forEach(l => {
      let m;
      if ((m = l.match(/^Q:\s*(.*)/i))) q = m[1];
      else if ((m = l.match(/^(\*?)\s*[A-Za-z]\)\s*(.*)/))) { if (m[1]) ans = ch.length; ch.push(m[2]); }
      else if ((m = l.match(/^Why:\s*(.*)/i))) why = m[1];
      else if (!ch.length) q += ' ' + l;
    });
    return q && ch.length > 1 && ans >= 0 ? [q, ch, ans, why] : null;
  }).filter(Boolean);
}

function startQuiz(cfg) {
  const o = cfg.opts;
  const list = o.sq ? shuffle(cfg.qs) : cfg.qs.slice();
  quiz = { key: cfg.key, title: cfg.title, back: cfg.back, opts: o, orig: cfg.qs, i: 0, t0: Date.now(),
    items: list.map(q => ({ q: q[0], ch: (o.sc ? shuffle : (x => x))(q[1].map((t, i) => ({ t, ok: i === q[2] }))), why: q[3] || '', src: q[4] || '', pick: null, orig: q })) };
  renderQuiz();
}
function renderQuiz() {
  const z = quiz, it = z.items[z.i];
  docTitle(z.title);
  const answered = it.pick !== null, inst = z.opts.inst;
  let h = '<div class="fullpage"><div class="sbar"><a class="btn sm" href="' + z.back + '">' + ic('x', 'sm') + ' Exit</a><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + z.items.length + '" aria-valuenow="' + z.i + '"><i style="width:' + Math.round(100 * z.i / z.items.length) + '%"></i></div><span class="muted small tnum">' + (z.i + 1) + ' / ' + z.items.length + '</span></div><div class="qcard">';
  if (it.src) h += '<div class="muted small" style="margin-bottom:8px">' + esc(it.src) + '</div>';
  h += '<div class="qtext">' + MD.inline(it.q) + '</div>';
  it.ch.forEach((c, i) => {
    let cls = '';
    if (answered && inst) cls = c.ok ? ' right' : (it.pick === i ? ' wrong' : '');
    else if (answered && it.pick === i) cls = ' sel';
    h += '<button class="choice' + cls + '" data-act="pick" data-i="' + i + '"' + (answered && inst ? ' disabled' : '') + '><span class="k" aria-hidden="true">' + String.fromCharCode(65 + i) + '</span><span>' + MD.inline(c.t) + '</span></button>';
  });
  if (answered && inst) h += '<div class="why" role="status"><b>' + (it.ch[it.pick].ok ? 'Correct. ' : 'Not quite. ') + '</b>' + (it.why ? MD.inline(it.why) : '') + '</div>';
  h += '<div class="row" style="margin-top:16px"><span class="sp"></span><button class="btn primary" data-act="qnext"' + (answered ? '' : ' disabled') + '>' + (z.i === z.items.length - 1 ? 'Finish Quiz' : 'Next Question ' + ic('arrow', 'sm')) + '</button></div></div><p class="hint">Press 1–' + it.ch.length + ' to answer · Enter for next</p></div>';
  setMain(h);
}
function finishQuiz() {
  const z = quiz; const n = z.items.length;
  const right = z.items.filter(i => i.ch[i.pick].ok).length;
  const pct = Math.round(100 * right / n);
  const prev = S.qh[z.key] || { best: 0, n: 0 };
  S.qh[z.key] = { best: Math.max(prev.best, pct), last: pct, n: (prev.n || 0) + 1 }; save();
  const secs = Math.round((Date.now() - z.t0) / 1000);
  const missed = z.items.filter(i => !i.ch[i.pick].ok);
  docTitle('Results');
  let h = '<div class="fullpage"><h1>' + esc(z.title) + '</h1><div class="panel" style="text-align:center;margin:16px 0"><div class="score">' + pct + '%</div><div class="muted tnum">' + right + ' of ' + n + ' correct · ' + Math.floor(secs / 60) + 'm ' + (secs % 60) + 's</div><div class="row" style="justify-content:center;margin-top:16px">' +
    (missed.length ? '<button class="btn primary" data-act="retrymissed">Retry ' + missed.length + ' Missed</button>' : '') + '<button class="btn" data-act="retryall">Retake</button><a class="btn" href="' + z.back + '">Back</a></div></div><div class="panel">';
  z.items.forEach((it, i) => {
    const ok = it.ch[it.pick].ok, right = it.ch.find(c => c.ok);
    h += '<div class="rev"><span class="tag ' + (ok ? 'ok' : 'no') + '">' + (ok ? 'Correct' : 'Missed') + '</span><b>' + (i + 1) + '. ' + MD.inline(it.q) + '</b><div class="small" style="margin-top:6px">' + (ok ? '' : 'Your answer: ' + MD.inline(it.ch[it.pick].t) + '<br>') + 'Answer: <b>' + MD.inline(right.t) + '</b></div>' + (it.why ? '<div class="why">' + MD.inline(it.why) + '</div>' : '') + '</div>';
  });
  h += '</div></div>';
  setMain(h);
}

/* ---- FRQ ---- */
function paneFrq(u) {
  const pane = $('#pane');
  if (!u.frq.length) { pane.innerHTML = '<div class="empty"><p>No free-response prompts for this unit yet.</p></div>'; return; }
  pane.innerHTML = '<p class="muted">Write your answer first, then reveal the scoring guide and grade yourself honestly. Your draft saves automatically.</p>' + u.frq.map((f, i) =>
    '<div class="panel frq"><b>Question ' + (i + 1) + '</b><div class="note" style="margin:8px 0 12px">' + MD.render(f[0]).html + '</div><label class="sr" for="frq' + i + '">Your response to question ' + (i + 1) + '</label><textarea id="frq' + i + '" data-frq="' + u.id + '|' + i + '" placeholder="Type your response…" autocomplete="off">' + esc(S.frq[u.id + '|' + i] || '') + '</textarea><div class="row" style="margin-top:8px"><button class="btn sm" data-act="guide" data-i="' + i + '">Show scoring guide</button></div><div id="g' + i + '"></div></div>').join('');
}

/* ---- practice test ---- */
function practiceSetup(cid) {
  const c = course(cid); if (!c) return home();
  docTitle('Practice test');
  const us = unitsOf(cid).filter(u => u.quiz.length);
  const total = us.reduce((a, u) => a + u.quiz.length, 0);
  if (!total) { setMain('<div class="crumbs"><a href="#/c/' + cid + '">' + esc(c.name) + '</a> / Practice test</div><h1>Practice test</h1><div class="empty" style="margin-top:16px"><p>This course has no quiz questions yet.</p><a class="btn primary" href="#/c/' + cid + '">Back to Course</a></div>'); return; }
  setMain('<div class="crumbs"><a href="#/c/' + cid + '">' + esc(c.name) + '</a> / Practice test</div><h1>Practice test</h1><p class="muted tnum">Mix questions from any units. ' + fmt.format(total) + ' questions available.</p><div class="panel"><b>Units</b><div style="margin:8px 0 14px">' +
    us.map(u => '<label class="chk" style="border:0;padding:6px 0"><input type="checkbox" class="pu" value="' + u.id + '" checked> <span>' + esc(u.label) + ' <span class="muted small tnum">(' + u.quiz.length + ')</span></span></label>').join('') +
    '</div><div class="row"><label for="pn">Number of questions</label><input type="number" id="pn" name="count" min="1" max="' + total + '" value="' + Math.min(30, total) + '" inputmode="numeric" autocomplete="off" style="width:84px;padding:7px 10px;border-radius:8px;border:1px solid var(--line);background:var(--panel2)"></div>' +
    '<div class="opts"><label><input type="checkbox" id="pi"> Show answer after each question</label></div><button class="btn primary" data-act="startpractice" data-id="' + cid + '">Start Practice Test</button></div>');
}

/* ---- search ---- */
function searchPage(q) {
  docTitle('Search');
  $('#q').value = q;
  let h = '<h1>Search</h1>';
  if (!q.trim()) { setMain(h + '<p class="muted">Type above to search every note and flashcard.</p>'); return; }
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = s => words.every(w => s.toLowerCase().includes(w));
  const hl = s => { let r = esc(s); words.forEach(w => { r = r.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); }); return r; };
  let notes = '', cards = '', nc = 0, cc = 0;
  allUnits().forEach(u => {
    const plain = MD.strip(u.notes);
    if (nc < 25) {
      const sents = plain.split(/\n+/).filter(l => hit(l));
      if (sents.length) { nc++; notes += '<div class="res"><a href="#/u/' + u.id + '">' + esc(u.label) + '</a> <span class="muted small">· ' + esc(course(u.course).short) + ' · ' + sents.length + ' matching lines</span><div class="small muted" style="margin-top:4px">' + hl(sents[0].slice(0, 260)) + '</div></div>'; }
    }
    u.cards.forEach(c => { if (cc < 40 && hit(c[0] + ' ' + c[1])) { cc++; cards += '<div class="res"><b>' + hl(MD.strip(c[0])) + '</b><div class="small muted">' + hl(MD.strip(c[1])) + '</div><a class="small" href="#/u/' + u.id + '/cards">' + esc(u.label) + '</a></div>'; } });
  });
  h += '<h2 class="sh">Notes (' + nc + ')</h2><div class="panel" style="padding:0">' + (notes || '<div class="res muted">No matching notes. Try fewer or different words.</div>') + '</div><h2 class="sh">Flashcards (' + cc + ')</h2><div class="panel" style="padding:0">' + (cards || '<div class="res muted">No matching flashcards. Try fewer or different words.</div>') + '</div>';
  setMain(h);
}

/* ---- settings ---- */
function settingsPage() {
  docTitle('Settings');
  setMain('<h1>Settings &amp; backup</h1><div class="panel stack" style="margin-top:16px"><div><b>Theme</b><div class="row" style="margin-top:8px"><button class="btn' + (S.theme === 'dark' ? ' on' : '') + '" data-act="settheme" data-id="dark" aria-pressed="' + (S.theme === 'dark') + '">Dark</button><button class="btn' + (S.theme === 'light' ? ' on' : '') + '" data-act="settheme" data-id="light" aria-pressed="' + (S.theme === 'light') + '">Light</button></div></div>' +
    '<div><b>Backup</b><p class="muted small">Everything you edit, plus your flashcard progress and quiz scores, lives in this browser only. Export a backup now and then, especially before clearing browser data.</p><div class="row"><button class="btn primary" data-act="export">Export Backup (.json)</button><label class="btn" for="imp">Import Backup</label><input type="file" id="imp" accept=".json" class="sr"></div></div>' +
    '<div><b>Danger zone</b><div class="row" style="margin-top:8px"><button class="btn bad" data-act="resetall">Reset all my data</button></div></div></div>');
  $('#imp').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { const d = JSON.parse(r.result); if (typeof d !== 'object' || !d.over) throw 0; S = Object.assign(S, d); saveNow(); toast('Backup imported'); route(); } catch (x) { toast('That file is not a valid backup. Choose a .json file exported from this app.'); } };
    r.readAsText(f);
  };
}

function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
}

/* ---------------- actions ---------------- */
const A = {
  skiplink() { main.focus(); },
  menu() { document.body.classList.toggle('menu'); $('#menubtn').setAttribute('aria-label', document.body.classList.contains('menu') ? 'Close course menu' : 'Open course menu'); },
  theme() { S.theme = S.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); },
  settheme(el) { S.theme = el.dataset.id; applyTheme(); save(); settingsPage(); },
  toggle(el) { S.open[el.dataset.id] = !S.open[el.dataset.id]; save(); renderSide(); const b = $('.chead[data-id="' + el.dataset.id + '"]'); if (b) b.focus(); },
  goto(el) { const t = document.getElementById(el.dataset.id); if (t) { t.open = true; t.scrollIntoView({ block: 'start' }); } },
  collapse() { $$('details.sec').forEach(d => d.open = false); },
  expand() { $$('details.sec').forEach(d => d.open = true); },
  print() { A.expand(); window.print(); },
  testmode() { ui.test = !ui.test; const n = $('#note'); if (n) n.classList.toggle('test-mode', ui.test); const b = $('[data-act=testmode]'); b.classList.toggle('on', ui.test); b.setAttribute('aria-pressed', !!ui.test); },
  editnotes() { ui.edit = true; paneNotes(getUnit(curUnitId())); $('#ed').focus(); },
  doneedit() { ui.edit = false; paneNotes(getUnit(curUnitId())); },
  resetnotes() { if (confirm('Discard your edits to this note and restore the original?')) { const id = curUnitId(); if (S.over[id]) delete S.over[id].notes; save(); ui.edit = true; paneNotes(getUnit(id)); } },
  ins(el) {
    const ed = $('#ed'); const t = el.dataset.ins.replace(/\\n/g, '\n');
    const s = ed.selectionStart, e = ed.selectionEnd, sel = ed.value.slice(s, e);
    let out = t;
    if (t === '**') out = '**' + (sel || 'term') + '**';
    else if (t.startsWith('## ') || t.startsWith('### ') || t === '- ') out = (s && ed.value[s - 1] !== '\n' ? '\n' : '') + t + sel;
    ed.setRangeText(out, s, e, 'end'); ed.focus(); ed.dispatchEvent(new Event('input'));
  },
  dlnotes() { const u = getUnit(curUnitId()); download(u.id + '.md', u.notes, 'text/markdown'); },
  gencards() {
    const u = getUnit(curUnitId());
    const have = new Set(u.cards.map(c => c[0].toLowerCase()));
    const cand = MD.termCards(u.notes).filter(c => !have.has(c[0].toLowerCase()));
    if (!cand.length) { toast('No new bold terms found. Wrap key terms in **double asterisks** in your notes.'); return; }
    ui.gen = cand; paneNotes(u);
  },
  cancelgen() { ui.gen = null; paneNotes(getUnit(curUnitId())); },
  addgen() {
    const u = getUnit(curUnitId());
    const add = $$('.gc').filter(x => x.checked).map(x => ui.gen[+x.dataset.i]);
    ui.gen = null; setField(u.id, 'cards', u.cards.concat(add)); toast(add.length + ' cards added'); unitPage(u.id, 'notes');
  },
  editcards() { ui.edit = true; ui.dirty = false; paneCards(getUnit(curUnitId())); const e = $('#ed'); e.addEventListener('input', () => { ui.dirty = true; }); e.focus(); },
  cancelcards() { ui.edit = false; ui.dirty = false; paneCards(getUnit(curUnitId())); },
  savecards() {
    const cards = $('#ed').value.split('\n').map(l => { const k = l.indexOf(' :: '); return k > 0 ? [l.slice(0, k).trim(), l.slice(k + 4).trim()] : null; }).filter(c => c && c[0] && c[1]);
    if (!cards.length) { toast('No cards found. Write each card as “term :: definition”.'); return; }
    setField(curUnitId(), 'cards', cards); ui.edit = false; ui.dirty = false; toast(cards.length + ' cards saved'); route();
  },
  resetcards() { if (confirm('Restore the original flashcards for this unit?')) { const id = curUnitId(); if (S.over[id]) delete S.over[id].cards; save(); ui.edit = false; ui.dirty = false; route(); } },
  dlcards() { const u = getUnit(curUnitId()); download(u.id + '-cards.txt', u.cards.map(c => c[0] + ' :: ' + c[1]).join('\n')); },
  resetprog() { if (confirm('Reset flashcard and Learn progress for this unit?')) { delete S.prog[curUnitId()]; delete S.learn[curUnitId()]; save(); route(); } },
  browse: startBrowse,
  browsenext() { moveBrowse(1); },
  browseprev() { moveBrowse(-1); },
  browseagain() { const b = browse; browse = { uid: b.uid, order: b.opt.shuf ? shuffle(b.order) : b.order, i: 0, flipped: false, opt: b.opt }; renderBrowse(); },
  learnstart: startLearn,
  lpick(el) { const q = learn && learn.q; if (!q) return; const c = q.choices[+el.dataset.i]; answerLearn(c, c === q.answer); },
  ldunno() { answerLearn('', false); },
  loverride() { if (learn && learn.q && learn.q.answered) { learn.q.close = false; scoreLearn(true); renderLearn(); } },
  lnext() { if (!learn || !learn.q || !learn.q.answered) return; learn.pos++; if (learn.pos < learn.round.length) makeQuestion(); else { const u = getUnit(learn.uid); const all = learn.order.every(i => isLearned(u, i)); learn.q = null; renderLearnEnd(all); } },
  lround() { if (learn) nextRound(); },
  learnagain() { const l = learn; delete S.learn[l.uid]; save(); beginLearn(l.uid, l.opt.shuf ? shuffle(l.order) : l.order, l.types, l.opt); },
  learnreset() { if (confirm('Start Learn over for this unit? Your Learn progress will be cleared.')) { delete S.learn[curUnitId()]; save(); route(); } },
  star(el) { const u = getUnit(curUnitId()); const k = u.id + '|' + u.cards[+el.dataset.i][0]; if (S.star[k]) delete S.star[k]; else S.star[k] = 1; save(); const y = window.scrollY; paneCards(u); window.scrollTo(0, y); const b = $('.star[data-i="' + el.dataset.i + '"]'); if (b) b.focus({ preventScroll: true }); },
  starcur() {
    const m = study || browse; if (!m) return;
    const u = getUnit(m.uid), i = study ? study.queue[0] : browse.order[browse.i]; if (i === undefined) return;
    const k = u.id + '|' + u.cards[i][0]; if (S.star[k]) delete S.star[k]; else S.star[k] = 1; save();
    if (study) renderStudy(); else renderBrowse();
  },
  study: startStudy,
  flip() { const m = study || browse; if (!m) return; m.flipped = !m.flipped; const f = $('#flip'); if (f) { f.classList.toggle('flipped', m.flipped); $$('.face', f).forEach(x => x.setAttribute('aria-hidden', String(x.classList.contains('front') ? m.flipped : !m.flipped))); f.setAttribute('aria-label', 'Flip card. Showing ' + (m.flipped ? 'answer' : 'question')); } },
  know() { markCard(true); },
  learn() { markCard(false); },
  skipcard() { if (study && study.queue.length > 1) { study.queue.push(study.queue.shift()); study.flipped = false; renderStudy(); } },
  undo: undoCard,
  restudy() { const st = study; const idx = st.learn.filter(i => !st.know.includes(i)); beginStudy(st.uid, shuffle(idx), st.opt); },
  restart() { const st = study; const u = getUnit(st.uid); beginStudy(st.uid, (st.opt.shuf ? shuffle : (x => x))(u.cards.map((c, i) => i)), st.opt); },
  editquiz() { ui.edit = true; ui.dirty = false; paneQuiz(getUnit(curUnitId())); const e = $('#ed'); e.addEventListener('input', () => { ui.dirty = true; }); e.focus(); },
  cancelquiz() { ui.edit = false; ui.dirty = false; paneQuiz(getUnit(curUnitId())); },
  savequiz() { const qs = textToQuiz($('#ed').value); if (!qs.length) { toast('No valid questions found. Each needs “Q:”, at least two choices, and one marked with *.'); return; } setField(curUnitId(), 'quiz', qs); ui.edit = false; ui.dirty = false; toast(qs.length + ' questions saved'); route(); },
  resetquiz() { if (confirm('Restore original questions?')) { const id = curUnitId(); if (S.over[id]) delete S.over[id].quiz; save(); ui.edit = false; ui.dirty = false; route(); } },
  startquiz() {
    const u = getUnit(curUnitId());
    const o = { sq: $('#q-sq').checked, sc: $('#q-sc').checked, inst: $('#q-in').checked };
    S.opt = Object.assign(S.opt, { sq: o.sq, sc: o.sc, inst: o.inst }); save();
    startQuiz({ key: 'u:' + u.id, title: u.label + ' quiz', back: '#/u/' + u.id + '/quiz', qs: u.quiz, opts: o });
  },
  startpractice(el) {
    const cid = el.dataset.id; const ids = $$('.pu').filter(x => x.checked).map(x => x.value);
    if (!ids.length) { toast('Pick at least one unit.'); return; }
    let pool = [];
    ids.forEach(id => { const u = getUnit(id); u.quiz.forEach(q => pool.push([q[0], q[1], q[2], q[3], u.label])); });
    const n = Math.max(1, Math.min(pool.length, +$('#pn').value || 20));
    pool = shuffle(pool).slice(0, n);
    startQuiz({ key: 'p:' + cid, title: course(cid).name + ' practice test', back: '#/c/' + cid, qs: pool, opts: { sq: false, sc: true, inst: $('#pi').checked } });
  },
  pick(el) { const it = quiz.items[quiz.i]; if (quiz.opts.inst && it.pick !== null) return; it.pick = +el.dataset.i; renderQuiz(); const nb = $('[data-act=qnext]'); if (nb && !nb.disabled) nb.focus({ preventScroll: true }); },
  qnext() { if (quiz.items[quiz.i].pick === null) return; if (quiz.i === quiz.items.length - 1) finishQuiz(); else { quiz.i++; renderQuiz(); } },
  retryall() { startQuiz({ key: quiz.key, title: quiz.title, back: quiz.back, qs: quiz.orig, opts: quiz.opts }); },
  retrymissed() { const m = quiz.items.filter(i => !i.ch[i.pick].ok).map(i => i.orig); startQuiz({ key: quiz.key + ':retry', title: quiz.title + ' (missed)', back: quiz.back, qs: m, opts: quiz.opts }); },
  guide(el) { const u = getUnit(curUnitId()); const i = +el.dataset.i; const g = $('#g' + i); const open = !!g.innerHTML; g.innerHTML = open ? '' : '<div class="guide">' + esc(u.frq[i][1]) + '</div>'; el.textContent = open ? 'Show scoring guide' : 'Hide scoring guide'; },
  newcourse() { sideForm = true; renderSide(); },
  cancelcourse() { sideForm = false; renderSide(); },
  delcourse(el) { if (confirm('Delete this course and everything in it? This cannot be undone.')) { const id = el.dataset.id; S.cc = S.cc.filter(c => c.id !== id); delete S.cu[id]; save(); location.hash = '#/'; } },
  newunit() { ui.addUnit = !ui.addUnit; coursePage((location.hash.match(/^#\/c\/([^/?]+)/) || [])[1]); },
  export() { download('unlocked-study-backup.json', JSON.stringify(S), 'application/json'); },
  resetall() { if (confirm('This deletes all your edits, progress, and custom courses. Continue?')) { localStorage.removeItem(KEY); load(); applyTheme(); location.hash = '#/'; route(); } }
};

const SUBMIT = {
  search() { location.hash = '#/search?q=' + encodeURIComponent($('#q').value); },
  learnanswer(form) {
    const q = learn && learn.q; if (!q || q.answered) return;
    const typed = form.elements.answer.value.trim(); if (!typed) { toast('Type an answer, or press “Don’t know”.'); return; }
    const u = getUnit(learn.uid);
    // any term that shares this definition is a correct answer
    const def = u.cards[q.i][1];
    const others = u.cards.filter(c => c[1] !== def).map(c => c[0]);
    const r = u.cards.filter(c => c[1] === def).reduce((best, c) => best === 'exact' ? best : (checkTyped(typed, c[0], others) || best), '');
    answerLearn(typed, !!r, r === 'close');
  },
  newcourse(form) {
    const name = form.elements.course.value.trim(); if (!name) return;
    const cols = ['#a78bfa', '#fb7185', '#22d3ee', '#facc15', '#fb923c'];
    const c = { id: 'c' + Date.now().toString(36), name, short: name.length > 16 ? name.slice(0, 14) + '…' : name, color: cols[S.cc.length % cols.length], units: [] };
    S.cc.push(c); S.open[c.id] = true; save(); sideForm = false; location.hash = '#/c/' + c.id;
  },
  newunit(form) {
    const cid = form.dataset.id, t = form.elements.unit.value.trim(); if (!t) return;
    const u = { id: cid + '-x' + Date.now().toString(36), title: t, notes: '# ' + t + '\n\n## First section\n\nWrite your notes here. Put **key terms** in bold.\n', cards: [], quiz: [], frq: [] };
    (S.cu[cid] = S.cu[cid] || []).push(u); S.open[cid] = true; save(); location.hash = '#/u/' + u.id;
  }
};

document.addEventListener('click', e => {
  // Exit/Back links often point at the current URL, which fires no hashchange.
  const same = e.target.closest('a[href^="#/"]');
  if (same && !e.metaKey && !e.ctrlKey && !e.shiftKey && same.getAttribute('href') === location.hash) {
    e.preventDefault();
    if (!ui.dirty || confirm('You have unsaved changes. Leave without saving?')) route();
    return;
  }
  const el = e.target.closest('[data-act]');
  if (el && A[el.dataset.act]) { if (el.tagName === 'A') e.preventDefault(); A[el.dataset.act](el, e); return; }
  const t = e.target.closest('.test-mode .term');
  if (t) t.classList.toggle('shown');
  if (document.body.classList.contains('menu') && !e.target.closest('#side') && !e.target.closest('#menubtn')) document.body.classList.remove('menu');
});
document.addEventListener('submit', e => {
  const k = e.target.dataset && e.target.dataset.submit;
  if (k && SUBMIT[k]) { e.preventDefault(); SUBMIT[k](e.target); }
});
document.addEventListener('input', e => {
  if (e.target.dataset && e.target.dataset.frq) { S.frq[e.target.dataset.frq] = e.target.value; save(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('menu')) { document.body.classList.remove('menu'); return; }
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
  const nativeActivate = (e.key === ' ' || e.key === 'Enter') && /BUTTON|A/.test(e.target.tagName);
  if (learn) {
    if (/^[1-9]$/.test(e.key)) { const b = $$('.choice')[+e.key - 1]; if (b && !b.disabled) b.click(); }
    else if (e.key === 'Enter' && !nativeActivate) { const nb = $('[data-act=lnext], [data-act=lround]'); if (nb) nb.click(); }
  } else if (browse) {
    if (e.key === ' ' || e.key === 'Enter') { if (!nativeActivate) { e.preventDefault(); A.flip(); } }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); A.flip(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); moveBrowse(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); moveBrowse(-1); }
    else if (e.key === 's' || e.key === 'S') A.starcur();
  } else if (study && study.queue.length) {
    if (e.key === ' ' || e.key === 'Enter') { if (!nativeActivate) { e.preventDefault(); A.flip(); } }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); A.flip(); }
    else if (e.key === 'ArrowRight' || e.key === '2') A.know();
    else if (e.key === 'ArrowLeft' || e.key === '1') A.learn();
    else if (e.key === 's' || e.key === 'S') A.starcur();
    else if (e.key === 'u' || e.key === 'U') A.undo();
  } else if (quiz && quiz.items && location.hash.indexOf('#/search') !== 0) {
    if (/^[1-9]$/.test(e.key)) { const b = $$('.choice')[+e.key - 1]; if (b && !b.disabled) b.click(); }
    else if (e.key === 'Enter' && !nativeActivate) { const nb = $('[data-act=qnext]'); if (nb && !nb.disabled) A.qnext(); }
  }
});
window.addEventListener('hashchange', () => {
  if (ui.dirty && !confirm('You have unsaved changes. Leave without saving?')) { history.replaceState(null, '', lastHash || '#/'); return; }
  route();
});
window.addEventListener('beforeunload', e => { saveNow(); if (ui.dirty) { e.preventDefault(); e.returnValue = ''; } });

load(); applyTheme(); initChrome(); route();
})();
