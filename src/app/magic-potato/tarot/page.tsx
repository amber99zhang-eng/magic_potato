'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { tarotCards } from '@/data/tarot';
import { Moon } from 'lucide-react';
import PhoneFrame from '@/components/PhoneFrame';
import styles from './Tarot.module.css';

export default function TarotPage() {
  const router = useRouter();
  const [isSpread, setIsSpread] = useState(false);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [isRevealing, setIsRevealing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [finalCards, setFinalCards] = useState<any[]>([]);

  // Virtual deck for the fan (20 cards)
  const virtualDeck = Array.from({ length: 20 }, (_, i) => i);

  useEffect(() => {
    // Automatically trigger fan spread on mount
    const timer = setTimeout(() => setIsSpread(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleCardSelect = (idx: number) => {
    if (!isSpread || isRevealing || showResults || selectedIndices.includes(idx)) return;
    if (selectedIndices.length >= 3) return;

    const newSelected = [...selectedIndices, idx];
    setSelectedIndices(newSelected);

    // If 3 cards are selected, trigger the opening reveal
    if (newSelected.length === 3) {
      // Pick 3 real cards for the final result
      const shuffled = [...tarotCards].sort(() => 0.5 - Math.random());
      setFinalCards(shuffled.slice(0, 3));
      
      setTimeout(() => {
        setIsRevealing(true);
        // After reveal animation, show textual results
        setTimeout(() => {
          setShowResults(true);
          setIsRevealing(false);
        }, 2500);
      }, 600);
    }
  };

  return (
    <div className="desktop-container">
      <PhoneFrame>
        <div className={styles.pageContainer}>
          <div className={styles.header}>
            <button className={styles.backBtn} onClick={() => router.back()}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <span className={styles.title}>塔罗占卜</span>
            <div style={{ width: 24 }} />
          </div>

          <div className={styles.content}>
            {!showResults && !isRevealing ? (
              <div className={styles.gameSection}>
                <div className={styles.instructions}>
                  <p>{selectedIndices.length < 3 ? '请在心中默想你的问题' : '命运已经锁定...'}</p>
                  <p>{selectedIndices.length < 3 ? `从扇面中挑选 3 张牌 (${selectedIndices.length}/3)` : '正在揭开真实面目...'}</p>
                </div>
                
                <div className={styles.cardsContainer}>
                  <div className={styles.deckStack}>
                    {virtualDeck.map((_, idx) => {
                      const isSelected = selectedIndices.includes(idx);
                      const isDimmed = selectedIndices.length >= 3 && !isSelected;
                      
                      // Calculate rotation for fan: full width spread with 20 cards
                      // Wider arc (approx -70deg to +70deg) for immersive table feel
                      const angle = isSpread ? (idx - 9.5) * 7.5 : 0;
                      const zIndex = isSelected ? 100 : idx;
                      
                      return (
                        <div 
                          key={idx}
                          className={`${styles.fanCard} ${isSelected ? styles.selected : ''} ${isDimmed ? styles.dimmed : ''}`}
                          style={{ 
                            transform: `rotate(${angle}deg)`,
                            zIndex: zIndex,
                            transitionDelay: `${idx * 0.03}s`
                          }}
                          onClick={() => handleCardSelect(idx)}
                        >
                          <img src="/pixel_tarot_back_t.png" alt="Card back" className={styles.fanCardImg} />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : isRevealing ? (
              <div className={styles.revealOverlay}>
                <div className={styles.flashEffect} />
                <div className={styles.instructions} style={{ marginBottom: 40 }}>
                  <p>星辰共鸣中...</p>
                </div>
                <div className={styles.revealSequence}>
                  {finalCards.map((card, idx) => (
                    <div key={idx} className={styles.revealingCard} style={{ animationDelay: `${idx * 0.4}s` }}>
                      <div className={styles.revealCardBack}>
                        <img src="/pixel_tarot_back_t.png" alt="Back" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                      </div>
                      <div className={styles.revealCardFront}>
                         {/* Using the 3-card results image, but scaled/clipped or just representative per card */}
                        <img src="/pixel_tarot_results_t.png" alt={card.name} style={{ width: '300%', height: '100%', objectFit: 'cover', marginLeft: `-${idx * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className={styles.resultContainer}>
                <div className={styles.cardRow} style={{ minHeight: 220, marginBottom: 20 }}>
                  {finalCards.map((card, idx) => (
                    <div key={idx} className={styles.resultCardWrapper}>
                      <img 
                        src="/pixel_tarot_results_t.png" 
                        alt={card.name} 
                        style={{ 
                          width: '300%', 
                          height: '100%', 
                          objectFit: 'cover', 
                          borderRadius: 12,
                          marginLeft: `-${idx * 100}%` 
                        }} 
                      />
                    </div>
                  ))}
                </div>

                <div className={styles.interpretations}>
                  <h3 className={styles.interpTitle}>命运的启示</h3>
                  {finalCards.map((card, idx) => (
                    <div key={idx} className={styles.interpItem}>
                      <div className={styles.interpHeader}>
                        <span className={styles.interpLabel}>{['过去', '现在', '未来'][idx]}</span>
                        <span className={styles.interpCardName}>{card.name}</span>
                      </div>
                      <p className={styles.interpText}>{card.meaning}</p>
                    </div>
                  ))}
                  <button className={styles.backBtn} style={{ marginTop: 20, textDecoration: 'underline' }} onClick={() => {
                    setShowResults(false);
                    setSelectedIndices([]);
                    setIsSpread(false);
                    setTimeout(() => setIsSpread(true), 100);
                  }}>重抽一盘</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
