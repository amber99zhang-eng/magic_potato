'use client';

import { UserProfile } from '@/context/UserProfileContext';
import { User, Wand2 } from 'lucide-react';
import styles from '../app/magic-potato/MagicPotato.module.css'; // Reusing some base styles or we can copy

// Map MBTI type to its unique character avatar
const MBTI_AVATARS: Record<string, string> = {
  INTJ: '/characters/intj.png',
  INTP: '/characters/intp.png',
  ENTJ: '/characters/entj.png',
  ENTP: '/characters/entp.png',
  INFJ: '/characters/infj.png',
  INFP: '/characters/infp.png',
  ENFJ: '/characters/enfj.png',
  ENFP: '/characters/enfp.png',
  ISTJ: '/characters/istj.png',
  ISFJ: '/characters/isfj.png',
  ESTJ: '/characters/estj.png',
  ESFJ: '/characters/esfj.png',
  ISTP: '/characters/istp.png',
  ISFP: '/characters/isfp.png',
  ESTP: '/characters/estp.png',
  ESFP: '/characters/esfp.png',
};

function getAvatarSrc(mbtiType: string | null | undefined): string {
  if (mbtiType && MBTI_AVATARS[mbtiType.toUpperCase()]) {
    return MBTI_AVATARS[mbtiType.toUpperCase()];
  }
  return '/pixel_avatar_t.png'; // fallback
}

interface ProfileCardProps {
  profile: UserProfile | null;
  isEmpty: boolean;
}

export default function ProfileCard({ profile, isEmpty }: ProfileCardProps) {
  const avatarSrc = getAvatarSrc(profile?.mbtiType);

  return (
    <div className={styles.characterArea}>
      {isEmpty ? (
        <>
          <div className={`${styles.characterImage} ${styles.characterEmpty}`}>
            <User size={32} strokeWidth={1.5} color="var(--xhs-text-muted)" />
          </div>
          <div className={styles.characterText}>还没有认识你呢~</div>
        </>
      ) : (
        <>
          <div className={styles.characterImage}>
            <img 
              src={avatarSrc} 
              alt={`${profile?.mbtiType || '角色'}形象`} 
              style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
              onError={(e) => {
                // Fallback to default avatar if specific type image fails to load
                if (e.currentTarget.src !== '/pixel_avatar_t.png') {
                  e.currentTarget.src = '/pixel_avatar_t.png';
                } else {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wand2"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>';
                }
              }} 
            />
          </div>
        </>
      )}
    </div>
  );
}
