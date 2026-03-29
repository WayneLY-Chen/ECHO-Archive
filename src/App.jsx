import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GalleryProvider, useGallery } from './context/GalleryContext';
import Sanctuary from './components/Sanctuary';
import HeritageVault from './components/HeritageVault';
import './index.css';

const EntryCurtain = ({ onEnter }) => (
  <motion.div 
    className="entry-curtain"
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, scale: 1.1 }}
    transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
  >
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 2.5 }}
      style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', fontWeight: 400, letterSpacing: '0.05em' }}
    >
      Family History Archive
    </motion.h1>
    <motion.button 
      className="btn-enter"
      onClick={onEnter}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{ marginTop: '3rem' }}
    >
      Explore Records
    </motion.button>
  </motion.div>
);

const AppContent = () => {
  const { lang, setLang, hasEntered, setHasEntered, ui } = useGallery();

  const handleEnter = () => {
    setHasEntered(true);
  };

  const handleReset = () => {
    if (window.confirm("This will clear all records and custom edits. Proceed?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="app-container">
      <AnimatePresence>
        {!hasEntered && <EntryCurtain onEnter={handleEnter} />}
      </AnimatePresence>

      <div className="sub-ui" style={{ 
        position: 'fixed', top: '2rem', left: 0, right: 0, width: '100%', 
        zIndex: 500, display: 'flex', justifyContent: 'space-between', 
        padding: '0 2.5rem', pointerEvents: 'none' 
      }}>
        <button 
          onClick={handleReset}
          style={{ 
            pointerEvents: 'auto', background: 'transparent', border: 'none', 
            color: 'var(--text-muted)', fontSize: '0.6rem', letterSpacing: '0.1em',
            cursor: 'pointer', opacity: 0.2, transition: 'opacity 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.opacity = 1}
          onMouseLeave={(e) => e.target.style.opacity = 0.2}
        >
          [ {ui.reset} ]
        </button>

        <div style={{ display: 'flex', gap: '0.5rem', pointerEvents: 'auto' }}>
          {['en', 'cn'].map(l => (
            <button 
              key={l}
              className={`btn-lang ${lang === l ? 'active' : ''}`} 
              onClick={() => setLang(l)}
              style={{ 
                padding: '8px 18px', background: 'var(--glass-bg)', backdropFilter: 'blur(10px)',
                border: '1px solid var(--glass-border)', cursor: 'pointer', fontFamily: 'Outfit', color: 'var(--text-main)',
                fontSize: '0.7rem', borderRadius: '100px', textTransform: 'uppercase'
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <Sanctuary />
      <HeritageVault />
    </div>
  );
};

const App = () => (
  <GalleryProvider>
    <AppContent />
  </GalleryProvider>
);

export default App;
