// Run with node test.cjs from any directory. No browser dependencies.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8')
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1]

// Exercise the actual inline model and notebook, without simulating layout.
const nodes = new Map()
function element() {
  return {
    style: {}, value: '', selectedIndex: 0,
    setAttribute(k, v) { this[k] = v },
    removeAttribute(k) { delete this[k] },
    insertAdjacentHTML() {},
    append(...children) { (this.children ??= []).push(...children) },
    replaceChildren(...children) { this.children = children },
    checkValidity() { return true }
  }
}
function get(id) {
  if (!nodes.has(id)) nodes.set(id, element())
  return nodes.get(id)
}
const context = vm.createContext({
  document: { getElementById: get, querySelectorAll: () => [], createElement: element },
  window: { matchMedia: () => ({ matches: false, addEventListener() {} }) },
  performance: { now: () => 0 }, requestAnimationFrame() {}
})
const run = code => vm.runInContext(code, context)
run(script)
run('defaults()')
function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-9, actual + ' differs from ' + expected)
}
near(run('L'), 0.08175)
near(run('T'), 2 * Math.PI * Math.sqrt(0.25 / 30))
assert.equal(run('fit([[1,2],[1,3]])'), undefined)
near(run('fit([[1,5],[2,8],[3,11]])[1]'), 2)

for (const mass of [100, 200, 300, 400, 500]) {
  get('s0').value = mass
  run('restart()')
  get('record').onclick()
}
assert.match(get('fit').textContent, /30\.00 N\/m/)
get('s1').value = 40
run('restart()')
assert.match(get('fit').textContent, /two different masses/)
run('defaults(); mode(2)')
for (const timing of ['6.00', '6.20', '']) {
  get('reading').value = timing
  get('record').onclick()
}
near(run('rows[2][0][4]'), 0.36)
assert.equal(run('rows[2][2][5]'), 'Model')
assert.match(get('repeats').textContent, /0\.6100 s.*0\.0100 s/)
get('undo').onclick()
get('undo').onclick()
assert.match(get('repeats').textContent, /at least two/)
assert.equal(run('rows[0].length'), 5)
run('rows[2].length=0')
get('s0').value=250
for (const [amp,time] of [[10,'5.60'],[30,'5.80'],[10,'5.64']]) {
  get('s2').value=amp
  run('restart()')
  get('reading').value=time
  get('record').onclick()
  if (amp===30) assert.match(get('repeats').textContent,/at least two/)
}
assert.equal(run('heads[2][6]'),'Amplitude (mm)')
assert.equal(run('rows[2].map(r=>r[6]).join()'),'10,30,10')
assert.match(get('repeats').textContent,/2 measured repeats.*0\.5620 s.*0\.0020 s/)
get('s0').value=300
run('restart()')
get('record').onclick()
assert.match(get('fit').textContent,/different amplitudes/)
// Exercise the uncertainty question through the real quiz controls.
assert.equal(run('quiz.length'), 10)
get('next').onclick()
assert.match(get('question').textContent, /Why time ten/)
get('answers').children[1].onclick()
assert.match(get('feedback').textContent, /Answer — It reduces percentage uncertainty/)
get('answers').children[0].onclick()
assert.match(get('feedback').textContent, /Correct.*0\.60 s/)
assert.equal(run('correct'), 0) // Retries do not inflate the first-attempt score.
console.log('Spring model, notebook and uncertainty quiz checks passed')
