'use client';
import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle } from 'lucide-react';

const email = 'agrozonexofficial@gmail.com';
export default function Contact(){
  const {t}=useTranslation();
  const [draft,setDraft]=useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form=event.currentTarget;
    const data=new FormData(form);
    const value=(key:string)=>String(data.get(key)??'').trim();
    if (!value('email') && !value('phone')) {
      const field=form.elements.namedItem('email') as HTMLInputElement;
      field.setCustomValidity(t('reply')); field.reportValidity(); return;
    }
    const body=['size','zones','email','phone'].filter(key=>value(key)).map(key=>t(key)+' — '+value(key)).join('\n');
    setDraft(body);
    window.location.href='mailto:'+email+'?subject='+encodeURIComponent('AgroZonexLk | '+t('form'))+'&body='+encodeURIComponent(body);
  }
  return <section id="contact" className="band contact"><div className="wrap split"><div><h2>{t('partner')}</h2><p>{t('partnerBody')}</p><a href={'mailto:'+email}><Mail/> {email}</a><a href="https://wa.me/94774126871"><MessageCircle/> WhatsApp · +94 77 412 6871</a></div>
    <form onSubmit={submit} onInput={e=>{(e.currentTarget.elements.namedItem('email') as HTMLInputElement).setCustomValidity('');setDraft('');}}>
    <h3>{t('form')}</h3><div className="fields">
    <label>{t('size')}<input required name="size" type="number" min="0.01" step="0.01"/></label>
    <label>{t('zones')}<input required name="zones" type="number" min="1" step="1"/></label></div>
    <p>{t('reply')}</p><div className="fields"><label>{t('email')}<input type="email" name="email" autoComplete="email"/></label><label>{t('phone')}<input type="tel" name="phone" autoComplete="tel" pattern="[+0-9 ()\-]{6,24}" /></label></div>
    <button className="primary">{t('send')}</button><p>{t('draft')}</p>{draft && <label>{t('copy')}<textarea readOnly value={draft} onFocus={e=>e.target.select()}/></label>}</form></div></section>;
}