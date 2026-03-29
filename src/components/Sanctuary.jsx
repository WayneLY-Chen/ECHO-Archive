import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useGallery } from '../context/GalleryContext';
import MemoryPanel from './MemoryPanel';
import GoldenThread from './GoldenThread';
import Timeline from './Timeline';
import Lightbox from './Lightbox';
import AtmosphericOverlay from './AtmosphericOverlay';

const Sanctuary = () => {
  const { activeYear, data, lang, setIsVaultOpen, ui } = useGallery();
  const [isPressing, setIsPressing] = useState(false);
  const timerRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth) - 0.5);
    mouseY.set((clientY / innerHeight) - 0.5);
  };

  const handlePressStart = () => {
    setIsPressing(true);
    timerRef.current = setTimeout(() => {
      setIsVaultOpen(true);
      setIsPressing(false);
    }, 1500); 
  };

  const handlePressEnd = () => {
    setIsPressing(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const currentData = data[activeYear];
  const years = [1920, 1950, 1965, 1980, 2000, 2024];
  const currentIndex = years.indexOf(activeYear);
  const prevYear = years[(currentIndex - 1 + years.length) % years.length];
  const nextYear = years[(currentIndex + 1) % years.length];

  return (
    <main 
      className="sanctuary-root"
      onMouseMove={handleMouseMove}
      style={{ cursor: 'crosshair' }}
    >
      <AtmosphericOverlay />
      
      <section style={{ 
        position: 'relative', minHeight: '100vh', 
        display: 'flex', flexDirection: 'column', alignItems: 'center', 
        paddingTop: '10vh', zIndex: 10 
      }}>
        
        <motion.div 
          style={{ 
            textAlign: 'center', marginBottom: '6vh', cursor: 'pointer',
            userSelect: 'none', WebkitUserSelect: 'none',
            zIndex: 1000, pointerEvents: 'auto'
          }}
          onMouseDown={handlePressStart}
          onMouseUp={handlePressEnd}
          onMouseLeave={handlePressEnd}
          onTouchStart={handlePressStart}
          onTouchEnd={handlePressEnd}
          animate={{ scale: isPressing ? 0.94 : 1 }}
          title={ui.secret_hint}
        >
          <motion.h1 
            key={`${activeYear}-title`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            style={{ 
              fontSize: '4.5rem', fontWeight: 300, letterSpacing: '-0.02em',
              filter: isPressing ? 'blur(1px)' : 'blur(0px)'
            }}
          >
            {currentData.title[lang]}
          </motion.h1>
          
          <motion.p 
            key={`${activeYear}-tag`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            style={{ 
              letterSpacing: '0.5em', textTransform: 'uppercase', 
              fontSize: '0.7rem', marginTop: '0.5rem' 
            }}
          >
            {activeYear} / {currentData.tag}
          </motion.p>

          <div style={{ height: '1px', background: 'rgba(0,0,0,0.05)', marginTop: '20px', width: '100px', margin: '20px auto' }}>
            {isPressing && (
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: "linear" }}
                style={{ height: '100%', background: 'var(--gold-accent)' }}
              />
            )}
          </div>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr',
          gap: '2vw', padding: '0 4vw', maxWidth: '1800px', width: '100%',
          alignItems: 'center'
        }}>
          <MemoryPanel 
            key={`${prevYear}-side`}
            data={data[prevYear]}
            mouseX={springX} mouseY={springY}
            scale={0.8} opacity={0.2}
          />

          <MemoryPanel 
            key={`${activeYear}-main`}
            data={currentData}
            mouseX={springX} mouseY={springY}
          />
          
          <MemoryPanel 
            key={`${nextYear}-side`}
            data={data[nextYear]}
            mouseX={springX} mouseY={springY}
            scale={0.8} opacity={0.2}
          />
        </div>

        <Timeline />
        <GoldenThread />
        <Lightbox />
      </section>
    </main>
  );
};

export default Sanctuary;
