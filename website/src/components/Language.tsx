'use client';
import { useState } from 'react';
import { createInstance } from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import contentEn from '../locales/content-en.json';
import modelEn from '../locales/model-en.json';
import si from '../locales/si.json';
import contentSi from '../locales/content-si.json';
import modelSi from '../locales/model-si.json';

const resources = {
  en: { translation: { ...en, ...contentEn, model: modelEn } },
  si: { translation: { ...si, ...contentSi, model: modelSi } }
};

export default function Language({children,locale}:{children:React.ReactNode;locale:'en'|'si'}) {
  const [instance] = useState(() => {
    const instance = createInstance();
    void instance.use(initReactI18next).init({resources,lng:locale,fallbackLng:'en',initImmediate:false,interpolation:{escapeValue:false}});
    return instance;
  });
  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}