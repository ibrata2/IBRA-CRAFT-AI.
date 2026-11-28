const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x => x[1]).join('\n');
const elements = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, { id, value: '', checked: false, hidden: true, textContent: '', selectedOptions: [{textContent:'App'}], parentElement:{querySelector:()=>({textContent:id})}, dataset:{} });
  return elements.get(id);
}
const storage = new Map();
const context = vm.createContext({document:{documentElement:{},getElementById:element,querySelectorAll:()=>[]},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},console});
vm.runInContext(scripts,context);
assert.equal(vm.runInContext('brief()',context),null);
element('name').value='<script>alert(1)</script>';
element('goal').value='Design a colorful interface';
assert.match(vm.runInContext('brief()',context),/Design a colorful interface/);
const result=vm.runInContext('createMockup()',context);
assert.ok(result.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
assert.ok(!result.includes('<script>'));
element('language').onclick();
assert.equal(context.document.documentElement.dir,'ltr');
element('save').onclick();
assert.ok(storage.has('ibra-craft-project'));
element('analyze').onclick();
assert.match(element('aiStatus').textContent,/Gemini key/);
element('compare').onclick();
assert.match(element('compareResult').textContent,/both images/);
console.log('PASS: validation, brief, escaped HTML generation, language, local save, AI key validation, comparison input validation.');
