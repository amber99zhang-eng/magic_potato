'use client';

import { useState } from 'react';
import { fortuneData } from '@/data/fortune';
import { Scroll, X } from 'lucide-react';
import styles from './FortuneStickBox.module.css';

export default function FortuneStickBox() {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [showFlash, setShowFlash] = useState(false);

  const handleStartShake = () => {
    setIsOverlayOpen(true);
    setIsShaking(true);
    setResult(null);

    // Simulate 2s shaking
    setTimeout(() => {
      setIsShaking(false);
      setShowFlash(true);
      
      const randomStick = fortuneData.sticks[Math.floor(Math.random() * fortuneData.sticks.length)];
      setResult(randomStick);

      setTimeout(() => setShowFlash(false), 800);
    }, 2000);
  };

  const closeOverlay = () => {
    setIsOverlayOpen(false);
    setResult(null);
  };

  return (
    <>
      <div className={styles.fortuneBox} onClick={handleStartShake}>
        <div className={styles.fortuneIconWrapper}>
          <img 
            src="/pixel_bucket_t.png" 
            alt="摇一摇抽签" 
            className={styles.bucketImgInteractive} 
          />
        </div>
        <div className={styles.actionText}>摇一摇灵签</div>
      </div>

      {isOverlayOpen && (
        <div className={styles.overlay}>
          <button className={styles.closeBtn} onClick={closeOverlay}>
            <X size={28} />
          </button>

          {showFlash && <div className={styles.flashOverlay} />}

          {isShaking ? (
            <div className={styles.shakingContainer}>
              <div className={styles.stickIconWrapper}>
                <img 
                  src="/pixel_bucket_t.png" 
                  alt="摇签筒" 
                  className={styles.bucketImgLarge} 
                />
              </div>
              <div className={styles.shakeText}>摇晃中...</div>
            </div>
          ) : result ? (
            <div className={styles.resultCard}>
              {/* Split title from content e.g. "第73签 平：内容" */}
              <div className={styles.resultTitle}>{result.split(/[：:]/)[0]}</div>
              <div className={styles.resultText}>{result.split(/[：:]/)[1] || ''}</div>
              <button className={styles.actionBtn} onClick={closeOverlay}>收下灵运</button>
            </div>
          ) : null}
        </div>
      )}
    </>
  );
}
