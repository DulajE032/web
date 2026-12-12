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
test('English and Sinhala routes render with their own initial locale and document language',()=>{
  for(const [route,layout,language] of [['(english)/page.tsx','(english)/layout.tsx','en'],['(sinhala)/si/page.tsx','(sinhala)/layout.tsx','si']]){
    const page=readFileSync(new URL('../src/app/'+route,import.meta.url),'utf8');
    const root=readFileSync(new URL('../src/app/'+layout,import.meta.url),'utf8');
    assert.match(page,new RegExp(`<Language locale="${language}">`));
    assert.match(root,new RegExp(`<html lang="${language}">`));
  }
  const provider=readFileSync(new URL('../src/components/Language.tsx',import.meta.url),'utf8');
  assert.match(provider,/lng:locale/);
  assert.doesNotMatch(provider,/localStorage/);
});
test('language switch navigates to the matching localized route',()=>{
  assert.match(page,/href=\{si\s*\?\s*'\/'\s*:\s*'\/si'\}/);
});
test('English and Sinhala routes have localized SEO metadata and reciprocal language links',()=>{
  const english=readFileSync(new URL('../src/app/(english)/layout.tsx',import.meta.url),'utf8');
  const sinhala=readFileSync(new URL('../src/app/(sinhala)/layout.tsx',import.meta.url),'utf8');
  for(const layout of [english,sinhala]){
    assert.match(layout,/metadataBase:\s*new URL\('https:\/\/agrozonexlk\.me'\)/);
    assert.match(layout,/languages:\s*\{\s*en:\s*'\/'\s*,\s*si:\s*'\/si'\s*,\s*'x-default':\s*'\/'\s*\}/);
  }
  assert.match(english,/canonical:\s*'\/'/);
  assert.match(sinhala,/canonical:\s*'\/si'/);
  assert.match(english,/title:\s*'[^']+'/);
  assert.match(sinhala,/title:\s*'[^']*හරිතාගාර[^']*'/);
  assert.match(english,/description:\s*'[^']+'/);
  assert.match(sinhala,/description:\s*'[^']*සංවේදක[^']*'/);
});
test('sitemap and robots expose only the public English and Sinhala routes',()=>{
  const sitemap=readFileSync(new URL('../src/app/sitemap.ts',import.meta.url),'utf8');
  const robots=readFileSync(new URL('../src/app/robots.ts',import.meta.url),'utf8');
  assert.match(sitemap,/const siteUrl = 'https:\/\/agrozonexlk\.me'/);
  assert.match(sitemap,/url:\s*\x60\$\{siteUrl\}\/\x60/);
  assert.match(sitemap,/\$\{siteUrl\}\/si/);
  assert.doesNotMatch(sitemap,/\/en/);
  assert.match(robots,/allow:\s*'\/'/);
  assert.match(robots,/https:\/\/agrozonexlk\.me\/sitemap\.xml/);
});
test('long-form capabilities distinguish planned features from confirmed availability',()=>{
  const english=read('content-en');
  const sinhala=read('content-si');
  assert.match(english.problemSolution.mission,/developing/);
  assert.match(english.problemSolution.mission,/confirm current availability and equipment compatibility/);
  assert.doesNotMatch(english.problemSolution.mission,/artificial intelligence|real-time|historical/i);
  assert.match(english.coreCapabilities.intro,/planned/);
  assert.match(english.howItWorks.intro,/planned/);
  assert.match(sinhala.problemSolution.mission,/සංවර්ධනය කරමින්/);
  assert.match(sinhala.problemSolution.mission,/තහවුරු/);
  assert.match(sinhala.coreCapabilities.intro,/සැලසුම්/);
  assert.match(sinhala.howItWorks.intro,/සැලසුම්/);
});
test('English and Sinhala pages include the AgroZoneX website structured data',()=>{
  for(const route of ['(english)/layout.tsx','(sinhala)/layout.tsx']){
    const layout=readFileSync(new URL('../src/app/'+route,import.meta.url),'utf8');
    assert.match(layout,/<WebsiteJsonLd\s*\/>/);
  }
  const structuredData=readFileSync(new URL('../src/components/WebsiteJsonLd.tsx',import.meta.url),'utf8');
  assert.match(structuredData,/'@context':\s*'https:\/\/schema\.org'/);
  assert.match(structuredData,/'@type':\s*'WebSite'/);
  assert.match(structuredData,/name:\s*'AgroZoneX'/);
  assert.match(structuredData,/alternateName:\s*'AgroZoneXLK'/);
  assert.match(structuredData,/url:\s*'https:\/\/agrozonexlk\.me\/'/);
});