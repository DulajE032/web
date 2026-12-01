'use client';
import { useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useTranslation } from 'react-i18next';
import { Activity, BellRing, ChartNoAxesCombined, SlidersHorizontal, Settings, Zap, Smartphone, Fan, Droplets, Router, Radio, Cpu, Gauge, PanelTop, Menu, X } from 'lucide-react';
import { selectLanguage } from './Language';
import Contact from './Contact';
import GreenhouseSimulation from './GreenhouseSimulation';

const Hardware3D=dynamic(()=>import('./Hardware3D'),{ssr:false});
const features=[Fan,Droplets,Settings,Zap,ChartNoAxesCombined,Activity,BellRing,Smartphone];
const steps=[Settings,Smartphone,SlidersHorizontal,Fan,PanelTop,BellRing];
const nav=[['how','how-it-works'],['showcases','showcases'],['hardware','hardware'],['benefits','benefits'],['contact','contact']];
type Item={title:string;body:string;problem?:string};
export default function BusinessPage(){
  const {t,i18n}=useTranslation();
  const [menu,showMenu]=useState(false);
  const [switching,setSwitching]=useState(false);
  const si=i18n.language==='si';
  const items=(key:string)=>t(key+'.items',{returnObjects:true}) as Item[];

  return <><a className="skip" href="#main">{t('skip')}</a><header><div className="wrap bar">
    <a className="brand" href="#main"><Image src="/images/site-logo.png" alt="" width={50} height={50}/>AgroZonexLk</a>
    <nav id="site-nav" className={menu?'opened':''}>{nav.map(([key,id])=><a key={id} onClick={()=>showMenu(false)} href={'#'+id}>{t(key)}</a>)}</nav>
    <button className="language" aria-label={t('lang')+' · '+(si?'English':'සිංහල')} disabled={switching} onClick={async()=>{setSwitching(true);try{await selectLanguage(i18n,si?'en':'si')}finally{setSwitching(false)}}}>{si?'English':'සිංහල'}</button>
    <a className="primary navcta" href="#contact">{t('demo')}</a><button className="hamb" aria-label={t('menu')} aria-expanded={menu} aria-controls="site-nav" onClick={()=>showMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
    <main id="main"><section className="wrap hero"><div><h1>{t('heroTitle')}</h1><p>{t('heroIntro')}</p><div className="actions"><a className="primary" href="#contact">{t('start')}</a><a className="secondary" href="#simulation">{t('see')}</a></div></div><div className="scene" aria-label={t('model')}><Hardware3D/></div></section>
    <section className="band wrap split event" id="showcases"><figure><Image src="/images/techno-2026.jpg" width={800} height={600} alt={t('alt')}/><figcaption>{t('caption')}</figcaption></figure><div><h2>{t('event')}</h2><p>{t('eventBody')}</p></div></section>
    <section className="band mint"><div className="wrap"><h2>{t('problemSolution.title')}</h2><p className="intro">{t('problemSolution.intro')}</p><div className="grid three">{items('problemSolution').map((it,i)=>{const Icon=[Settings,Gauge,Radio][i];return <article className="card" key={i}><Icon/><h3>{it.title}</h3><b>{t('problemSolution.problemLabel')}</b><p>{it.problem}</p><b>{t('problemSolution.solutionLabel')}</b><p>{it.body}</p></article>})}</div><p className="mission">{t('problemSolution.mission')}</p><strong>{t('problemSolution.slogan')}</strong></div></section>
    <section className="band mint" id="how-it-works"><div className="wrap"><h2>{t('howItWorks.title')}</h2><p className="intro">{t('howItWorks.intro')}</p><ol className="grid three">{items('howItWorks').map((it,i)=>{const Icon=steps[i];return <li className="step" key={i}><span><Icon/>{String(i+1).padStart(2,'0')}</span><h3>{it.title}</h3><p>{it.body}</p></li>})}</ol><p className="ending">{t('howItWorks.slogan')}</p><section id="simulation" className="simulation"><h2>{t('sim')}</h2><p className="intro">{t('simIntro')}</p><GreenhouseSimulation/></section></div></section>
    <section className="band wrap" id="benefits"><h2>{t('coreCapabilities.title')}</h2><p className="intro">{t('coreCapabilities.intro')}</p><div className="grid four">{items('coreCapabilities').map((it,i)=>{const Icon=features[i];return <article className="card" key={i}><Icon/><h3>{it.title}</h3><p>{it.body}</p></article>})}</div><p className="ending">{t('coreCapabilities.slogan')}</p></section>
    <section className="hardware band" id="hardware"><div className="wrap"><h2>{t('hardwareTitle')}</h2><div className="grid three">{(['node','hub','router'] as const).map((k,i)=>{const Icon=[Radio,Cpu,Router][i];return <article className="device" key={k}><Icon/><h3>{t(k)}</h3><p>{t(k+'Body')}</p></article>})}</div></div></section>
    <section className="band mint"><div className="wrap split faq"><h2>{t('faq')}</h2><div>{[1,2,3,4].map(n=><details key={n}><summary>{t('q'+n)}</summary><p>{t('a'+n)}</p>{n===4&&<a className="inline" href="#contact">{t('contact')}</a>}</details>)}</div></div></section>
    <Contact/></main><footer><div className="wrap"><strong>AgroZonexLk</strong><a href="mailto:agrozonexofficial@gmail.com">agrozonexofficial@gmail.com</a></div></footer></>
}