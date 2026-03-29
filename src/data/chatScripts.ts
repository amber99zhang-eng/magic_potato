export type ChatMessage = {
  id: string;
  role: 'bot' | 'user';
  text: string;
  options?: string[]; // 快捷回复选项
  result?: {
    type: 'mbti' | 'zodiac' | 'birthChart';
    data: any;
  };
};

export const initialMessage: ChatMessage = {
  id: 'init-1',
  role: 'bot',
  text: 'Hi，我是点点\n你的魔法薯AI助手。\n\n我可以帮你了解：\n· 你的MBTI人格\n· 你的星座特质\n· 你的生辰八字',
  options: ['测我的MBTI', '查我的星座', '算我的八字']
};

export const chatScripts: Record<string, Omit<ChatMessage, 'id'>[]> = {
  '测我的MBTI': [
    { role: 'bot', text: '好的！我来帮你测MBTI...' },
    { role: 'bot', text: '请回答：\n周末清晨你会...', options: ['A. 睡到自然醒', 'B. 已经安排好行程'] },
    { role: 'bot', text: '收到！下一个问题：\n在聚会中你通常是...', options: ['A. 默默观察者', 'B. 话题引导者'] },
    { role: 'bot', text: '最后一个问题：\n面对突发困难，你更倾向于...', options: ['A. 逻辑分析对策', 'B. 考虑大家的情感感受'] },
    { 
      role: 'bot', 
      text: '根据分析，你的MBTI是 INTP！\n冷静的猫头鹰\n\n快将它保存到你的魔法档案吧！', 
      result: { 
        type: 'mbti', 
        data: { mbtiType: 'INTP', mbtiName: '冷静的猫头鹰' } 
      } 
    }
  ],
  '查我的星座': [
    { role: 'bot', text: '好的！星座蕴含了星空中属于你的密码。' },
    { role: 'bot', text: '你的生日是几月几日呢？（例如：02-14）' },
    { 
      role: 'bot', 
      text: '收到你的生日信息！\n分析显示，你是 水瓶座！\n属性：风象星座，独立而自由。\n\n让我帮你把它记在档案里吧！', 
      result: { 
        type: 'zodiac', 
        data: { zodiac: '水瓶座', zodiacElement: '风象' } 
      } 
    }
  ],
  '算我的八字': [
    { role: 'bot', text: '算八字需要准确的出生日期和时间。' },
    { role: 'bot', text: '请告诉我你的出生年份和具体时间（可以随便输入测试一下哦）' },
    { 
      role: 'bot', 
      text: '计算完成！\n你的命理格局为：木火相生\n日元五行为：木\n\n将其加入你的魔法档案吧！', 
      result: { 
        type: 'birthChart', 
        data: { birthChart: '木火相生', birthElement: '木' } 
      } 
    }
  ]
};
