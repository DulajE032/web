import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const html = readFileSync(new URL('../public/simulation.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

for (const lang of ['en', 'si']) {
  test(`simulation modes and repeat events in ${lang}`, () => {
    const elements = new Map();
    const get = (id) => {
      if (!elements.has(id)) elements.set(id, {
        classList: { add() {}, remove() {} },
        setAttribute(name, value) { this[name] = value; }
      });
      return elements.get(id);
    };
    let sequence = 0;
    const timers = new Map();
    const context = vm.createContext({
      URLSearchParams, location: { search: '?lang=' + lang },
      document: { documentElement: {}, title: 'AgroZonexLk greenhouse simulation', querySelectorAll: () => [], querySelector: get, getElementById: get },
      window: { addEventListener() {} },
      setTimeout(fn) { timers.set(++sequence, fn); return sequence; },
      clearTimeout(id) { timers.delete(id); }
    });
    const run = (source) => vm.runInContext(source, context);
    run(script);
    run('renderZones = () => {}; startLoops = () => {}; initZones(); setSimulationMode("with"); triggerClimateSpike();');
    assert.equal(context.document.documentElement.lang, lang);
    assert.equal(run('zones.filter(z => z.status === "dry").length'), 4);
    run('triggerSingleZoneSpike(2)');
    assert.equal(timers.size, 4);
    while (timers.size) {
      const [id, fn] = timers.entries().next().value;
      timers.delete(id);
      fn();
    }
    assert.equal(run('zones.every(z => z.status === "optimal")'), true);
    run('triggerClimateSpike(); setSimulationMode("without"); triggerSingleZoneSpike(1);');
    assert.equal(timers.size, 0);
    assert.equal(run('zones[0].status'), 'dry');
    assert.equal(get('btnModeWithout')['aria-pressed'], 'true');
    assert.equal(/[\u0D80-\u0DFF]/u.test(get('simStatusText').textContent), lang === 'si');
  });
}