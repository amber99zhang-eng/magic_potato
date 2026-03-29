'use client';

import { PenLine } from 'lucide-react';
import styles from './InteractionBar.module.css';

interface InteractionBarProps {
  likes: number;
  comments?: number;
}

export default function InteractionBar({ likes, comments }: InteractionBarProps) {
  const likesFormatted = likes >= 10000
    ? `${(likes / 10000).toFixed(1)}万`
    : likes >= 1000
      ? `${(likes / 1000).toFixed(1)}k`
      : likes;

  const commentsFormatted = comments
    ? comments >= 10000
      ? `${(comments / 10000).toFixed(1)}万`
      : comments >= 1000
        ? `${(comments / 1000).toFixed(1)}k`
        : comments
    : 0;

  return (
    <div className={styles.interactionBar}>
      <div className={styles.commentInput}>
        <PenLine size={16} style={{ flexShrink: 0, marginRight: '4px' }} />
        <span className={styles.commentPlaceholder}>说点什么...</span>
      </div>

      <button className={styles.statBtn} id="detail-like">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        </svg>
        <span>{likesFormatted}</span>
      </button>

      <button className={styles.statBtn} id="detail-fav">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
        <span>{Math.floor(likes * 0.34)}</span>
      </button>

      <button className={styles.statBtn} id="detail-comment">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
        </svg>
        <span>{commentsFormatted}</span>
      </button>
    </div>
  );
}
