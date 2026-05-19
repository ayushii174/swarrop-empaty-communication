import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, ArcElement,
  LineElement, PointElement, Filler, Tooltip, Legend,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { Smile, Frown, Meh, Zap, TrendingUp, Activity, MessageSquare, BarChart2, RefreshCw } from 'lucide-react';
import { useChatContext, EMOTION_KEYS, DAY_LABELS } from '../context/ChatContext';
import DashboardCard from '../components/DashboardCard';
import ProgressBar from '../components/ProgressBar';
import { useNavigate } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, LineElement, PointElement, Filler, Tooltip, Legend);

const EMOTION_META = {
  happy:   { label: 'Happiness',  color: 'from-green-400 to-emerald-400',   textColor: 'text-green-400',  bg: '#4ade80', bar: 'rgba(74,222,128,0.8)' },
  excited: { label: 'Excitement', color: 'from-violet-400 to-purple-400',   textColor: 'text-violet-400', bg: '#a78bfa', bar: 'rgba(167,139,250,0.8)' },
  curious: { label: 'Curiosity',  color: 'from-cyan-400 to-sky-400',        textColor: 'text-cyan-400',   bg: '#22d3ee', bar: 'rgba(34,211,238,0.8)' },
  anxious: { label: 'Anxiety',    color: 'from-yellow-400 to-orange-400',   textColor: 'text-yellow-400', bg: '#fbbf24', bar: 'rgba(251,191,36,0.8)' },
  angry:   { label: 'Anger',      color: 'from-red-400 to-rose-400',        textColor: 'text-red-400',    bg: '#f87171', bar: 'rgba(248,113,113,0.8)' },
  sad:     { label: 'Sadness',    color: 'from-blue-400 to-indigo-400',     textColor: 'text-blue-400',   bg: '#60a5fa', bar: 'rgba(96,165,250,0.8)' },
  neutral: { label: 'Neutral',    color: 'from-slate-400 to-gray-400',      textColor: 'text-slate-400',  bg: '#94a3b8', bar: 'rgba(148,163,184,0.6)' },
};

const chartBase = {
  responsive: true,
  plugins: {
    legend: { position: 'bottom', labels: { color: '#9ca3af', padding: 14, usePointStyle: true, pointStyleWidth: 8, font: { size: 11, family: 'Inter' } } },
    tooltip: { cornerRadius: 8, backgroundColor: '#1f2937', titleColor: '#f9fafb', bodyColor: '#d1d5db' },
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#6b7280', font: { family: 'Inter', size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280', font: { family: 'Inter', size: 11 } } },
  },
};

const doughnutBase = {
  responsive: true,
  plugins: {
    legend: { position: 'bottom', labels: { color: '#9ca3af', padding: 14, usePointStyle: true, pointStyleWidth: 8, font: { size: 11, family: 'Inter' } } },
    tooltip: { cornerRadius: 8, backgroundColor: '#1f2937', titleColor: '#f9fafb', bodyColor: '#d1d5db' },
  },
};

const DOMINANT_MESSAGES = {
  happy: '🌟 You have been mostly positive this week — keep it up!',
  sad: '💙 You seem to have been feeling down lately. Visit the Safe Space for support.',
  angry: '🌬️ High frustration detected. Try breathing exercises or take a break.',
  anxious: '🧘 Anxiety is elevated. Try grounding techniques — 5-4-3-2-1 method.',
  excited: '🚀 Your energy levels are fantastic! Great for productivity.',
  curious: '🔍 Your curious mind has been very active — great for growth!',
  neutral: '😐 A balanced week. Keep exploring your feelings.',
};

export default function EmotionDashboard() {
  const navigate = useNavigate();
  const { weeklyData, emotionTotals, dominantEmotion, sentimentScore, totalMessages } = useChatContext();

  // Bar chart: weekly per-emotion stacked
  const barData = {
    labels: DAY_LABELS,
    datasets: [
      {
        label: 'Positive (Happy+Excited+Curious)',
        data: weeklyData.map(d => (d.happy || 0) + (d.excited || 0) + (d.curious || 0)),
        backgroundColor: 'rgba(98,112,240,0.75)',
        borderRadius: 6,
      },
      {
        label: 'Negative (Sad+Angry+Anxious)',
        data: weeklyData.map(d => (d.sad || 0) + (d.angry || 0) + (d.anxious || 0)),
        backgroundColor: 'rgba(248,113,113,0.55)',
        borderRadius: 6,
      },
    ],
  };

  // Doughnut
  const positiveKeys = ['happy', 'excited', 'curious'];
  const negativeKeys = ['angry', 'sad', 'anxious'];
  const doughnutData = {
    labels: EMOTION_KEYS.filter(k => k !== 'neutral').map(k => EMOTION_META[k].label),
    datasets: [{
      data: EMOTION_KEYS.filter(k => k !== 'neutral').map(k => emotionTotals[k] || 0),
      backgroundColor: EMOTION_KEYS.filter(k => k !== 'neutral').map(k => EMOTION_META[k].bg),
      borderWidth: 0,
      hoverOffset: 8,
    }],
  };

  // Sentiment trend line (simulated weekly + current)
  const lineData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'This Week'],
    datasets: [{
      label: 'Sentiment Score',
      data: [52, 61, 68, sentimentScore],
      borderColor: '#6270f0',
      backgroundColor: 'rgba(98,112,240,0.12)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#6270f0',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 5,
    }],
  };

  const positiveCount = positiveKeys.reduce((s, k) => s + (emotionTotals[k] || 0), 0);
  const negativeCount = negativeKeys.reduce((s, k) => s + (emotionTotals[k] || 0), 0);
  const positiveRate = totalMessages > 0 ? Math.round((positiveCount / totalMessages) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950 transition-colors duration-300 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8 animate-slide-up flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-primary-400 mb-2 uppercase tracking-widest">
              <BarChart2 size={14} /> Live Analytics · Weekly
            </div>
            <h1 className="section-title text-3xl">Emotion Dashboard</h1>
            <p className="section-subtitle">
              {totalMessages > 0
                ? `Based on your ${totalMessages} analyzed message${totalMessages > 1 ? 's' : ''} · updates live as you chat`
                : 'Start chatting to see your emotion data populate in real-time!'}
            </p>
          </div>
          {totalMessages === 0 && (
            <button
              id="dashboard-go-chat"
              onClick={() => navigate('/chat')}
              className="btn-primary self-start sm:self-auto text-sm gap-2"
            >
              <MessageSquare size={15} /> Go to Chat
            </button>
          )}
        </div>

        {/* Dominant emotion banner */}
        {totalMessages > 0 && (
          <div className={`mb-6 glass-card px-5 py-3 flex items-center gap-3 border-l-4 animate-fade-in
            ${dominantEmotion === 'sad' || dominantEmotion === 'angry' ? 'border-red-500' : 'border-primary-500'}`}>
            <span className="text-2xl">{dominantEmotion === 'happy' ? '😊' : dominantEmotion === 'sad' ? '😢' : dominantEmotion === 'angry' ? '😠' : dominantEmotion === 'anxious' ? '😰' : dominantEmotion === 'excited' ? '🤩' : dominantEmotion === 'curious' ? '🧐' : '😐'}</span>
            <p className="text-sm text-gray-200">{DOMINANT_MESSAGES[dominantEmotion] || DOMINANT_MESSAGES.neutral}</p>
            {(dominantEmotion === 'sad' || dominantEmotion === 'angry') && (
              <button onClick={() => navigate('/safe')} className="ml-auto text-xs btn-secondary border-rose-500/50 text-rose-400 hover:bg-rose-900/20">
                Visit Safe Space
              </button>
            )}
          </div>
        )}

        {/* KPI row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Messages', value: totalMessages, icon: '💬', color: 'text-primary-400' },
            { label: 'Positive Rate', value: `${positiveRate}%`, icon: '✨', color: 'text-green-400' },
            { label: 'Score', value: `${sentimentScore}/100`, icon: '⭐', color: 'text-violet-400' },
            { label: 'Dominant Mood', value: EMOTION_META[dominantEmotion]?.label || 'Neutral', icon: '🎭', color: EMOTION_META[dominantEmotion]?.textColor || 'text-gray-400' },
          ].map(({ label, value, icon, color }) => (
            <div key={label} className="glass-card p-4 text-center animate-fade-in">
              <div className="text-2xl mb-1">{icon}</div>
              <div className={`text-xl font-extrabold ${color}`}>{value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 glass-card p-5 animate-fade-in">
            <h3 className="font-semibold text-gray-200 text-sm mb-4">Weekly Sentiment Breakdown (from your chats)</h3>
            <Bar data={barData} options={chartBase} />
          </div>
          <div className="glass-card p-5 animate-fade-in">
            <h3 className="font-semibold text-gray-200 text-sm mb-4">Emotion Distribution</h3>
            {totalMessages > 0
              ? <Doughnut data={doughnutData} options={doughnutBase} />
              : <div className="flex flex-col items-center justify-center h-48 text-gray-500 text-sm gap-2">
                  <MessageSquare size={32} className="opacity-30" />
                  <span>No data yet — chat first!</span>
                </div>
            }
          </div>
        </div>

        {/* Trend line + progress bars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-5 animate-fade-in">
            <h3 className="font-semibold text-gray-200 text-sm mb-4">Sentiment Trend (Monthly)</h3>
            <Line data={lineData} options={chartBase} />
          </div>

          <DashboardCard title="Emotion Intensity" subtitle="From your conversation analysis" icon={Activity} iconBg="bg-primary-900/40">
            <div className="flex flex-col gap-4">
              {EMOTION_KEYS.filter(k => k !== 'neutral').map(key => {
                const meta = EMOTION_META[key];
                const pct = totalMessages > 0 ? Math.round(((emotionTotals[key] || 0) / totalMessages) * 100) : 0;
                return (
                  <ProgressBar key={key} label={meta.label} value={pct} color={meta.color} textColor={meta.textColor} />
                );
              })}
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  );
}
