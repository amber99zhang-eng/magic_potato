'use client';

import React from 'react';
import styles from './ChatBubble.module.css';

interface ChatBubbleProps {
  role: 'bot' | 'user';
  text: string;
  options?: string[];
  onOptionClick?: (option: string) => void;
  result?: {
    type: 'mbti' | 'zodiac' | 'birthChart';
    data: any;
  };
  onSaveResult?: (result: any) => void;
}

export default function ChatBubble({ role, text, options, onOptionClick, result, onSaveResult }: ChatBubbleProps) {
  const isBot = role === 'bot';

  return (
    <div className={`${styles.bubbleContainer} ${isBot ? styles.botContainer : styles.userContainer}`}>
      <div className={`${styles.bubble} ${isBot ? styles.botBubble : styles.userBubble}`}>
        {text}
        
        {isBot && options && options.length > 0 && (
          <div className={styles.optionsArea}>
            {options.map((opt, i) => (
              <button 
                key={i} 
                className={styles.optionBtn}
                onClick={() => onOptionClick && onOptionClick(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {isBot && result && onSaveResult && (
          <button 
            className={styles.actionBtn}
            onClick={() => onSaveResult(result)}
          >
            ✨ 生成到魔法薯
          </button>
        )}
      </div>
    </div>
  );
}
