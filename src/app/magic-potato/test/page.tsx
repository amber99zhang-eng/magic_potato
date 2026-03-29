'use client';

import { useRouter } from 'next/navigation';
import { posts } from '@/data/posts';
import { Users, Search, Zap, Activity, ChevronRight, Loader2 } from 'lucide-react';
import PostCard from '@/components/PostCard';
import PhoneFrame from '@/components/PhoneFrame';
import styles from './TestPage.module.css';

export default function TestPage() {
  const router = useRouter();
  const testPosts = posts.filter(post => post.type === 'quiz');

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
            <span className={styles.title}>测一测</span>
            <div style={{ width: 24 }} />
          </div>

          <div className={styles.content}>
            {/* Top Action Grid */}
            <div className={styles.actionGrid}>
              <div className={styles.actionCard} style={{ '--accent': '#a78bfa' } as any}>
                <div className={styles.actionIcon}><Users size={20} /></div>
                <div className={styles.actionInfo}>
                  <span className={styles.actionName}>九型人格</span>
                  <span className={styles.actionDesc}>性格深度分析</span>
                </div>
              </div>
              <div className={styles.actionCard} style={{ '--accent': '#fb7185' } as any}>
                <div className={styles.actionIcon}><Search size={20} /></div>
                <div className={styles.actionInfo}>
                  <span className={styles.actionName}>隐藏人格</span>
                  <span className={styles.actionDesc}>探索未知的你</span>
                </div>
              </div>
              <div className={styles.actionCard} style={{ '--accent': '#38bdf8' } as any}>
                <div className={styles.actionIcon}><Zap size={20} /></div>
                <div className={styles.actionInfo}>
                  <span className={styles.actionName}>智商测试</span>
                  <span className={styles.actionDesc}>逻辑潜能评估</span>
                </div>
              </div>
              <div className={styles.actionCard} style={{ '--accent': '#4ade80' } as any}>
                <div className={styles.actionIcon}><Activity size={20} /></div>
                <div className={styles.actionInfo}>
                  <span className={styles.actionName}>心理健康</span>
                  <span className={styles.actionDesc}>状态压力诊断</span>
                </div>
              </div>
            </div>

            {/* Feed Header */}
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>发现趣味测试</h2>
              <button className={styles.moreBtn}>
                换一批 <ChevronRight size={14} />
              </button>
            </div>

            <div className={styles.feedGrid}>
              {/* Left Column */}
              <div className={styles.column}>
                {testPosts.filter((_, i) => i % 2 === 0).map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
              {/* Right Column */}
              <div className={styles.column}>
                {testPosts.filter((_, i) => i % 2 === 1).map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>

            {/* Loading Simulator */}
            <div className={styles.loaderContainer}>
              <Loader2 className={styles.spinner} size={20} />
              <span>正在加载更多测试...</span>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
