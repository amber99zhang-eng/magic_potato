'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { questions } from '@/data/questions';
import { MessageCircleQuestion, CheckCircle2 } from 'lucide-react';
import PhoneFrame from '@/components/PhoneFrame';
import styles from './DailyQuestion.module.css';

export default function DailyQuestionPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [aiAnswer, setAiAnswer] = useState('');
  
  const presets = [
    '我会变有钱吗？',
    '我近期能找到好工作吗？',
    '怎样才能遇到正缘？',
    '未来的一个月运势如何？'
  ];

  const getMockAnswer = (q: string) => {
    const lowerQ = q.toLowerCase();
    if (lowerQ.includes('钱') || lowerQ.includes('财')) {
      return '星象显示你近期有偏财运，但需注意理财，不要盲目投资。坚持努力，财富自然会向你招手。';
    }
    if (lowerQ.includes('工作') || lowerQ.includes('职场')) {
      return '职场运势呈上升趋势，可能会有新的机会出现。保持自信，展现你的专业能力，成功就在不远处。';
    }
    if (lowerQ.includes('缘') || lowerQ.includes('爱') || lowerQ.includes('情')) {
      return '缘分天注定，强求不来。多参与社交活动，展现真实自我，你的那个他/她正在某个转角等你。';
    }
    if (lowerQ.includes('月') || lowerQ.includes('运')) {
      return '下个月你的能量场非常稳定，适合开启新计划。只要脚踏实地，你的愿望都有很大机会实现。';
    }
    return '宇宙给出的启示是：保持正念，顺应自然。你所担心的事物终会烟消云散，未来充满希望。';
  };

  const handleSend = () => {
    setSubmitted(true);
    setIsThinking(true);
    
    // Simulate AI thinking
    setTimeout(() => {
      setAiAnswer(getMockAnswer(query));
      setIsThinking(false);
    }, 2500);
  };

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
            <span className={styles.title}>今日一问</span>
            <div style={{ width: 24 }} />
          </div>

          <div className={styles.content}>
            <div className={styles.questionCard}>
              <div className={styles.icon}><MessageCircleQuestion size={48} color="#a78bfa" strokeWidth={1.5} /></div>
              <h2 className={styles.questionText}>告诉魔法薯，你现在的困惑是什么？</h2>
            </div>
            
            {!submitted ? (
              <div className={styles.answerSection}>
                <div className={styles.presetGrid}>
                  {presets.map((preset, idx) => (
                    <button 
                      key={idx} 
                      className={styles.presetChip}
                      onClick={() => setQuery(preset)}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <textarea 
                  className={styles.textarea}
                  placeholder="写下你想问的问题..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  rows={4}
                />
                <button 
                  className={styles.submitBtn} 
                  disabled={!query.trim()}
                  onClick={handleSend}
                >
                  发送给魔法薯
                </button>
              </div>
            ) : isThinking ? (
              <div className={styles.thinkingState}>
                <div className={styles.crystalBall}>
                  <div className={styles.innerBall} />
                  <div className={styles.glow} />
                </div>
                <p className={styles.thinkingText}>魔法薯正在凝结宇宙能量...</p>
                <div className={styles.loadingDots}>
                  <span>.</span><span>.</span><span>.</span>
                </div>
              </div>
            ) : (
              <div className={styles.successState}>
                <div className={styles.answerCard}>
                  <div className={styles.answerHeader}>
                    <div className={styles.answerAvatar}>
                      <img src="/pixel_avatar_t.png" alt="魔法薯" />
                    </div>
                    <span className={styles.answerTitle}>魔法薯的启示</span>
                  </div>
                  <p className={styles.answerBody}>{aiAnswer}</p>
                </div>
                <button className={styles.submitBtn} style={{ marginTop: 24 }} onClick={() => router.back()}>返回魔法薯</button>
              </div>
            )}
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
