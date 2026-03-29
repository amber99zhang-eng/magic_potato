'use client';

import { useRouter } from 'next/navigation';
import { User, Heart } from 'lucide-react';
import styles from './PostCard.module.css';
import { Post } from '@/data/posts';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/post/${post.id}`);
  };

  return (
    <div className={styles.card} id={`post-${post.id}`} onClick={handleClick}>
      {/* Image or Text Content Area */}
      {post.imageUrl ? (
        <div 
          className={styles.imageArea}
          style={{ backgroundImage: `url(${post.imageUrl})` }}
        />
      ) : (
        <div
          className={styles.textArea}
          style={{
            backgroundColor: post.bgColor,
            height: '240px',
          }}
        >
          <h3
            className={styles.textTitle}
            style={{ color: post.titleColor || '#1a1a1a' }}
          >
            {post.title}
          </h3>

          {post.subtitle && (
            <p
              className={styles.textSubtitle}
              style={{ color: post.titleColor ? `${post.titleColor}99` : '#66666699' }}
            >
              {post.subtitle}
            </p>
          )}

          {/* Text content block */}
          {post.textContent && (
            <div
              className={styles.textBody}
              style={{ color: post.titleColor ? `${post.titleColor}cc` : '#333333cc' }}
            >
              {post.textContent.split('\n').map((line, i) => (
                <p key={i} className={line === '' ? styles.textSpacer : undefined}>
                  {line}
                </p>
              ))}
            </div>
          )}

          {/* Quiz options */}
          {post.type === 'quiz' && post.options && (
            <div className={styles.optionsGrid}>
              {post.options.map((opt, i) => (
                <span
                  key={i}
                  className={styles.optionChip}
                  style={{
                    color: post.titleColor || '#333',
                    borderColor: post.titleColor ? `${post.titleColor}33` : '#33333333',
                  }}
                >
                  {opt}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Footer: Title + Author + Likes */}
      <div className={styles.content}>
        <h4 className={styles.cardTitle}>{post.title}</h4>
        <div className={styles.footer}>
          <div className={styles.author}>
            <span className={styles.avatar}>
              <User size={12} color="#ccc" />
            </span>
            <span className={styles.authorName}>{post.author.name}</span>
          </div>
          <div className={styles.likes}>
            <Heart size={14} color="#999" strokeWidth={2} />
            <span>{post.likes >= 1000 ? `${(post.likes / 1000).toFixed(1)}k` : post.likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
