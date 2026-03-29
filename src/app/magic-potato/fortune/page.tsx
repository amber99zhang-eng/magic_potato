'use client';

import { useRouter } from 'next/navigation';
import { fortuneData } from '@/data/fortune';
import { Star } from 'lucide-react';
import PhoneFrame from '@/components/PhoneFrame';
import styles from './Fortune.module.css';

export default function FortunePage() {
  const router = useRouter();
  // Get a random daily fortune for demo
  const daily = fortuneData.daily[Math.floor(Math.random() * fortuneData.daily.length)];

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
            <span className={styles.title}>每日运势</span>
            <div style={{ width: 24 }} />
          </div>

          <div className={styles.content}>
            <div className={styles.fortuneCard}>
              <div className={styles.dateLabel}>{new Date().toLocaleDateString('zh-CN')}</div>
              <div className={styles.luckBig}>{daily.luck}</div>
              <div className={styles.stars}>
                {Array.from({ length: daily.stars }).map((_, i) => (
                  <Star key={i} size={20} fill="#d8b4fe" color="#d8b4fe" />
                ))}
              </div>
              <p className={styles.quote}>{daily.quote}</p>
              
              <div className={styles.detailBox}>
                <p className={styles.detailText}>{daily.detail}</p>
              </div>
              
              <div className={styles.doDontBox}>
                <div className={styles.doSection}>
                  <div className={styles.iconCircle} style={{background: 'rgba(34, 197, 94, 0.15)', color: '#4ade80', border: '1px solid rgba(34, 197, 94, 0.3)'}}>宜</div>
                  <span>{daily.good.join('、')}</span>
                </div>
                <div className={styles.dontSection}>
                  <div className={styles.iconCircle} style={{background: 'rgba(239, 68, 68, 0.15)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.3)'}}>忌</div>
                  <span>{daily.bad.join('、')}</span>
                </div>
              </div>

              {daily.movieQuote && (
                <div className={styles.movieQuoteSection}>
                  <div className={styles.movieQuoteDivider}>
                    <span className={styles.dividerLine} />
                    <span className={styles.dividerText}>每日电影台词</span>
                    <span className={styles.dividerLine} />
                  </div>
                  <p className={styles.movieQuoteText}>“{daily.movieQuote.text}”</p>
                  <p className={styles.movieInfo}>——《{daily.movieQuote.movie}》 {daily.movieQuote.year}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
