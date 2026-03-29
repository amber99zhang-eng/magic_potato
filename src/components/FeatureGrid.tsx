'use client';

import { useRouter } from 'next/navigation';
import { PixelCalendar, PixelQuestion, PixelMoon, PixelTest } from './PixelIcons';
import styles from '../app/magic-potato/MagicPotato.module.css';

export default function FeatureGrid() {
  const router = useRouter();

  return (
    <div className={styles.featureGrid}>
      <div className={styles.featureCard} onClick={() => router.push('/magic-potato/fortune')}>
        <div className={styles.featureIcon}><PixelCalendar size={28} /></div>
        <div className={styles.featureName}>每日运势</div>
      </div>
      <div className={styles.featureCard} onClick={() => router.push('/magic-potato/daily-question')}>
        <div className={styles.featureIcon}><PixelQuestion size={28} /></div>
        <div className={styles.featureName}>今日一问</div>
      </div>
      <div className={styles.featureCard} onClick={() => router.push('/magic-potato/tarot')}>
        <div className={styles.featureIcon}><PixelMoon size={28} /></div>
        <div className={styles.featureName}>塔罗占卜</div>
      </div>
      <div className={styles.featureCard} onClick={() => router.push('/magic-potato/test')}>
        <div className={styles.featureIcon}><PixelTest size={28} /></div>
        <div className={styles.featureName}>测一测</div>
      </div>
    </div>
  );
}
