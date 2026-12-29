// The requirements pages (<proposal>/tests/REQUIREMENTS.md). _layouts/default.html loads this file for them, with the
// list of the proposal's test files. It links the tests, explains the keywords, and lays out the long cells. Without
// it, the page is the plain Markdown tables.
(() => {
  const body = document.querySelector('.requirements');
  const { repo, dir, files } = JSON.parse(document.getElementById('test-files').textContent);
  const here = location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1);

  const HOW = {
    automated: 'Script checks it with testharness.js. Nobody has to do anything.',
    testdriver: 'An automated test that also presses keys, moves the pointer, or reads the accessibility tree, through testdriver.js. It needs a test runner, such as tools/run-tests.mjs.',
    BiDi: 'A testdriver test that uses WebDriver BiDi, for example to emulate a locale. Not every runner has it.',
    reftest: 'The test page is drawn and compared with a reference page. They must look the same, or different for a mismatch test.',
    'service worker': 'An automated test in which a service worker stands in for the server.',
    manual: 'A person follows the steps of a manual test page, or of the native demo.',
    demo: 'A person checks it in the native demo.',
    proxy: 'The requirement itself can’t be seen by a test, so something that follows from it is checked.',
    none: 'No test checks it.',
  };
  const STATUS = {
    covered: 'Tests check the whole requirement, or the part named next to it.',
    partly: 'Tests check a part of it, or only a person can check it. The reason is next to it.',
    manual: 'Only a person can check it, with a manual page or the native demo.',
    proxy: 'The requirement itself can’t be seen by a test, so something that follows from it is checked.',
    gap: 'It could be tested, but there is no test yet.',
    untestable: 'No test can check it: for example advice to authors, or something no page can see.',
    'n/a': 'Not applicable: the text sets no requirement of its own, for example a permission or a summary.',
  };
  const DASH = { test: 'No test of its own. The Status column says why.', how: 'Not checked by a test of its own.' };

  const el = (name, props = {}, ...children) => {
    const e = Object.assign(document.createElement(name), props);
    e.append(...children);
    return e;
  };
  const has = (text, word) => new RegExp(`(^|[^\\w-])${word}(?![\\w-])`, 'i').test(text);
  const texts = (node) => {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const list = [];
    while (walker.nextNode()) list.push(walker.currentNode);
    return list;
  };

  // --- Test files ---

  const FILE = /[\w*][\w./*-]*\.(?:html|svg|xhtml|js)\b/g;
  const only = (list) => (list.length === 1 ? list[0] : null);
  // Finds the files a name can mean: its path, its name, the end of its name ("syntax.html" for "keyboard-syntax.html"),
  // or a word in it ("holds" for "selection-holds-script.html").
  const findFiles = (name) => {
    if (files.includes(name)) return [name];
    if (name === 'main') name = dir.split('/').at(-3); // keyboard/tests/keyboard.html
    const bare = !/\.\w+$/.test(name);
    const tests = files.filter((f) => /\.(html|svg|xhtml)$/.test(f) && !/-ref\.\w+$/.test(f));
    const base = (f) => (bare ? f.split('/').pop().replace(/\..*$/, '') : f.split('/').pop());
    const same = tests.filter((f) => base(f) === name);
    if (same.length) return same;
    const ends = tests.filter((f) => base(f).endsWith(`-${name}`)).sort((a, b) => a.length - b.length);
    // Of "connector-sides.html" and "connector-paint-sides.html", "sides.html" is the first.
    if (ends.length && ends.every((f) => base(f).startsWith(base(ends[0]).slice(0, -name.length)))) return [ends[0]];
    return ends.length || !bare ? ends : tests.filter((f) => `-${base(f)}-`.includes(`-${name}-`));
  };
  const findFile = (name) => only(findFiles(name));

  // --- Subtest names ---

  // Markdown turns quotes, apostrophes, and "..." into typographic ones; undo that for comparing.
  const plain = (s) => s.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\.\.\./g, '…').replace(/–/g, '--').replace(/—/g, '---').replace(/\s+/g, ' ').trim();
  const ANY = '…';
  // Whether two names agree, where ANY stands for any text on either side.
  const agree = (a, b) => {
    const seen = new Set();
    const step = (i, j) => {
      for (;;) {
        if (i === a.length && j === b.length) return true;
        if (a[i] === ANY || b[j] === ANY) break;
        if (a[i] !== b[j]) return false;
        i++; j++;
      }
      const key = i * 1000 + j;
      if (seen.has(key)) return false;
      seen.add(key);
      return a[i] === ANY
        ? step(i + 1, j) || (j < b.length && step(i, j + 1))
        : step(i, j + 1) || (i < a.length && step(i + 1, j));
    };
    return step(0, 0);
  };
  const letters = (s) => s.replace(/[^\p{L}\p{N}]/gu, '').length;

  // The strings in a test's source, with their lines. A subtest's name is one of them.
  const read = async (file) => {
    const response = await fetch(here + file);
    if (!response.ok) return [];
    const found = [];
    (await response.text()).split('\n').forEach((line, i) => {
      if (/^\s*(\/\/|\*|<!--)/.test(line)) return;
      for (const [literal] of line.matchAll(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g)) {
        let name = literal.slice(1, -1);
        if (literal[0] === '`') name = name.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g, ANY);
        name = plain(name.replace(/\\(['"`\\])/g, '$1'));
        if (letters(name) > 3 || !name.includes(ANY)) found.push({ name, line: i + 1, check: /^\s*(assert_|const |let )/.test(line) });
      }
    });
    return found;
  };
  const sources = new Map();
  const source = (file) => {
    if (!sources.has(file)) sources.set(file, read(file).catch(() => []));
    return sources.get(file);
  };
  const lineOf = async (file, text) => {
    const name = plain(text);
    if (!letters(name)) return null;
    const list = await source(file);
    const same = list.filter((s) => s.name === name);
    // The name comes last in a test, so the last of several equal strings is the likely one.
    if (same.length) return same.at(-1).line;
    if (letters(name) > 5) {
      // With text left out on both sides, they must share a real piece of the name.
      const piece = (n) => n.split(ANY).reduce((a, b) => (letters(b) > letters(a) ? b : a));
      const share = (a, b) => !a.includes(ANY) || !b.includes(ANY)
        || [[a, b], [b, a]].some(([x, y]) => letters(piece(x)) > 7 && y.includes(piece(x)));
      const near = list.find((s) => !s.check && letters(s.name) > 5 && share(s.name, name) && agree(s.name, name));
      if (near) return near.line;
    }
    // "the paths example: size[]=S", where the source has "the paths example" and a table of cases.
    const start = list.filter((s) => !s.check && letters(s.name) > 8 && !s.name.includes(ANY) && name.startsWith(s.name)).sort((a, b) => b.name.length - a.name.length)[0];
    if (start) return start.line;
    // Web-platform-tests' helpers make names such as `e.style['hit-area'] = "auto" should set the property value` from
    // the value, and "(a: b) is known" from the query: find the line that has it.
    const helper = name.match(/^e\.style\[.*?\] = "(.+)" should |^"(.+)" should (?:not )?be an? |^Property .* value '(.+)'$|^(\(.+\)) is (?:un)?known$|^"([^"]+)" …$/);
    const value = helper?.slice(1).find(Boolean);
    return (value && !value.includes(ANY) && list.find((s) => s.name === value)?.line) || null;
  };

  const linkSubtest = async (range, candidates, text) => {
    let file, line;
    for (file of candidates) if ((line = await lineOf(file, text))) break;
    if (!line || range.closest('a')) return;
    const a = el('a', { href: `https://github.com/${repo}/blob/main/${dir}${file}#L${line}`, title: `${file}, line ${line}` });
    range.replaceWith(a);
    a.append(...(range.tagName === 'CODE' ? [range] : range.childNodes));
  };

  // --- Cells that name tests ---

  // Splits a cell into parts at the "; " and ", " that are outside quotes and parentheses. Each part is a list of nodes.
  const split = (cell) => {
    const groups = [[[]]];
    const put = (node) => groups.at(-1).at(-1).push(node);
    const depth = [];
    // A comma is a new part only before another subtest or file: not in "step 1, step 9".
    const starts = (after, next) => (after.trim() ? /^\s*(?:and )?(?:…\s*)?(?:“|[\w./-]+\.html\b)/.test(after) : /^(CODE|A)$/.test(next?.nodeName));
    for (const node of [...cell.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) { put(node); continue; }
      const text = node.data;
      let from = 0;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === '“') depth.push('”');
        else if (c === '(') depth.push(')');
        else if (depth.length && c === depth.at(-1)) depth.pop();
        else if (!depth.length && /\s/.test(text[i + 1] ?? ' ')
          && (c === ';' || (c === ',' && starts(text.slice(i + 1), node.nextSibling)))) {
          put(document.createTextNode(text.slice(from, i)));
          if (c === ';') groups.push([[]]); else groups.at(-1).push([]);
          from = i + 1;
        }
      }
      put(document.createTextNode(text.slice(from)));
    }
    return depth.length ? null : groups;
  };

  // Puts each quoted name at the outer level of the text into a span.
  const quoted = (root) => {
    const spans = [];
    for (const node of [...root.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      let depth = 0, start = 0, rest = node, base = 0;
      const { data } = node;
      for (let i = 0; i < data.length; i++) {
        if (data[i] === '“' && !depth++) start = i;
        else if (data[i] === '”' && depth && !--depth) {
          const inner = rest.splitText(start - base);
          rest = inner.splitText(i + 1 - start);
          base = i + 1;
          const span = el('span');
          inner.replaceWith(span);
          span.append(inner);
          spans.push([span, data.slice(start + 1, i)]);
        }
      }
    }
    return spans;
  };

  const linkFiles = (root) => {
    for (const node of texts(root)) {
      if (node.parentElement.closest('a')) continue;
      let rest = node, base = 0;
      for (const match of node.data.matchAll(FILE)) {
        const file = findFile(match[0]);
        if (!file || !/\.(html|svg|xhtml)$/.test(file)) continue;
        // A subtest's name can hold a file name too.
        const before = node.data.slice(0, match.index);
        if (before.split('“').length > before.split('”').length) continue;
        const name = rest.splitText(match.index - base);
        rest = name.splitText(match[0].length);
        base = match.index + match[0].length;
        const a = el('a', { href: here + file });
        a.dataset.file = file;
        name.replaceWith(a);
        a.append(name);
      }
    }
  };

  // The files that the subtests named in root can be in, or null.
  const filesIn = (root) => {
    const link = root.querySelector('a[data-file]');
    if (link) return [link.dataset.file];
    const existing = [...root.querySelectorAll('a')].map((a) => (a.getAttribute('href') ?? '').replace(here, '')).find((f) => files.includes(f));
    if (existing) return [existing];
    // "held: “…”" stands for scroll-sync-held.html.
    const word = root.textContent.match(/^\s*([\w-]+)\s*:/);
    const found = word ? findFiles(word[1]) : [];
    const file = only(found);
    const text = root.firstChild;
    if (file && text.nodeType === Node.TEXT_NODE) {
      const name = text.splitText(text.data.indexOf(word[1]));
      name.splitText(word[1].length);
      const a = el('a', { href: here + file });
      a.dataset.file = file;
      name.replaceWith(a);
      a.append(name);
    }
    return found.length ? found : null;
  };

  // Outside the main table, a word on its own in quotes is seldom a subtest's name.
  const linkTests = (part, file, anyName = true) => {
    for (const [span, name] of quoted(part)) if (anyName || /\w \S/.test(name)) linkSubtest(span, file, name);
    for (const code of part.querySelectorAll(':scope > code')) {
      if (/\w \S/.test(code.textContent) && !code.closest('a') && !FILE.test(code.textContent)) linkSubtest(code, file, code.textContent.replace(/^"(.*)"$/, '$1'));
      FILE.lastIndex = 0;
    }
  };

  const layOutTests = (cell) => {
    // Markdown takes the first quote of step="any" for a closing one.
    for (const text of texts(cell)) text.data = text.data.replace(/=”(?=[^\s,;.)”])/g, '=“');
    const groups = split(cell);
    let file = null;
    if (!groups) { // Quotes that don't pair up: leave the cell's layout alone.
      linkFiles(cell);
      file = filesIn(cell);
      if (file) linkTests(cell, file);
      return;
    }
    cell.replaceChildren(...groups.map((parts) => {
      const group = el('div', { className: 'test-group' });
      const items = parts.map((nodes) => el('li', {}, ...nodes)).filter((li) => li.textContent.trim());
      items.forEach(linkFiles);
      const perItem = items.map((li) => (file = filesIn(li) ?? file));
      items.forEach((li, i) => perItem[i] && linkTests(li, perItem[i]));
      const first = items[0]?.firstChild;
      // "value.html: “a”, “b”": the file goes above the list of its subtests.
      const lead = items[0]?.textContent.match(/^\s*[\w./-]+:\s/);
      if (lead && first) {
        const li = items[0];
        const colon = [...li.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.data.includes(':'));
        if (colon) {
          const after = colon.splitText(colon.data.indexOf(':') + 1);
          while (li.firstChild !== after) group.append(li.firstChild);
        }
      }
      if (items.length > 1) group.append(el('ul', {}, ...items));
      else group.append(...(lead && items[0] ? [' '] : []), ...(items[0]?.childNodes ?? []));
      return group;
    }));
  };

  // --- Tables ---

  const explain = (cell, title) => cell.replaceChildren(el('abbr', { title }, '—'));

  const layOutStatus = (cell) => {
    const first = cell.firstChild;
    if (first?.nodeType !== Node.TEXT_NODE) return;
    const match = first.data.match(/^\s*(covered|partly|manual|proxy|gap|untestable|n\/a)(?![\w-])[:,.;]?\s*/i);
    if (!match) return;
    const word = match[1].toLowerCase();
    first.data = first.data.slice(match[0].length);
    const badge = el('span', { className: `status status-${word.replace('/', '')}`, title: STATUS[word] }, word);
    const why = cell.textContent.trim() ? [el('div', { className: 'status-why' }, ...cell.childNodes)] : [];
    cell.replaceChildren(badge, ...why);
  };

  const legend = (how, status, dashes) => {
    const list = (words, seen) => {
      const used = Object.entries(words).filter(([word]) => has(seen, word));
      return used.length ? el('dl', {}, ...used.flatMap(([word, text]) => [el('dt', {}, word), el('dd', {}, text)])) : null;
    };
    const part = (title, dl) => (dl ? [el('h3', {}, title), dl] : []);
    return el('details', { className: 'keywords' },
      el('summary', {}, 'What the keywords and links mean'),
      ...part('How', list(HOW, how)),
      ...part('Status', list(STATUS, status)),
      el('h3', {}, 'Links and marks'),
      el('dl', {},
        el('dt', {}, 'File name'), el('dd', {}, 'Opens the test page. A testdriver test needs a runner, so on its own it can fail or time out.'),
        el('dt', {}, 'Subtest name'), el('dd', {}, 'Opens the line of the test’s source on GitHub. A name that a script puts together may have no link.'),
        ...(dashes ? [el('dt', {}, '—'), el('dd', {}, 'No test of its own checks this requirement. The Status column says why.')] : [])));
  };

  let explained = false;
  for (const table of body.querySelectorAll('table')) {
    const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent.trim());
    const main = heads[0] === 'ID' && heads.includes('Requirement');
    if (main) table.classList.add('reqs');
    let how = '', status = '', dashes = false;
    for (const row of table.querySelectorAll('tbody tr')) {
      [...row.cells].forEach((cell, i) => {
        const head = heads[i] ?? '';
        cell.dataset.label = head;
        const text = cell.textContent.trim();
        const dash = /^[—–-]*$/.test(text);
        if (!main) {
          linkFiles(cell);
          const file = filesIn(cell) ?? (row.cells[0] !== cell ? filesIn(row.cells[0]) : null);
          if (file) linkTests(cell, file, false);
          if (text === '—') explain(cell, 'None');
        } else if (/^(Test|Subtest)/.test(head)) {
          cell.classList.add('tests');
          if (dash) { explain(cell, DASH.test); dashes = true; } else layOutTests(cell);
        } else if (head === 'How') {
          how += ` ${text}`;
          if (dash) { explain(cell, DASH.how); dashes = true; }
        } else if (head === 'Status') {
          status += ` ${text}`;
          layOutStatus(cell);
        }
      });
    }
    if (main && !explained) {
      explained = true;
      table.before(legend(how, status, dashes));
    }
    if (main && dashes) table.after(el('p', { className: 'table-note' }, '— means that no test of its own checks the requirement. The Status column says why.'));
  }
})();
