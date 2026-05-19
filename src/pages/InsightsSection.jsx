import { useState } from 'react';
import { Lightbulb, Star, TrendingUp, MessageSquare, CheckCircle, AlertCircle, Info, ChevronRight, Filter } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import { useChatContext } from '../context/ChatContext';

// ─── Tips per emotion ────────────────────────────────────────────────────────
const ALL_TIPS = [
  { id: 1,  emotion: 'all',     category: 'Tone',          tip: 'Replace accusatory "you" statements with "I feel" expressions to reduce defensiveness.', type: 'success' },
  { id: 2,  emotion: 'all',     category: 'Clarity',       tip: 'Break complex thoughts into shorter sentences. One idea per message.', type: 'info' },
  { id: 3,  emotion: 'angry',   category: 'Anger',         tip: 'Pause before sending. Wait 5 minutes and re-read your message with fresh eyes.', type: 'warning' },
  { id: 4,  emotion: 'angry',   category: 'Conflict',      tip: 'Name the issue, not the person. Focus on the behavior, not the character.', type: 'warning' },
  { id: 5,  emotion: 'sad',     category: 'Sadness',       tip: 'Reach out to someone you trust. Sharing feelings lightens the load.', type: 'info' },
  { id: 6,  emotion: 'sad',     category: 'Self-care',     tip: 'Write your feelings in a journal. Even 5 minutes of expression can help.', type: 'success' },
  { id: 7,  emotion: 'anxious', category: 'Anxiety',       tip: 'Ground yourself: name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.', type: 'info' },
  { id: 8,  emotion: 'anxious', category: 'Stress',        tip: 'Break overwhelming tasks into micro-steps. Celebrate each small win.', type: 'success' },
  { id: 9,  emotion: 'happy',   category: 'Positivity',    tip: 'Share your happiness! Gratitude messages strengthen relationships.', type: 'success' },
  { id: 10, emotion: 'happy',   category: 'Connection',    tip: 'When you feel great, reach out to someone who might need a lift too.', type: 'success' },
  { id: 11, emotion: 'excited', category: 'Energy',        tip: 'Channel excitement into action plans. Write down your top 3 next steps.', type: 'success' },
  { id: 12, emotion: 'curious', category: 'Learning',      tip: 'Ask open-ended questions: "What do you think about...?" invites richer dialogue.', type: 'info' },
  { id: 13, emotion: 'all',     category: 'Empathy',       tip: 'Acknowledge others first: "I hear you" before sharing your own view.', type: 'success' },
  { id: 14, emotion: 'all',     category: 'Active Listening', tip: 'Reflect back what you heard: "So you feel... because...?" confirms understanding.', type: 'info' },
];

const tipStyles = {
  success: { border: 'border-green-500/30', bg: 'bg-green-950/30', icon: CheckCircle, iconColor: 'text-green-400', badge: 'bg-green-900/50 text-green-300' },
  warning: { border: 'border-yellow-500/30', bg: 'bg-yellow-950/30', icon: AlertCircle, iconColor: 'text-yellow-400', badge: 'bg-yellow-900/50 text-yellow-300' },
  info:    { border: 'border-blue-500/30',   bg: 'bg-blue-950/30',   icon: Info,        iconColor: 'text-blue-400',   badge: 'bg-blue-900/50 text-blue-300' },
};

const EMOTION_FILTERS = [
  { key: 'all',     emoji: '🌐', label: 'All' },
  { key: 'happy',   emoji: '😊', label: 'Happy' },
  { key: 'sad',     emoji: '😢', label: 'Sad' },
  { key: 'angry',   emoji: '😠', label: 'Angry' },
  { key: 'anxious', emoji: '😰', label: 'Anxious' },
  { key: 'excited', emoji: '🤩', label: 'Excited' },
  { key: 'curious', emoji: '🧐', label: 'Curious' },
];

const FILTER_COLORS = {
  all:     'bg-gray-700/60 text-gray-300 border-gray-600 hover:bg-gray-600/60',
  happy:   'bg-green-900/60 text-green-300 border-green-700 hover:bg-green-800/60',
  sad:     'bg-blue-900/60 text-blue-300 border-blue-700 hover:bg-blue-800/60',
  angry:   'bg-red-900/60 text-red-300 border-red-700 hover:bg-red-800/60',
  anxious: 'bg-yellow-900/60 text-yellow-300 border-yellow-700 hover:bg-yellow-800/60',
  excited: 'bg-purple-900/60 text-purple-300 border-purple-700 hover:bg-purple-800/60',
  curious: 'bg-cyan-900/60 text-cyan-300 border-cyan-700 hover:bg-cyan-800/60',
};

const improvements = [
  { label: 'Use more empathetic language', done: true },
  { label: 'Reduce word density in messages', done: true },
  { label: 'Avoid passive-aggressive phrasing', done: false },
  { label: 'Improve response time consistency', done: false },
  { label: 'Increase use of affirmations', done: false },
];

function ScoreRing({ score }) {
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="none" className="text-gray-700" />
          <circle cx="50" cy="50" r="40" stroke="url(#scoreGrad)" strokeWidth="8" fill="none"
            strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1.2s ease-out' }} />
          <defs>
            <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6270f0" />
              <stop offset="100%" stopColor="#9345f8" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold gradient-text">{score}</span>
          <span className="text-xs text-gray-500 font-medium">/100</span>
        </div>
      </div>
      <span className="text-sm font-semibold text-gray-300">Conversation Score</span>
      <span className={`text-xs font-medium px-3 py-1 rounded-full ${score >= 70 ? 'bg-green-900/50 text-green-300' : 'bg-yellow-900/50 text-yellow-300'}`}>
        {score >= 80 ? '🌟 Excellent' : score >= 65 ? '👍 Good' : '⚠️ Needs Work'}
      </span>
    </div>
  );
}

function ReframingExample({ from, to }) {
  return (
    <div className="flex flex-col gap-1.5 p-3 rounded-xl bg-gray-800/60 border border-gray-700/50">
      <p className="text-xs text-red-400 line-through opacity-80">{from}</p>
      <p className="text-xs text-green-400 font-medium">{to}</p>
    </div>
  );
}

export default function InsightsSection() {
  const { sentimentScore, dominantEmotion } = useChatContext();
  const [activeFilter, setActiveFilter] = useState('all');
  const [appliedTips, setAppliedTips] = useState(new Set());
  const score = sentimentScore;

  const toggleTip = (id) => {
    const newSet = new Set(appliedTips);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setAppliedTips(newSet);
  };

  const filteredTips = ALL_TIPS.filter(t => activeFilter === 'all' || t.emotion === 'all' || t.emotion === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950 transition-colors duration-300 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-6 animate-slide-up">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary-400 mb-2 uppercase tracking-widest">
            <Lightbulb size={14} /> Personalized Insights
          </div>
          <h1 className="section-title text-3xl">Insights & Tips</h1>
          <p className="section-subtitle">Actionable recommendations based on your emotion profile.</p>
        </div>

        {/* Emotion filter chips */}
        <div className="flex gap-2 flex-wrap mb-7">
          <span className="flex items-center gap-1 text-xs text-gray-400 self-center mr-1">
            <Filter size={12} /> Filter by feeling:
          </span>
          {EMOTION_FILTERS.map(({ key, emoji, label }) => (
            <button
              key={key}
              id={`insight-filter-${key}`}
              onClick={() => setActiveFilter(key)}
              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all duration-200 active:scale-95
                ${activeFilter === key
                  ? 'ring-2 ring-primary-500 ' + FILTER_COLORS[key]
                  : FILTER_COLORS[key]
                }`}
            >
              {emoji} {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Score + checklist */}
          <div className="flex flex-col gap-6">
            <div className="glass-card p-6 flex flex-col items-center gap-4 animate-fade-in">
              <ScoreRing score={score} />
              <div className="w-full border-t border-gray-700 pt-4 grid grid-cols-2 gap-3 text-center">
                {[
                  { metric: 'Tone',       val: '85', color: 'text-green-400' },
                  { metric: 'Clarity',    val: '72', color: 'text-blue-400' },
                  { metric: 'Empathy',    val: '78', color: 'text-violet-400' },
                  { metric: 'Positivity', val: score > 0 ? score : 74, color: 'text-yellow-400' },
                ].map(({ metric, val, color }) => (
                  <div key={metric}>
                    <div className={`text-lg font-bold ${color}`}>{val}</div>
                    <div className="text-xs text-gray-500">{metric}</div>
                  </div>
                ))}
              </div>
            </div>

            <DashboardCard title="Improvement Checklist" subtitle="Your personalized action items"
              icon={Star} iconBg="bg-yellow-900/30">
              <div className="flex flex-col gap-3">
                {improvements.map(({ label, done }) => (
                  <div key={label} className="flex items-start gap-2.5">
                    <div className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${done ? 'bg-green-900/50' : 'bg-gray-700'}`}>
                      {done ? <CheckCircle size={12} className="text-green-400" /> : <div className="w-2 h-2 rounded-full bg-gray-500" />}
                    </div>
                    <span className={`text-xs leading-relaxed ${done ? 'line-through text-gray-500' : 'text-gray-300'}`}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </div>

          {/* Tips grid */}
          <div className="lg:col-span-2 flex flex-col gap-4 animate-fade-in">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-semibold text-gray-100">
                Communication Tips
                {activeFilter !== 'all' && <span className="ml-2 text-xs text-primary-400">({activeFilter})</span>}
              </h2>
              <span className="text-xs text-primary-400 font-medium">{filteredTips.length} tips</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredTips.map(({ id, category, tip, type }) => {
                const isApplied = appliedTips.has(id);
                const style = tipStyles[type];
                const Icon = isApplied ? CheckCircle : style.icon;
                return (
                  <div key={id} id={`tip-card-${id}`}
                    onClick={() => toggleTip(id)}
                    className={`rounded-2xl border p-4 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-glow cursor-pointer active:scale-95
                    ${isApplied ? 'bg-green-950/20 border-green-700/40 opacity-75' : `${style.bg} ${style.border}`}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${isApplied ? 'bg-green-900/50 text-green-300' : style.badge}`}>{category}</span>
                      <Icon size={16} className={isApplied ? 'text-green-400' : style.iconColor} />
                    </div>
                    <p className={`text-sm leading-relaxed ${isApplied ? 'text-gray-400 line-through' : 'text-gray-200'}`}>{tip}</p>
                    <button className="self-start text-xs text-primary-400 font-medium flex items-center gap-1 hover:gap-2 transition-all duration-200">
                      {isApplied ? 'Applied' : 'Mark as Applied'} <ChevronRight size={12} />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Reframing suggestions */}
            <div className="glass-card p-5 animate-fade-in mt-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-primary-900/30">
                  <MessageSquare size={18} className="text-primary-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-100 text-sm">Tone Reframing Examples</h3>
                  <p className="text-xs text-gray-400">Better ways to express the same thing</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <ReframingExample from='"You never listen to me"' to='"I feel unheard when I share this with you..."' />
                <ReframingExample from='"That is a terrible idea"' to='"I have some concerns about this — can we explore alternatives?"' />
                <ReframingExample from='"You are wrong about this"' to='"I see this differently. Here is my perspective..."' />
                <ReframingExample from='"This is your fault"' to='"I think this happened because of X — how can we fix it together?"' />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
