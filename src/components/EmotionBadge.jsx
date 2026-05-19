const EMOTION_CONFIG = {
  happy:   { emoji: '😊', label: 'Happy',   color: 'bg-green-900/50 text-green-300', dot: 'bg-green-400' },
  sad:     { emoji: '😢', label: 'Sad',     color: 'bg-blue-900/50 text-blue-300', dot: 'bg-blue-400' },
  angry:   { emoji: '😠', label: 'Angry',   color: 'bg-red-900/50 text-red-300', dot: 'bg-red-400' },
  neutral: { emoji: '😐', label: 'Neutral', color: 'bg-gray-700/50 text-gray-300', dot: 'bg-gray-400' },
  anxious: { emoji: '😰', label: 'Anxious', color: 'bg-yellow-900/50 text-yellow-300', dot: 'bg-yellow-400' },
  excited: { emoji: '🤩', label: 'Excited', color: 'bg-purple-900/50 text-purple-300', dot: 'bg-purple-400' },
  curious: { emoji: '🧐', label: 'Curious', color: 'bg-cyan-900/50 text-cyan-300', dot: 'bg-cyan-400' },
};

export function EmotionBadge({ emotion }) {
  const cfg = EMOTION_CONFIG[emotion] ?? EMOTION_CONFIG.neutral;
  return (
    <span className={`emotion-badge ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.emoji} {cfg.label}
    </span>
  );
}

export default EMOTION_CONFIG;
