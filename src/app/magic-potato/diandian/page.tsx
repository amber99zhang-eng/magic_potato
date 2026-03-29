'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useUserProfile } from '@/context/UserProfileContext';
import { ChatMessage, initialMessage, chatScripts } from '@/data/chatScripts';
import ChatBubble from '@/components/ChatBubble';
import PhoneFrame from '@/components/PhoneFrame';
import styles from './Diandian.module.css';

export default function DiandianChatPage() {
  const router = useRouter();
  const { profile, updateProfile, isProfileComplete } = useUserProfile();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const chatAreaRef = useRef<HTMLDivElement>(null);
  const [activeScript, setActiveScript] = useState<string | null>(null);
  const [scriptStep, setScriptStep] = useState(0);

  // Initialize chat based on current profile
  useEffect(() => {
    const missing = [];
    if (!profile?.mbtiType) missing.push('测我的MBTI');
    if (!profile?.zodiac) missing.push('查我的星座');
    if (!profile?.birthElement) missing.push('算我的八字');

    let text = 'Hi，我是点点\n你的魔法薯AI助手。';
    
    if (missing.length === 3) {
      text += '\n\n检测到你的魔法档案还是空白，我们需要通过 3 个觉醒任务来解锁你的完整版面。我们先从 MBTI 开始，好吗？';
    } else if (missing.length > 0) {
      text += `\n\n你已经完成了 ${3 - missing.length}/3 的觉醒！还差 ${missing.join('、')} 就能完全开启魔法大门了。我们继续吧？`;
    } else {
      text += '\n\n你的魔法档案已经完美解锁啦！你可以随时找我重新测评哦。';
    }

    setMessages([
      {
        id: 'init-smart',
        role: 'bot',
        text: text,
        options: missing.length > 0 ? missing : ['重新测评MBTI', '重新测评星座', '重新测评八字']
      }
    ]);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const addMessage = (msg: ChatMessage) => {
    setMessages(prev => [...prev, msg]);
  };

  const processBotResponse = (userText: string) => {
    setIsTyping(true);

    if (chatScripts[userText]) {
      // Start a new script sequence
      setActiveScript(userText);
      setScriptStep(1); // 0th step is sent now
      setTimeout(() => {
        addMessage({
          ...chatScripts[userText][0],
          id: Date.now().toString()
        });
        setIsTyping(false);
        
        // Auto-fire next question if there's no user input required immediately
        if (chatScripts[userText][1]?.role === 'bot') {
           setTimeout(() => advanceScript(userText, 1), 1000);
        }
      }, 1000);
    } else if (activeScript && scriptStep < chatScripts[activeScript].length) {
      // Advance current script
      setTimeout(() => {
        advanceScript(activeScript, scriptStep);
      }, 1000);
    } else {
      // Generic response
      setTimeout(() => {
        addMessage({
          id: Date.now().toString(),
          role: 'bot',
          text: '很抱歉，点点暂时还不太懂这个哦。你可以尝试点击快捷选项~',
          options: ['测我的MBTI', '查我的星座', '算我的八字']
        });
        setIsTyping(false);
      }, 1000);
    }
  };

  const advanceScript = (scriptName: string, step: number) => {
    setIsTyping(true);
    setTimeout(() => {
      addMessage({
        ...chatScripts[scriptName][step],
        id: Date.now().toString()
      });
      setScriptStep(step + 1);
      setIsTyping(false);
    }, 1000);
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    // Core navigation trigger for the end of the onboarding flow
    if (text === '回主页看结果') {
      router.push('/magic-potato');
      return;
    }

    addMessage({
      id: Date.now().toString(),
      role: 'user',
      text: text
    });
    setInputValue('');
    processBotResponse(text);
  };

  const handleSaveResult = (result: { type: string, data: any }) => {
    updateProfile(result.data);
    
    // Check if there are more missing items
    const missing = [];
    // We check against the NEW state indirectly or just let the effect handle it?
    // In a simple way, let's just add a "Next Step" message to the chat
    const updatedMbti = result.type === 'mbti' ? result.data.mbtiType : profile?.mbtiType;
    const updatedZodiac = result.type === 'zodiac' ? result.data.zodiac : profile?.zodiac;
    const updatedBazi = result.type === 'birthChart' ? result.data.birthElement : profile?.birthElement;
    
    const newMissing = [];
    if (!updatedMbti) newMissing.push('测我的MBTI');
    if (!updatedZodiac) newMissing.push('查我的星座');
    if (!updatedBazi) newMissing.push('算我的八字');

    setTimeout(() => {
      if (newMissing.length > 0) {
        addMessage({
          id: `next-${Date.now()}`,
          role: 'bot',
          text: `档案已更新！你还差 ${newMissing.length} 个任务就能完整解锁了。下一个我们做：`,
          options: newMissing
        });
      } else {
        addMessage({
          id: `congrats-${Date.now()}`,
          role: 'bot',
          text: '太棒了！三位一体觉醒完成！你的魔法薯已经完全解锁，快去看看吧！',
          options: ['回主页看结果']
        });
      }
    }, 500);
  };

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getMonth() + 1}月${now.getDate()}日 ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div className="desktop-container">
      <PhoneFrame>
        <div className={styles.pageContainer}>
          
          {/* Header */}
          <div className={styles.header}>
            <button className={styles.iconBtn} onClick={() => router.back()}>×</button>
            <div className={styles.headerTitle}>
              <div className={styles.botStatus} />
              点点
            </div>
            <button className={styles.iconBtn}>···</button>
          </div>

          {/* Chat Area */}
          <div className={styles.chatArea} ref={chatAreaRef}>
            <div className={styles.timestamp}>{getCurrentTime()}</div>
            
            {messages.map((msg) => (
              <ChatBubble
                key={msg.id}
                role={msg.role}
                text={msg.text}
                options={msg.role === 'bot' ? msg.options : undefined}
                result={msg.role === 'bot' ? msg.result : undefined}
                onOptionClick={(opt) => handleSend(opt)}
                onSaveResult={handleSaveResult}
              />
            ))}

            {isTyping && (
              <div className={styles.typingIndicator}>
                <span /><span /><span />
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className={styles.inputBar}>
            <input 
              type="text" 
              className={styles.textInput}
              placeholder="说点什么..." 
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend(inputValue)}
            />
            <button 
              className={styles.sendBtn}
              onClick={() => handleSend(inputValue)}
              disabled={!inputValue.trim()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>

        </div>
      </PhoneFrame>
    </div>
  );
}
