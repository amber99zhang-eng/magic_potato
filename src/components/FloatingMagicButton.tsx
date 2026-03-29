'use client';

import { useRouter } from 'next/navigation';
import styles from './FloatingMagicButton.module.css';

export default function FloatingMagicButton() {
  const router = useRouter();

  return (
    <button
      className={styles.floatingBtn}
      onClick={() => router.push('/magic-potato')}
      id="floating-magic-btn"
      aria-label="进入魔法薯"
    >
      <div className={styles.floatingBtnImageWrapper}>
        <img 
          src="/pixel_avatar_t.png" 
          alt="魔法薯" 
          className={styles.floatingBtnImg}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }} 
        />
      </div>
    </button>
  );
}
