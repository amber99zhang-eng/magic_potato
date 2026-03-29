'use client';

import { useRouter } from 'next/navigation';
import { useUserProfile } from '@/context/UserProfileContext';
import { Settings, Brain, Star, Scroll } from 'lucide-react';
import PhoneFrame from '@/components/PhoneFrame';
import ProfileCard from '@/components/ProfileCard';
import FeatureGrid from '@/components/FeatureGrid';
import FortuneStickBox from '@/components/FortuneStickBox';
import ProfileFormDrawer from '@/components/ProfileFormDrawer';
import ConfirmDialog from '@/components/ConfirmDialog';
import { useState, useEffect } from 'react';
import styles from './MagicPotato.module.css';

export default function MagicPotatoPage() {
  const router = useRouter();
  const { profile, isLoading, clearProfile, isProfileComplete } = useUserProfile();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const isProfileEmpty = !profile || (!profile.mbtiType && !profile.zodiac && !profile.birthElement);
  const isInProgress = !isProfileEmpty && !isProfileComplete;

  if (!hasMounted || isLoading) {
    return (
      <div className="desktop-container">
        <PhoneFrame>
          <div className={styles.container}>
            <div className={styles.header}>
              <span className={styles.title}>魔法薯</span>
            </div>
            <div className={styles.loadingArea}>
              <div className={styles.spinner} />
              <p>正在同步星辰数据...</p>
            </div>
          </div>
        </PhoneFrame>
      </div>
    );
  }

  return (
    <div className="desktop-container">
      <PhoneFrame>
        <div className={styles.container}>
          {/* Header */}
          <div className={styles.header}>
            <button className={styles.backBtn} onClick={() => router.push('/')}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <span className={styles.title}>魔法薯</span>
            {isProfileEmpty ? (
              <div style={{ width: 24 }} />
            ) : (
              <button 
                className={styles.settingsBtn} 
                onClick={() => setIsResetDialogOpen(true)}
                title="重置档案"
              >
                <Settings size={20} />
              </button>
            )}
          </div>

          {/* Character Image Area */}
          <ProfileCard profile={profile} isEmpty={isProfileEmpty} />

          {/* Stats Bar */}
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statLabel}><Brain size={16} /> MBTI</div>
              <div className={styles.statValue}>{profile?.mbtiType || '???'}</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}><Star size={16} /> 星座</div>
              <div className={styles.statValue}>{profile?.zodiac || '???'}</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}><Scroll size={16} /> 八字</div>
              <div className={styles.statValue}>{profile?.birthElement ? profile.birthElement + '命' : '???'}</div>
            </div>
          </div>

          {/* Onboarding / Quest Box */}
          {!isProfileComplete && (
            <div className={styles.onboardingCard}>
              <div className={styles.onboardingTitle}>
                {isProfileEmpty ? '让点点来认识你吧' : '星辰觉醒中...'}
              </div>
              <p className={styles.onboardingSub}>
                {isProfileEmpty 
                  ? '解锁 3 个维度即可开启完整魔法大门' 
                  : `已解锁 ${[profile?.mbtiType, profile?.zodiac, profile?.birthElement].filter(Boolean).length}/3 项任务`}
              </p>
              
              <div className={styles.questProgress}>
                <div className={`${styles.questStep} ${profile?.mbtiType ? styles.stepDone : ''}`}>
                  <Brain size={14} /> MBTI
                </div>
                <div className={`${styles.questStep} ${profile?.zodiac ? styles.stepDone : ''}`}>
                  <Star size={14} /> 星座
                </div>
                <div className={`${styles.questStep} ${profile?.birthElement ? styles.stepDone : ''}`}>
                  <Scroll size={14} /> 八字
                </div>
              </div>

              <button 
                className={styles.btnPrimary}
                onClick={() => router.push('/magic-potato/diandian')}
              >
                {isProfileEmpty ? '开始AI对话' : '继续解锁'}
              </button>
              
              {isProfileEmpty && (
                <button className={styles.btnSecondary} onClick={() => setIsDrawerOpen(true)}>
                  手动填写档案
                </button>
              )}
            </div>
          )}

          {isDrawerOpen && <ProfileFormDrawer onClose={() => setIsDrawerOpen(false)} />}

          <ConfirmDialog 
            isOpen={isResetDialogOpen}
            title="确认重置档案？"
            message="一旦确认重置，你之前的所有测评数据（MBTI、星座、八字）都将被永久清空，系统将引导你重新开始测评。"
            onConfirm={() => {
              clearProfile();
              setIsResetDialogOpen(false);
            }}
            onCancel={() => setIsResetDialogOpen(false)}
          />

          {isProfileComplete && (
            <>
              {/* Feature Grid */}
              <FeatureGrid />
              {/* Fortune Stick */}
              <FortuneStickBox />
            </>
          )}

        </div>
      </PhoneFrame>
    </div>
  );
}
