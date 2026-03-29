'use client';

import { useRouter } from 'next/navigation';
import styles from './DetailHeader.module.css';

interface DetailHeaderProps {
  author: {
    name: string;
    avatar: string;
  };
}

export default function DetailHeader({ author }: DetailHeaderProps) {
  const router = useRouter();

  return (
    <div className={styles.header}>
      <button className={styles.backBtn} onClick={() => router.back()} id="detail-back">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div className={styles.authorInfo}>
        <div className={styles.authorAvatar}>{author.avatar}</div>
        <div className={styles.authorMeta}>
          <span className={styles.authorNameDetail}>{author.name}</span>
        </div>
      </div>

      <button className={styles.followBtn} id="detail-follow">关注</button>

      <button className={styles.shareBtn} id="detail-share">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" />
          <polyline points="16,6 12,2 8,6" />
          <line x1="12" y1="2" x2="12" y2="15" />
        </svg>
      </button>
    </div>
  );
}
