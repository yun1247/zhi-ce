const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const CareerMatcher = require('../engine/matcher.js');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');

function createApp() {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const select = html.match(/<select id="education">([\s\S]*?)<\/select>/)[1];
  const options = [...select.matchAll(/<option value="([^"]+)"( selected)?>/g)]
    .map(([, value, selected]) => ({ value, defaultSelected: !!selected }));
  const education = { options, value: options.find(o => o.defaultSelected).value, addEventListener() {} };
  const result = { innerHTML: '' };
  const storage = new Map();
  const slider = { value: '3' };
  const placeholder = { classList: { add() {} } };
  const document = {
    readyState: 'loading',
    addEventListener() {},
    querySelectorAll() { return []; },
    getElementById(id) {
      if (id === 'education') return education;
      if (id === 'results-container') return result;
      if (id === 'save-indicator') return null;
      return id.startsWith('trait') ? slider : placeholder;
    }
  };
  const app = vm.createContext({
    CareerMatcher, document, setTimeout() {},
    sessionStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, String(value)),
      removeItem: key => storage.delete(key)
    }
  });
  vm.runInContext(source, app);
  return { app, education, result, storage };
}

test('不限 does not remove higher-education roles from the results', () => {
  const { app, result } = createApp();
  const cases = [
    ['大专', false], ['本科', false], ['硕士', true], ['博士', true], ['不限', true]
  ];
  for (const [education, expected] of cases) {
    app.educationChoice = education;
    vm.runInContext(`
      showResults({
        ...CAREERS_DATA.careers.find(c => c.id === 'algorithm-engineer').traits,
        education: educationChoice
      });
    `, app);
    assert.equal(result.innerHTML.includes('<h3>算法工程师</h3>'), expected, education);
  }
});

test('重新测评 restores and saves the HTML default after a non-default selection', () => {
  const { app, education, storage } = createApp();
  education.value = '硕士';
  vm.runInContext('saveFormData(); restart();', app);
  assert.equal(education.value, '本科');
  assert.equal(storage.get('education'), '本科');
  assert.equal(JSON.parse(storage.get('zhiCeProfile')).education, '本科');
});
