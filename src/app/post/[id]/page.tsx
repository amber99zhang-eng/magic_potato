'use client';

import { useParams, useRouter } from 'next/navigation';
import { posts } from '@/data/posts';
import PhoneFrame from '@/components/PhoneFrame';
import DetailHeader from '@/components/DetailHeader';
import InteractionBar from '@/components/InteractionBar';
import FloatingMagicButton from '@/components/FloatingMagicButton';
import styles from './PostDetail.module.css';

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const postId = params.id as string;
  const post = posts.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="desktop-container">
        <PhoneFrame>
          <div className={styles.detailPage}>
            <div className={styles.header}>
              <button className={styles.backBtn} onClick={() => router.back()}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <span>帖子不存在</span>
            </div>
          </div>
        </PhoneFrame>
      </div>
    );
  }

  return (
    <div className="desktop-container">
      <PhoneFrame>
        <div className={styles.detailPage}>
          {/* Header: ← Author Follow Share */}
          <DetailHeader author={post.author} />

          {/* Content Area */}
          <div className={styles.contentArea}>
            {/* Post Content Card */}
            <div
              className={styles.contentCard}
              style={{
                backgroundColor: post.bgColor,
                color: post.titleColor || '#1a1a1a',
              }}
            >
              <h2 className={styles.contentTitle}>{post.title}</h2>

              {post.subtitle && (
                <p className={styles.contentSubtitle}>{post.subtitle}</p>
              )}

              {post.textContent && (
                <div className={styles.contentBody}>
                  {post.textContent.split('\n').map((line, i) => (
                    <p key={i} className={line === '' ? styles.bodySpacer : undefined}>
                      {line}
                    </p>
                  ))}
                </div>
              )}

              {post.type === 'quiz' && post.options && (
                <div className={styles.contentOptions}>
                  {post.options.map((opt, i) => (
                    <span
                      key={i}
                      className={styles.optionItem}
                      style={{
                        borderColor: `${post.titleColor || '#333'}44`,
                        color: post.titleColor || '#333',
                      }}
                    >
                      {opt}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Pagination dots */}
            <div className={styles.pagination}>
              <div className={`${styles.dot} ${styles.dotActive}`} />
              <div className={styles.dot} />
            </div>

            {/* Text section */}
            <div className={styles.textSection}>
              <h2 className={styles.postTitle}>{post.title}</h2>
              <p className={styles.postDesc}>
                {post.subtitle || post.textContent?.split('\n')[0] || ''}
              </p>
              {post.tags && (
                <div className={styles.postTags}>
                  {post.tags.map(tag => (
                    <span key={tag} className={styles.tag}>#{tag}</span>
                  ))}
                </div>
              )}
            </div>
            {/* Floating Magic Potato Button — only for magic posts */}
            {post.isMagicPost && <FloatingMagicButton />}
          </div>

          {/* Bottom Interaction Bar */}
          <InteractionBar likes={post.likes} comments={post.comments} />
        </div>
      </PhoneFrame>
    </div>
  );
}
