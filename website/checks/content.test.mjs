import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>JSON.parse(readFileSync(new URL('../src/locales/'+name+'.json',import.meta.url),'utf8'));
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