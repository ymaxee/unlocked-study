// Tiny markdown-ish renderer used for notes.
// Supported: ## / ### collapsible sections, **term**, *italic*, `formula`,
// - bullets (nested by 2 spaces), 1. lists, | tables |, > quotes, ---,
// and callouts:  :::exam Title  ...  :::   (kinds: exam, tip, warn, example, key)
window.MD = (function () {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function inline(s) {
    s = esc(s);
    const codes = [];
    s = s.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0001' + (codes.length - 1) + '\u0001'; });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong class="term">$1</strong>');
    s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>');
    s = s.replace(/\u0001(\d+)\u0001/g, (m, i) => '<code>' + codes[i] + '</code>');
    return s;
  }

  function strip(s) {
    return String(s).replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1');
  }

  function list(items) {
    let html = '', stack = [];
    for (const it of items) {
      while (stack.length && it.ind < stack[stack.length - 1].ind) {
        html += '</li></' + (stack.pop().ord ? 'ol' : 'ul') + '>';
      }
      if (!stack.length || it.ind > stack[stack.length - 1].ind) {
        html += '<' + (it.ord ? 'ol' : 'ul') + '><li>' + inline(it.text);
        stack.push({ ind: it.ind, ord: it.ord });
      } else {
        html += '</li><li>' + inline(it.text);
      }
    }
    while (stack.length) html += '</li></' + (stack.pop().ord ? 'ol' : 'ul') + '>';
    return html;
  }

  const LI = /^(\s*)([-*•]|\d+[.)])\s+(.*)$/;
  const CALLOUT_TITLES = { exam: 'Exam Focus', tip: 'Tip', warn: 'Common Mistake', example: 'Example', key: 'Key Idea' };

  function blocks(lines) {
    let out = '', i = 0;
    while (i < lines.length) {
      const l = lines[i];
      if (!l.trim()) { i++; continue; }
      let m;
      if ((m = l.match(/^:::(\w+)(?:\s+(.*))?$/))) {
        const inner = [];
        let j = i + 1;
        while (j < lines.length && lines[j].trim() !== ':::') { inner.push(lines[j]); j++; }
        const kind = m[1];
        const title = m[2] || CALLOUT_TITLES[kind] || '';
        out += '<div class="callout ' + kind + '"><div class="ctitle">' + inline(title) + '</div>' + blocks(inner) + '</div>';
        i = j + 1; continue;
      }
      if (/^---+\s*$/.test(l)) { out += '<hr>'; i++; continue; }
      if (l.trim().startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(lines[i].trim()); i++; }
        const cells = r => r.replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
        let t = '<div class="tablewrap"><table>';
        rows.forEach((r, ri) => {
          if (/^\|?\s*:?-{2,}/.test(r)) return;
          const tag = ri === 0 ? 'th' : 'td';
          t += '<tr>' + cells(r).map(c => '<' + tag + '>' + inline(c) + '</' + tag + '>').join('') + '</tr>';
        });
        out += t + '</table></div>';
        continue;
      }
      if (LI.test(l)) {
        const items = [];
        while (i < lines.length) {
          const mm = lines[i].match(LI);
          if (mm) { items.push({ ind: mm[1].length, ord: /\d/.test(mm[2]), text: mm[3] }); i++; }
          else if (lines[i].trim() && /^\s{2,}\S/.test(lines[i]) && items.length) { items[items.length - 1].text += ' ' + lines[i].trim(); i++; }
          else break;
        }
        out += list(items); continue;
      }
      if (l.startsWith('> ')) {
        const q = [];
        while (i < lines.length && lines[i].startsWith('> ')) { q.push(lines[i].slice(2)); i++; }
        out += '<blockquote>' + inline(q.join(' ')) + '</blockquote>'; continue;
      }
      const p = [];
      while (i < lines.length && lines[i].trim() && !/^(:::|---+\s*$|\||> )/.test(lines[i]) && !LI.test(lines[i])) { p.push(lines[i].trim()); i++; }
      if (!p.length) { i++; continue; }
      const para = p.join(' ');
      if (/^\$\$.*\$\$$/.test(para)) out += '<div class="eq">' + inline(para.slice(2, -2)) + '</div>';
      else out += '<p>' + inline(para) + '</p>';
    }
    return out;
  }

  function render(md) {
    const lines = String(md || '').replace(/\r/g, '').split('\n');
    let html = '', buf = [], o2 = false, o3 = false, n = 0;
    const toc = [];
    const flush = () => { html += blocks(buf); buf = []; };
    let inCall = false;
    for (const line of lines) {
      if (/^:::\w+/.test(line)) inCall = true;
      else if (line.trim() === ':::') inCall = false;
      let m;
      if (!inCall && (m = line.match(/^##\s+(.*)/))) {
        flush();
        if (o3) { html += '</div></details>'; o3 = false; }
        if (o2) html += '</div></details>';
        const id = 'sec' + (n++);
        toc.push({ id, text: strip(m[1]) });
        html += '<details class="sec h2" open id="' + id + '"><summary>' + inline(m[1]) + '</summary><div class="sbody">';
        o2 = true;
      } else if (!inCall && (m = line.match(/^###\s+(.*)/))) {
        flush();
        if (o3) html += '</div></details>';
        html += '<details class="sec h3" open><summary>' + inline(m[1]) + '</summary><div class="sbody">';
        o3 = true;
      } else if (!inCall && (m = line.match(/^#\s+(.*)/))) {
        flush();
        html += '<h1 class="ntitle">' + inline(m[1]) + '</h1>';
      } else buf.push(line);
    }
    flush();
    if (o3) html += '</div></details>';
    if (o2) html += '</div></details>';
    return { html, toc };
  }

  // Draft flashcards from **bold terms** in a note.
  function termCards(md) {
    const out = [], seen = {};
    String(md || '').split('\n').forEach(line => {
      if (/^(#|:::|\|)/.test(line.trim())) return;
      const plain = line.replace(/^\s*([-*•]|\d+[.)])\s+/, '');
      if (!plain.includes('**')) return;
      plain.split(/(?<=[.!?:;])\s+(?=[A-Z*])/).forEach(s => {
        const m = s.match(/\*\*([^*]+)\*\*/);
        if (!m) return;
        const term = strip(m[1]).trim();
        const back = strip(s).trim();
        if (!term || term.length > 70 || back.length < term.length + 12) return;
        const k = term.toLowerCase();
        if (seen[k]) return;
        seen[k] = 1;
        out.push([term, back]);
      });
    });
    return out;
  }

  return { render, inline, strip, termCards, esc };
})();
