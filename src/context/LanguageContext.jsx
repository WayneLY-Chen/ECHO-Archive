import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en'); // 'en' or 'cn'

  const translations = {
    en: {
      title: 'Memory Sanctuary',
      subtitle: 'A space for connected digital heritage',
      enter: 'Enter Gallery',
      back: 'Back to Start',
      p1_title: 'Generational Legacy',
      p1_desc: 'Tracing the threads of history through curated visual memories.',
      p2_title: 'Shared Moments',
      p2_desc: 'The intangible bonds that define our collective identity.',
      p3_title: 'Digital Eternity',
      p3_desc: 'Preserving the essence of existence in the light of the future.',
      no_people: 'Focusing on the space of memory.'
    },
    cn: {
      title: '記憶聖殿',
      subtitle: '數位遺產的連結空間',
      enter: '進入藝廊',
      back: '返回起始',
      p1_title: '世代傳承',
      p1_desc: '透過精心策劃的視覺記憶，追溯歷史的絲線。',
      p2_title: '共享時刻',
      p2_desc: '那些定義我們集體認同的無形連結。',
      p3_title: '數位永恆',
      p3_desc: '在未來的光輝中，完整保存生命的本質。',
      no_people: '專注於記憶中的空間感。'
    }
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
