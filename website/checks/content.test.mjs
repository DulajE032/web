import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>JSON.parse(readFileSync(new URL('../src/locales/'+name+'.json',import.meta.url),'utf8'));
const page=readFileSync(new URL('../src/components/BusinessPage.tsx',import.meta.url),'utf8');
function paths(value,prefix=''){
  if(typeof value==='string'){assert.ok(value.trim());return [prefix];}
  return Object.entries(value).flatMap(([key,item])=>paths(item,prefix+'.'+key)).sort();
}
test('every English label has a Sinhala counterpart',()=>{
  for(const prefix of ['','model-','content-']) assert.deepEqual(paths(read(prefix+'en')),paths(read(prefix+'si')));
});
test('both languages contain every comparison, capability and step',()=>{
  for(const lang of ['en','si']){
    const c=read('content-'+lang);
    assert.deepEqual([c.problemSolution,c.coreCapabilities,c.howItWorks].map(x=>x.items.length),[3,8,6]);
  }
});
test('showcases navigation and page sections follow the requested journey',()=>{
  assert.match(page,/\['showcases','showcases'\]/);
  const hero=page.indexOf('<section className="wrap hero">');
  const showcases=page.indexOf('id="showcases"');
  const challenges=page.indexOf("problemSolution.title");
  const how=page.indexOf('id="how-it-works"');
  const simulation=page.indexOf('id="simulation"');
  const benefits=page.indexOf('id="benefits"');
  assert.ok(hero<showcases&&showcases<challenges&&challenges<how&&how<simulation&&simulation<benefits);
  assert.ok(page.slice(how,benefits).includes('id="simulation"'));
});
test('TECHNO 2026 showcase uses AgroNode in both languages',()=>{
  for(const lang of ['en','si']){
    const labels=read(lang);
    assert.ok(labels.showcases.trim());
    for(const key of ['event','eventBody','caption']){
      assert.match(labels[key],/AgroNode/);
      assert.doesNotMatch(labels[key],/GreenNode/i);
    }
  }
});