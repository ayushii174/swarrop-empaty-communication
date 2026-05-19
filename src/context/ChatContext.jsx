import { createContext, useContext, useState, useCallback } from 'react';

const ChatContext = createContext(null);

// Emotion detection
const EMOTION_RULES = [
  { keywords: ['hate', 'angry', 'furious', 'terrible', 'awful', 'stupid', 'idiot', 'frustrated', 'rage', 'mad'], emotion: 'angry' },
  { keywords: ['sad', 'depressed', 'unhappy', 'upset', 'crying', 'broken', 'lost', 'hopeless', 'alone', 'hurt', 'pain', 'miserable', 'worthless', 'die', 'kill', 'suicide', 'end it'], emotion: 'sad' },
  { keywords: ['great', 'love', 'happy', 'wonderful', 'amazing', 'excellent', 'fantastic', 'joy', 'blessed', 'grateful', 'cheerful'], emotion: 'happy' },
  { keywords: ['worried', 'anxious', 'nervous', 'scared', 'afraid', 'panic', 'stress', 'overwhelmed', 'tense'], emotion: 'anxious' },
  { keywords: ['excited', 'thrilled', 'pumped', 'wow', 'incredible', 'stoked', 'awesome', 'yay'], emotion: 'excited' },
  { keywords: ['curious', 'wonder', 'how', 'why', 'what', 'interesting', 'tell me', 'explain', 'learn', 'know'], emotion: 'curious' },
];

export function detectEmotion(text) {
  const lower = text.toLowerCase();
  for (const rule of EMOTION_RULES) {
    if (rule.keywords.some(k => lower.includes(k))) return rule.emotion;
  }
  return 'neutral';
}

// Weekly bucket: get current week label
function getWeekLabel() {
  const now = new Date();
  const week = Math.ceil(now.getDate() / 7);
  const month = now.toLocaleString('default', { month: 'short' });
  return `${month} W${week}`;
}

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const EMOTION_KEYS = ['happy', 'sad', 'angry', 'anxious', 'excited', 'curious', 'neutral'];

function initWeeklyData() {
  return DAY_LABELS.map(day => ({ day, happy: 0, sad: 0, angry: 0, anxious: 0, excited: 0, curious: 0, neutral: 0, total: 0 }));
}

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState([]);
  const [emotionHistory, setEmotionHistory] = useState([]); // [{emotion, ts}]
  const [weeklyData, setWeeklyData] = useState(initWeeklyData);

  const addMessage = useCallback((msg) => {
    setMessages(prev => [...prev, msg]);
    if (msg.sender === 'user' && msg.emotion) {
      const ts = new Date();
      const dayIndex = (ts.getDay() + 6) % 7; // Mon=0
      setEmotionHistory(prev => [...prev, { emotion: msg.emotion, ts }]);
      setWeeklyData(prev => prev.map((d, i) => {
        if (i !== dayIndex) return d;
        return { ...d, [msg.emotion]: (d[msg.emotion] || 0) + 1, total: d.total + 1 };
      }));
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  // Derive emotion totals
  const emotionTotals = EMOTION_KEYS.reduce((acc, key) => {
    acc[key] = emotionHistory.filter(e => e.emotion === key).length;
    return acc;
  }, {});

  const totalMessages = emotionHistory.length || 1;
  const dominantEmotion = EMOTION_KEYS.reduce((a, b) => (emotionTotals[a] > emotionTotals[b] ? a : b), 'neutral');

  // Sentiment score: happiness + excited + curious – angry – sad – anxious
  const sentimentScore = Math.min(100, Math.max(0, Math.round(
    ((emotionTotals.happy + emotionTotals.excited + emotionTotals.curious) -
     (emotionTotals.angry + emotionTotals.sad + emotionTotals.anxious)) /
    totalMessages * 50 + 60
  )));

  return (
    <ChatContext.Provider value={{
      messages, addMessage, clearMessages,
      emotionHistory, weeklyData,
      emotionTotals, dominantEmotion, sentimentScore,
      totalMessages: emotionHistory.length,
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export const useChatContext = () => useContext(ChatContext);
export { EMOTION_KEYS, DAY_LABELS };
