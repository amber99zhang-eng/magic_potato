'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './XHSHome.module.css';
import PostCard from './PostCard';
import { posts } from '@/data/posts';

export default function XHSHome() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('发现');
  const [visibleCount, setVisibleCount] = useState(4);
  const tabs = ['关注', '发现', '北京'];

  const displayPosts = posts.slice(0, visibleCount);
  const leftPosts = displayPosts.filter((_, i) => i % 2 === 0);
  const rightPosts = displayPosts.filter((_, i) => i % 2 === 1);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight - scrollTop <= clientHeight + 100) {
      if (visibleCount < posts.length) {
        setVisibleCount(prev => Math.min(prev + 4, posts.length));
      }
    }
  };

  return (
    <div className={styles.container}>
      {/* Top Navigation — matches home_page_demo.png */}
      <div className={styles.topNav}>
        {/* Left: message icon */}
        <button className={styles.navIconBtn} id="nav-message">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
          </svg>
        </button>

        {/* Center: tabs */}
        <div className={styles.tabs}>
          {tabs.map(tab => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
              id={`tab-${tab}`}
            >
              {tab}
              {activeTab === tab && <div className={styles.tabIndicator} />}
            </button>
          ))}
        </div>

        {/* Right: search icon */}
        <button className={styles.navIconBtn} id="nav-search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </button>
      </div>

      {/* Feed */}
      <div className={styles.feed} onScroll={handleScroll}>
        <div className={styles.column}>
          {leftPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        <div className={styles.column}>
          {rightPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* Bottom Tab Bar — matches home_page_demo.png */}
      <div className={styles.bottomBar}>
        <button className={styles.bottomTab} id="tab-home">
          <span className={styles.tabTextActive}>首页</span>
        </button>

        <button className={styles.bottomTab} id="tab-market">
          <span className={styles.tabText}>市集</span>
        </button>

        <button className={styles.bottomTabCenter} id="tab-create">
          <div className={styles.addButton}>+</div>
        </button>

        <button className={styles.bottomTab} id="tab-msg">
          <span className={styles.tabText}>消息</span>
        </button>

        <button className={styles.bottomTab} id="tab-me" onClick={() => router.push('/profile')}>
          <span className={styles.tabText}>我</span>
        </button>
      </div>
    </div>
  );
}
