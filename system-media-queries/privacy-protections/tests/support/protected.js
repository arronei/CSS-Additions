// What a document that uses protected evaluation can observe, as checks to run with and without a capture. The feature is
// screen-capture: every document uses protected evaluation for it, so a test needs no setting and no permission. Load after
// the repository's support/capture.js.
'use strict';

const STYLES = 'Privacy Protections, #two-styles';

// The paint-only properties (#paint-only): a value for every sample, and another one under the feature.
const COLOR = ['rgb(1, 2, 3)', 'rgb(200, 100, 50)'];
const PAINT_ONLY = {
  'color': COLOR,
  'background-color': COLOR,
  'background-image': ['none', 'linear-gradient(red, blue)'],
  'border-top-color': COLOR,
  'border-right-color': COLOR,
  'border-bottom-color': COLOR,
  'border-left-color': COLOR,
  'outline-color': COLOR,
  'outline-style': ['solid', 'dashed'],
  'outline-width': ['1px', '4px'],
  'outline-offset': ['0px', '3px'],
  'box-shadow': ['none', 'rgb(1, 2, 3) 0px 0px 5px 0px'],
  'text-shadow': ['none', 'rgb(1, 2, 3) 1px 1px 1px'],
  'text-decoration-line': ['none', 'underline'],
  'text-decoration-style': ['solid', 'wavy'],
  'text-decoration-color': COLOR,
  'text-decoration-thickness': ['auto', '3px'],
  'text-underline-offset': ['auto', '4px'],
  'text-underline-position': ['auto', 'under'],
  '-webkit-text-stroke-color': COLOR,
  '-webkit-text-stroke-width': ['0px', '2px'],
  '-webkit-text-fill-color': COLOR,
  'text-emphasis-color': COLOR,
  'column-rule-color': COLOR,
  'caret-color': COLOR,
  'caret-animation': ['auto', 'manual'],
  'caret-shape': ['auto', 'block'],
  'accent-color': COLOR,
  'scrollbar-color': ['auto', 'rgb(1, 2, 3) rgb(200, 100, 50)'],
  'fill': COLOR,
  'fill-opacity': ['1', '0.5'],
  'stroke': ['none', 'rgb(200, 100, 50)'],
  'stroke-opacity': ['1', '0.5'],
  'stroke-width': ['1px', '4px'],
  'stroke-dasharray': ['none', '6px, 3px'],
  'stroke-dashoffset': ['0px', '2px'],
  'opacity': ['1', '0.5'],
  'filter': ['none', 'blur(2px)'],
};

const insert_rule = (win, text) => {
  const style = win.document.createElement('style');
  style.textContent = text;
  win.document.head.append(style);
  return style;
};
const resources = (win, id) => [...new Set(win.performance.getEntriesByType('resource').map(({ name }) => name).filter((name) => name.includes(id)))].sort();
const new_id = () => String(Math.random()).slice(2);
const support_url = (name) => new URL(`support/${name}`, location.href).href;
async function wait_until(condition) {
  for (let i = 0; i < 100 && !condition(); i++) await after(50);
}

// [description, async (t, attributes, painted) => …]. `attributes` are those of the frame to look into. `painted(win)`
// resolves once the painted style for the current actual value is on the screen, and proves it when a capture is running.
const CHECKS = [
  ['the APIs that return styles return the observable style', async (t, attributes, painted) => {
    const names = Object.keys(PAINT_ONLY).filter((name) => CSS.supports(name, PAINT_ONLY[name][1]));
    assert_in_array('outline-style', names, 'precondition: the list of properties');
    const block = (which) => names.map((name) => `${name}: ${PAINT_ONLY[name][which]};`).join(' ');
    // will-change: filter makes each sample a stable paint group, where opacity and filter are paint-only too.
    const win = await add_document(t, attributes, '<p class="sample" id="reference">text</p><p class="sample" id="on">text</p><p class="sample" id="target">text</p>', `
      .sample { will-change: filter; border: 1px solid; column-rule-style: solid; width: 100px; --custom: base; ${block(0)} }
      .sample::before { content: "a"; color: rgb(1, 2, 3); }
      #on { ${block(1)} }
      @media ${ACTIVE} { #target { ${block(1)} --custom: active; width: 200px; display: none; } #target::before { content: "b"; color: rgb(200, 100, 50); } }
      @media (screen-capture) { #target { --boolean: active; } }
      @media ${NONE} { #target { --observable: applied; } }`);
    await painted(win);
    const element = (id) => win.document.getElementById(id);
    const style = (id, pseudo) => win.getComputedStyle(element(id), pseudo);
    const typed = (id, name) => String(element(id).computedStyleMap?.().get(name) ?? '');
    for (const name of [...names, 'width', 'display']) {
      const base = style('reference').getPropertyValue(name);
      if (names.includes(name)) assert_not_equals(style('on').getPropertyValue(name), base, `precondition: ${name}: ${PAINT_ONLY[name][1]} differs from ${base}`);
      assert_equals(style('target').getPropertyValue(name), base, `getComputedStyle(): ${name} under active (${STYLES})`);
      assert_equals(typed('target', name), typed('reference', name), `computedStyleMap(): ${name} under active (${STYLES})`);
    }
    for (const name of ['content', 'color']) {
      assert_equals(style('target', '::before').getPropertyValue(name), style('reference', '::before').getPropertyValue(name), `getComputedStyle() of ::before: ${name} under active (${STYLES})`);
    }
    assert_equals(style('target').getPropertyValue('--observable').trim(), 'applied', 'rules under none apply in the observable style');
    assert_equals(style('target').getPropertyValue('--custom').trim(), 'base', 'a custom property under active');
    assert_equals(style('target').getPropertyValue('--boolean').trim(), '', 'a custom property under (screen-capture)');
    if (element('target').checkVisibility) {
      const opacity = insert_rule(win, `@media ${ACTIVE} { #target { opacity: 0; visibility: hidden; } }`);
      await painted(win);
      assert_true(element('target').checkVisibility({ opacityProperty: true, visibilityProperty: true }), `checkVisibility() uses the observable opacity and visibility (${STYLES})`);
      opacity.remove();
    }
  }],

  ['layout, scrolling, focus, selection, and hit testing use the observable style', async (t, attributes, painted) => {
    const win = await add_document(t, attributes, '<div id="row"><button id="target">button</button> after</div><div id="scroller"><p id="inside">some <span>words</span></p></div>',
      'button { width: 100px; } #scroller { width: 200px; height: 40px; overflow: auto; } #inside { margin: 0; }');
    const { document: doc } = win;
    const target = doc.getElementById('target');
    const look = () => {
      const { x, y, width, height } = target.getBoundingClientRect();
      const row = doc.getElementById('row').getBoundingClientRect();
      const scroller = doc.getElementById('scroller');
      doc.activeElement?.blur();
      target.focus();
      const range = doc.createRange();
      range.selectNodeContents(doc.getElementById('inside'));
      const words = range.getBoundingClientRect();
      const selection = win.getSelection();
      selection.selectAllChildren(doc.getElementById('inside'));
      const selected = String(selection).trim();
      selection.removeAllRanges();
      return [`box ${x},${y} ${width}x${height}; row ${row.height}`, `focusable ${doc.activeElement === target}`,
        `hit ${doc.elementFromPoint(row.x + 10, row.y + row.height / 2)?.id}`, `scroll height ${doc.documentElement.scrollHeight}, ${scroller.scrollHeight}`,
        `words ${words.width}x${words.height}`, `selected "${selected}"`, `innerText ${JSON.stringify(doc.getElementById('row').innerText)}`];
    };
    const changes = (condition) => `@media ${condition} {
      #target { width: 200px; padding: 20px; border-width: 9px; font-weight: 900; font-size: 40px; visibility: hidden; pointer-events: none; margin: 30px; text-transform: uppercase; }
      #target::before { content: "more"; } #inside { height: 300px; letter-spacing: 9px; } #inside span { display: none; } }`;
    const before = look();
    assert_equals(before[1], 'focusable true', 'precondition: the button can be focused');
    assert_equals(before[2], 'hit target', 'precondition: the button can be hit');
    const active = insert_rule(win, changes(ACTIVE));
    await painted(win);
    assert_array_equals(look(), before, `boxes, layout, scrolling, focus, selection, and hit testing under active (${STYLES})`);
    active.remove();
    insert_rule(win, changes(NONE));
    await next_frame(win);
    const now = look();
    before.forEach((text, i) => assert_not_equals(now[i], text, 'the same rules under none apply'));
  }],

  ['opacity and filter under the feature don\'t change which element is hit, or the layout of fixed descendants', async (t, attributes, painted) => {
    // A value other than the initial one makes an element a stacking context, and filter also a containing block (#paint-groups).
    const win = await add_document(t, attributes, `<div class="under" id="a"></div><div class="over" id="a2"></div><div class="under" id="b"></div><div class="over" id="b2"></div>
      <div id="c"><i id="fixed"></i></div>`, `
      body { margin: 0; } .under, .over { width: 40px; height: 40px; } .under { background-color: gray; } .over { margin-top: -40px; position: static; background-color: silver; }
      #c { margin: 30px 0 0 100px; width: 40px; height: 40px; } #fixed { position: fixed; left: 7px; top: 9px; width: 5px; height: 5px; }`);
    const { document: doc } = win;
    const look = () => [...['a', 'b'].map((id) => { const { x, y } = doc.getElementById(id).getBoundingClientRect(); return `at ${id}: ${doc.elementFromPoint(x + 5, y + 5)?.id}`; }),
      `fixed at ${doc.getElementById('fixed').getBoundingClientRect().x}`];
    const changes = (condition) => `@media ${condition} { #a { opacity: 0.5; } #b, #c { filter: blur(1px); } }`;
    const expected = ['at a: a2', 'at b: b2', 'fixed at 7'];
    assert_array_equals(look(), expected, 'precondition: without the rules');
    const active = insert_rule(win, changes(ACTIVE));
    await painted(win);
    assert_array_equals(look(), expected, 'paint order, hit testing, and layout come from the observable style (Privacy Protections, #paint-groups)');
    active.remove();
    insert_rule(win, changes(NONE));
    await next_frame(win);
    assert_array_equals(look(), ['at a: a', 'at b: b', 'fixed at 107'], 'the same rules under none change all three');
  }],

  ['transitions and animations start only from the observable style', async (t, attributes, painted) => {
    const win = await add_document(t, attributes, '<p id="target">text</p><p id="control">text</p>', `
      p { color: rgb(1, 2, 3); background-color: rgb(1, 2, 3); transition: color 100s, background-color 100s; }
      @keyframes move { from { margin-left: 0; } to { margin-left: 100px; } }`);
    const { document: doc } = win;
    const [target, control] = ['target', 'control'].map((id) => doc.getElementById(id));
    const events = [];
    for (const type of ['transitionrun', 'transitionstart', 'animationstart']) target.addEventListener(type, () => events.push(type));
    const color = () => win.getComputedStyle(target).color;
    assert_equals(color(), 'rgb(1, 2, 3)', 'precondition: the style before the change');
    insert_rule(win, `@media ${ACTIVE} { #target { color: rgb(200, 100, 50); background-color: rgb(200, 100, 50); animation: move 100s; } }`);
    assert_equals(color(), 'rgb(1, 2, 3)', 'the observable color didn\'t change');
    await painted(win);
    assert_equals(target.getAnimations().length, 0, `a difference in the painted style never starts a transition or an animation (${STYLES})`);
    assert_array_equals(events, [], `nor their events (${STYLES})`);
    win.getComputedStyle(control).color;
    insert_rule(win, `@media ${NONE} { #control { color: rgb(9, 9, 9); animation: move 100s; } }`);
    win.getComputedStyle(control).color;
    assert_equals(control.getAnimations().length, 2, 'the same kind of rule under none starts a transition and an animation');
  }],

  ['a style sheet whose media query uses the feature is fetched either way', async (t, attributes, painted) => {
    const id = new_id();
    const url = (name) => support_url(`sheet.css?${id}-${name}`);
    const win = await add_document(t, attributes, '<p>text</p>');
    await painted(win);
    const sheets = [['active', ACTIVE], ['none', NONE], ['not', `not ${NONE}`]];
    const links = sheets.map(([name, media]) => Object.assign(win.document.createElement('link'), { rel: 'stylesheet', media, href: url(`link-${name}`) }));
    win.document.head.append(...links);
    insert_rule(win, sheets.map(([name, media]) => `@import url("${url(`import-${name}`)}") ${media};`).join('\n'));
    const expected = ['link', 'import'].flatMap((how) => sheets.map(([name]) => url(`${how}-${name}`))).sort();
    await wait_until(() => resources(win, id).length >= expected.length);
    assert_array_equals(resources(win, id), expected, `the sheets are fetched "whether or not the query matches" (${STYLES})`);
  }],

  ['no image or font is fetched for a rule under the feature', async (t, attributes, painted) => {
    const id = new_id();
    const url = (name) => support_url(`probe.svg?${id}-${name}`);
    const RULES = {
      'background-image': (u) => `background-image: url("${u}")`,
      'background-image-layers': (u) => `background-image: linear-gradient(red, blue), url("${u}")`,
      'list-style-image': (u) => `list-style-image: url("${u}")`,
      'border-image': (u) => `border: 5px solid; border-image: url("${u}") 1`,
      'content': (u) => `content: url("${u}")`,
      'cursor': (u) => `cursor: url("${u}"), auto`,
      'fill': (u) => `fill: url("${u}#paint")`,
      'filter': (u) => `filter: url("${u}#filter")`,
      'custom-property': (u) => `--image: url("${u}")`,
      'font-family': () => 'font-family: "Probe"',
    };
    const kinds = Object.keys(RULES);
    const win = await add_document(t, attributes, `<ul>${kinds.map((kind) => `<li id="${kind}">text</li>`).join('')}</ul><p id="control">text</p>`,
      `@font-face { font-family: "Probe"; src: url("${url('font')}"); } #custom-property { background-image: var(--image); }`);
    insert_rule(win, `@media ${ACTIVE} { ${kinds.map((kind) => `#${kind} { ${RULES[kind](url(kind))}; }`).join('\n')} }`);
    const link = Object.assign(win.document.createElement('link'), { rel: 'stylesheet', media: ACTIVE, href: support_url('image.css') });
    win.document.head.append(link);
    await wait_until(() => resources(win, 'image.css').length);
    await painted(win);
    insert_rule(win, `@media ${NONE} { #control { background-image: url("${url('control')}"); } }`);
    await wait_until(() => resources(win, id).length);
    await after(250);
    assert_array_equals(resources(win, id), [url('control')], `only the image that the observable style needs is fetched (${STYLES})`);
    assert_equals(resources(win, 'image.css').length, 1, 'the linked sheet is fetched');
    assert_array_equals(resources(win, 'from-sheet'), [], `no image is fetched for a sheet whose media query uses the feature (${STYLES})`);
  }],

  ['a source element is chosen by the observable value', async (t, attributes, painted) => {
    const id = new_id();
    const url = (name) => support_url(`probe.svg?${id}-${name}`);
    const win = await add_document(t, attributes, '<p>text</p>');
    await painted(win);
    const picture = win.document.createElement('picture');
    picture.innerHTML = `<source media="${ACTIVE}" srcset="${url('active')}"><source media="${NONE}" srcset="${url('none')}">`;
    win.document.body.append(picture);
    await next_frame(win);
    const image = win.document.createElement('img');
    picture.append(image);
    image.src = url('img');
    await wait_until(() => image.currentSrc && resources(win, id).length);
    assert_equals(image.currentSrc, url('none'), `media attributes use the observable value (${STYLES})`);
    assert_array_equals(resources(win, id), [url('none')], 'and no other image is fetched');
  }],

  ['the sizes attribute of an image, and the media attribute of a preload, use the observable value', async (t, attributes, painted) => {
    const id = new_id();
    const url = (name) => support_url(`probe.svg?${id}-${name}`);
    const win = await add_document(t, attributes, '<p>text</p>');
    const { document: doc } = win;
    await painted(win);
    // Far apart, so that the device pixel ratio doesn't matter.
    const images = [['active', ACTIVE], ['none', NONE]].map(([name, condition]) => {
      const image = doc.createElement('img');
      image.sizes = `${condition} 1000px, 10px`;
      image.srcset = `${url(`${name}-small`)} 100w, ${url(`${name}-large`)} 1000w`;
      return image;
    });
    doc.body.append(...images);
    doc.head.append(...[['preload-active', ACTIVE], ['preload-none', NONE]].map(([name, media]) => Object.assign(doc.createElement('link'), { rel: 'preload', as: 'image', media, href: url(name) })));
    const expected = ['active-small', 'none-large', 'preload-none'].map(url);
    await wait_until(() => expected.every((name) => resources(win, id).includes(name)));
    await after(250);
    assert_equals(images[0].currentSrc, expected[0], `sizes="${images[0].sizes}": a media query outside style rules uses the observable value (${STYLES})`);
    assert_equals(images[1].currentSrc, expected[1], `sizes="${images[1].sizes}": the same, for the observable value`);
    assert_array_equals(resources(win, id), expected.sort(), `"Resources are fetched only as the observable style requires" (${STYLES})`);
  }],
];

// The accessibility tree, in the page itself: testdriver.js reads it only there.
async function check_accessibility_tree(t, painted) {
  assert_sees_none(window, 'precondition: this page');
  const button = document.createElement('button');
  button.id = 'named';
  button.innerHTML = 'Name<span> more</span>';
  document.body.append(button);
  t.add_cleanup(() => button.remove());
  const look = async () => `${await test_driver.get_computed_role(button)} "${await test_driver.get_computed_label(button)}"`;
  const before = await look();
  assert_equals(before, 'button "Name more"', 'precondition: the button is in the accessibility tree');
  const changes = (condition) => `@media ${condition} { #named span { display: none; } #named::before { content: "Not "; } }`;
  const active = insert_rule(window, changes(ACTIVE));
  t.add_cleanup(() => active.remove());
  await painted(window);
  assert_equals(await look(), before, `the accessibility tree uses the observable style (${STYLES})`);
  active.remove();
  const none = insert_rule(window, changes(NONE));
  t.add_cleanup(() => none.remove());
  await next_frame();
  assert_equals(await look(), 'button "Not Name"', 'the same rules under none change it');
}

// An SVG image is a document of its own, and a canvas makes its pixels readable.
async function check_canvas_pixels(t, painted) {
  assert_sees_none(window, 'precondition: this page');
  await painted(window);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="10"><style>rect { fill: rgb(255, 0, 0); }
    @media ${NONE} { #a, #b { fill: rgb(0, 255, 0); } } @media ${ACTIVE} { #b { fill: rgb(0, 0, 255); } }</style>
    <rect id="a" width="10" height="10"/><rect id="b" x="10" width="10" height="10"/></svg>`;
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  await image.decode();
  const context = Object.assign(document.createElement('canvas'), { width: 20, height: 10 }).getContext('2d');
  context.drawImage(image, 0, 0);
  for (const [x, rule] of [[5, 'none'], [15, 'active']]) {
    assert_array_equals([...context.getImageData(x, 5, 1, 1).data], [0, 255, 0, 255], `pixels that script can read show the observable style; a shape with a rule under ${rule} (${STYLES})`);
  }
}
