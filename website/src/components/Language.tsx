'use client';
import { useEffect, useState } from 'react';
import { createInstance, type i18n } from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import content from '../locales/content-en.json';
import model from '../locales/model-en.json';

export async function selectLanguage(instance: i18n, language: 'en' | 'si') {
  if (language === 'si' && !instance.hasResourceBundle('si','translation')) {
    const [labels, sections, scene] = await Promise.all([import('../locales/si.json'),import('../locales/content-si.json'),import('../locales/model-si.json')]);
    instance.addResourceBundle('si','translation',{...labels.default,...sections.default,model:scene.default});
  }
  await instance.changeLanguage(language);
  document.documentElement.lang = language;
  try { localStorage.setItem('language', language); } catch { /* Storage is optional. */ }
}
export default function Language({children}:{children:React.ReactNode}) {
  const [instance] = useState(() => {
    const instance = createInstance();
    void instance.use(initReactI18next).init({resources:{en:{translation:{...en,...content,model}}},lng:'en',fallbackLng:'en',initImmediate:false,interpolation:{escapeValue:false}});
    return instance;
  });
  useEffect(() => {
    try { if (localStorage.getItem('language') === 'si') void selectLanguage(instance,'si'); } catch { /* Use English when storage is unavailable. */ }
  }, [instance]);
  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}