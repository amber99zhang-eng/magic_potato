'use client';

import { useState } from 'react';
import { useUserProfile } from '@/context/UserProfileContext';
import styles from './ProfileFormDrawer.module.css';

interface ProfileFormDrawerProps {
  onClose: () => void;
}

const MBTI_TYPES = ['INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP', 'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP'];
const ZODIACS = ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座'];
const ELEMENTS = ['金', '木', '水', '火', '土']; // Mock elements for birth chart

export default function ProfileFormDrawer({ onClose }: ProfileFormDrawerProps) {
  const { updateProfile } = useUserProfile();
  
  const [mbti, setMbti] = useState(MBTI_TYPES[0]);
  const [zodiac, setZodiac] = useState(ZODIACS[0]);
  const [birthDate, setBirthDate] = useState('');

  const handleSubmit = () => {
    // Generate a mock birth chart based on birth date or just randomness for the demo
    const randomElement = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
    const mockChart = `天干地支·${randomElement}旺`;
    
    updateProfile({
      mbtiType: mbti,
      mbtiName: '自定义性格分析',
      zodiac: zodiac,
      zodiacElement: '未知',
      birthChart: mockChart,
      birthElement: randomElement
    });
    
    onClose();
  };

  return (
    <>
      <div className={styles.drawerOverlay} onClick={onClose} />
      <div className={styles.drawerContainer}>
        <div className={styles.handleBlock} />
        <h3 className={styles.title}>手动建立魔法档案</h3>

        <div className={styles.formGroup}>
          <label className={styles.label}>MBTI (16型人格)</label>
          <select 
            className={styles.select}
            value={mbti}
            onChange={(e) => setMbti(e.target.value)}
          >
            {MBTI_TYPES.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>星座</label>
          <select 
            className={styles.select}
            value={zodiac}
            onChange={(e) => setZodiac(e.target.value)}
          >
            {ZODIACS.map(z => (
              <option key={z} value={z}>{z}</option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>出生日期 (用于生成八字盘)</label>
          <input 
            type="date" 
            className={styles.input}
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
          />
        </div>

        <button className={styles.submitBtn} onClick={handleSubmit}>
          生成我的档案
        </button>
      </div>
    </>
  );
}
