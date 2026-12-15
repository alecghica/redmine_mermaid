const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const view = fs.readFileSync(
  path.join(__dirname, '../app/views/hooks/redmine_mermaid/_html_head.html.erb'),
  'utf8'
);
const moduleSource = view.match(/<script type="module">([\s\S]*?)<\/script>/)[1]
  .replace(/^import mermaid from .*;$/m, '')
  .replace(/<%[\s\S]*?%>/g, '[]');

let onReady;
let onMutation;
let previewVisible = false;
let renderCount = 0;
const pre = {
  classList: { add() {}, contains() { return false; } },
  querySelector() { return null; },
  textContent: ''
};
const code = { parentElement: pre, textContent: 'flowchart LR\nA-->B' };

const document = {
  body: {},
  addEventListener(event, callback) {
    if (event === 'DOMContentLoaded') onReady = callback;
  },
  querySelectorAll(selector) {
    return previewVisible && selector.includes('code[data-language="mermaid"]')
      ? [code]
      : [];
  }
};

vm.runInNewContext(moduleSource, {
  document,
  Node: { ELEMENT_NODE: 1 },
  MutationObserver: class {
    constructor(callback) { onMutation = callback; }
    observe() {}
  },
  requestAnimationFrame(callback) { callback(); },
  mermaid: {
    registerIconPacks() {},
    initialize() {},
    async run({ nodes }) {
      assert.equal(nodes.length, 1);
      renderCount += 1;
    }
  },
  console
});

onReady();
previewVisible = true;
onMutation([{
  target: { nodeType: 1, closest: () => ({}) },
  addedNodes: [{ nodeType: 3 }]
}]);

setImmediate(() => {
  assert.equal(renderCount, 1, 'AJAX preview update renders the Mermaid block');
  const plainPre = {
    classList: {
      add() {},
      contains() { return false; }
    },
    textContent: 'flowchart LR\nA-->B',
    querySelector() { return null; }
  };
  document.querySelectorAll = selector => selector.includes('.wiki-preview pre') ? [plainPre] : [];
  onMutation([{
    target: { nodeType: 1, closest: () => ({}) },
    addedNodes: [{ nodeType: 3 }]
  }]);
  setImmediate(() => {
    assert.equal(renderCount, 2, 'issue description preview renders a plain Mermaid pre block');
    console.log('Preview rendering OK');
  });
});
