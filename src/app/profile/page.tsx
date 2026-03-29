'use client';

import { useRouter } from 'next/navigation';
import { Camera, Settings, Share2, Scan, Menu, Heart, Sparkles, ShoppingBag, Users } from 'lucide-react';
import PhoneFrame from '@/components/PhoneFrame';
import styles from './Profile.module.css';

export default function ProfilePage() {
  const router = useRouter();

  return (
    <div className="desktop-container">
      <PhoneFrame>
        <div className={styles.container}>
          {/* Header Section with Background */}
          <div className={styles.profileHeader}>
            <img src="/profile_bg.png" alt="背景" className={styles.bgImage} />
            
            <div className={styles.topActions}>
              <button className={styles.iconBtn}><Menu size={18} /></button>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className={styles.editBtn}><Scan size={14} /> 扫一扫</button>
                <button className={styles.iconBtn}><Share2 size={16} /></button>
              </div>
            </div>

            <div className={styles.headerOverlay}>
              <div className={styles.userInfoArea}>
                <div className={styles.mainInfoRow}>
                  <div className={styles.avatarContainer}>
                    <img src="/profile_avatar.png" alt="头像" className={styles.avatar} />
                  </div>
                  <div className={styles.textInfoColumn}>
                    <h1 className={styles.username}>春天的熊咕噜</h1>
                    <div className={styles.idInfo}>
                      <span>小红书号：601832763</span>
                      <span>IP：北京</span>
                    </div>
                  </div>
                </div>
                
                <div className={styles.statsRow}>
                  <div className={styles.statItem}>
                    <span className={styles.statValue}>194</span>
                    <span className={styles.statLabel}>关注</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statValue}>131</span>
                    <span className={styles.statLabel}>粉丝</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statValue}>4607</span>
                    <span className={styles.statLabel}>获赞与收藏</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.bioSection}>
            <p>社会观察家，北京互联网打工人</p>
            <p>爱旅行爱电影</p>
          </div>

          <div className={styles.tagRow}>
            <span className={styles.tag}>♀ 水瓶座</span>
            <span className={styles.tag}>北京朝阳</span>
          </div>

          {/* Service Cards */}
          <div className={styles.serviceGrid}>
            <div 
              className={`${styles.serviceCard} ${styles.magicPotatoCard}`}
              onClick={() => router.push('/magic-potato')}
            >
              <div className={styles.serviceIcon}><Sparkles size={18} /></div>
              <span className={styles.serviceTitle}>魔法薯</span>
              <span className={styles.serviceSub}>探索你的灵魂</span>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}><ShoppingBag size={18} /></div>
              <span className={styles.serviceTitle}>个人售卖</span>
              <span className={styles.serviceSub}>去管理中心</span>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}><Users size={18} /></div>
              <span className={styles.serviceTitle}>买手合作</span>
              <span className={styles.serviceSub}>选品与直播</span>
            </div>
          </div>

          {/* Tabs */}
          <div className={styles.tabsContainer}>
            <div className={`${styles.tab} ${styles.tabActive}`}>
              笔记
              <div className={styles.tabIndicator} />
            </div>
            <div className={styles.tab}>收藏</div>
            <div className={styles.tab}>赞过</div>
          </div>

          {/* Content Area - Placeholder */}
          <div className={styles.contentArea}>
            <div className={styles.emptyState}>
              <Camera size={48} strokeWidth={1} />
              <p>共创美好社区，快来发布第一篇笔记吧</p>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className={styles.bottomNav}>
            <button className={styles.navItem} onClick={() => router.push('/')}>
              <span className={styles.navText}>首页</span>
            </button>
            <button className={styles.navItem}>
              <span className={styles.navText}>市集</span>
            </button>
            <div className={styles.btnPlus}>+</div>
            <button className={styles.navItem}>
              <span className={styles.navText}>消息</span>
            </button>
            <button className={styles.navItem}>
              <span className={styles.navTextActive}>我</span>
            </button>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
