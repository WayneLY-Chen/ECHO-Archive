import React, { createContext, useContext, useState, useEffect } from 'react';

const GalleryContext = createContext();

const CACHE_VERSION = "1.7";

const DEFAULT_CONTENT = {
  2024: {
    id: 1, tag: 'Modern',
    title: { en: 'Modern Records', cn: '現代紀錄' },
    desc: { en: 'Our current footprints.', cn: '紀錄當下的生活脈絡。' },
    story: { en: 'The age of instant connection.', cn: '這是在此時此刻留下的數位存檔。' },
    image: 'https://picsum.photos/id/64/1000/1200',
    filters: { grayscale: 100, sepia: 10, brightness: 100 }
  },
  2000: {
    id: 2, tag: 'Millennium',
    title: { en: 'The New Millennium', cn: '千禧世代' },
    desc: { en: 'The start of a new century.', cn: '跨越世紀的轉折點。' },
    story: { en: 'A turn of the century memory.', cn: '2000 年，我們對未來充滿了最直接的期待。' },
    image: 'https://picsum.photos/id/91/1000/1200',
    filters: { grayscale: 100, sepia: 20, brightness: 100 }
  },
  1980: {
    id: 3, tag: 'Analog',
    title: { en: 'The Eighties', cn: '八零年代' },
    desc: { en: 'Memories on film.', cn: '底片相機保留的珍貴影像。' },
    story: { en: 'The golden age of analog.', cn: '那是關於膠捲、彩色與實體期待的記憶。' },
    image: 'https://picsum.photos/id/129/1000/1200',
    filters: { grayscale: 100, sepia: 25, brightness: 95 }
  },
  1965: {
    id: 4, tag: 'Mid-Century',
    title: { en: 'The Sixties', cn: '六零年代' },
    desc: { en: 'Elegance in mono.', cn: '黑白影像中蘊含的優雅。' },
    story: { en: 'A time of great change.', cn: '那是家族基石奠定的重要時刻。' },
    image: 'https://picsum.photos/id/177/1000/1200',
    filters: { grayscale: 100, sepia: 35, brightness: 90 }
  },
  1950: {
    id: 5, tag: 'Post-War',
    title: { en: 'The Fifties', cn: '五零年代' },
    desc: { en: 'The early records.', cn: '早期生活的初步存檔。' },
    story: { en: 'Resilience and hope.', cn: '我們的長輩，在那個年代開創了最初的家園。' },
    image: 'https://picsum.photos/id/202/1000/1200',
    filters: { grayscale: 100, sepia: 40, brightness: 85 }
  },
  1920: {
    id: 6, tag: 'Origins',
    title: { en: 'The Beginnings', cn: '起點年代' },
    desc: { en: 'Where it all started.', cn: '跨越一個世紀的檔案源頭。' },
    story: { en: 'The source of our family records.', cn: '這是存檔開始的地方，記載著最初的奮鬥與遷徙。' },
    image: 'https://picsum.photos/id/249/1000/1200',
    filters: { grayscale: 100, sepia: 50, brightness: 80 }
  }
};

export const GalleryProvider = ({ children }) => {
  const [activeYear, setActiveYear] = useState(2024);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [lang, setLang] = useState('en');
  const [hasEntered, setHasEntered] = useState(false);
  
  const [galleryData, setGalleryData] = useState(() => {
    const savedString = localStorage.getItem('digital_gallery_data');
    const savedVersion = localStorage.getItem('gallery_cache_version');
    
    if (!savedString || savedVersion !== CACHE_VERSION) {
      localStorage.setItem('gallery_cache_version', CACHE_VERSION);
      return DEFAULT_CONTENT;
    }

    try {
      const saved = JSON.parse(savedString);
      const merged = { ...DEFAULT_CONTENT };
      Object.keys(saved).forEach(key => {
        merged[key] = { ...merged[key], ...saved[key] };
      });
      return merged;
    } catch (e) {
      return DEFAULT_CONTENT;
    }
  });

  useEffect(() => {
    localStorage.setItem('digital_gallery_data', JSON.stringify(galleryData));
  }, [galleryData]);

  const updatePhoto = (year, newData) => {
    setGalleryData(prev => ({
      ...prev,
      [year]: { ...prev[year], ...newData }
    }));
  };

  const t = {
    en: {
      unlock: 'Content Manager', letters_title: 'Archive Manager',
      letter_from: 'Source:', letter_to: 'Year:', close: 'Close', details: 'Edit Record',
      timeline: 'Timeline', secret_hint: 'Hold title to edit.',
      edit_img: 'Image URL', edit_grayscale: 'Grayscale', edit_sepia: 'Sepia Filter',
      edit_bright: 'Brightness', save_success: 'Records Updated', reset: 'RESET DATA'
    },
    cn: {
      unlock: '內容管理中心', letters_title: '檔案管理',
      letter_from: '來源:', letter_to: '年份:', close: '關閉', details: '編輯內容',
      timeline: '年度導航', secret_hint: '長按標題以進行編輯。',
      edit_img: '影像連結', edit_grayscale: '黑白比例', edit_sepia: '懷舊濾鏡',
      edit_bright: '亮度調節', save_success: '檔案已更新', reset: '恢復預設值'
    }
  };

  return (
    <GalleryContext.Provider value={{ 
      activeYear, setActiveYear, selectedPhoto, setSelectedPhoto,
      isVaultOpen, setIsVaultOpen, lang, setLang,
      hasEntered, setHasEntered,
      data: galleryData, updatePhoto, ui: t[lang]
    }}>
      {children}
    </GalleryContext.Provider>
  );
};

export const useGallery = () => useContext(GalleryContext);
