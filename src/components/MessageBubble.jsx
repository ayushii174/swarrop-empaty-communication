import { EmotionBadge } from './EmotionBadge';
import { Bot } from 'lucide-react';

export default function MessageBubble({ message }) {
  const { sender, text, emotion, suggestion, timestamp } = message;
  const isUser = sender === 'user';

  // Parse **bold** markers
  function renderText(t) {
    if (!t) return t;
    const parts = t.split(/\*\*(.*?)\*\*/g);
    return parts.map((p, i) => i % 2 === 1 ? <strong key={i} className="font-semibold">{p}</strong> : p);
  }

  return (
    <div className={`flex gap-3 animate-slide-up ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-soft
        ${isUser
          ? 'bg-gradient-to-br from-primary-500 to-violet-600 text-white'
          : 'bg-gray-800 border border-gray-600 text-primary-400'
        }`}>
        {isUser ? 'U' : <Bot size={16} />}
      </div>

      <div className={`flex flex-col gap-1.5 max-w-[75%] ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Bubble */}
        <div className={`relative px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm
          ${isUser
            ? 'bubble-user bg-gradient-to-br from-primary-600 to-violet-600 text-white rounded-br-md'
            : 'bubble-bot bg-gray-800 text-gray-100 border border-gray-700 rounded-bl-md'
          }`}>
          {renderText(text)}
        </div>

        {/* Meta */}
        <div className={`flex items-center gap-2 flex-wrap ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
          {timestamp && <span className="text-[10px] text-gray-500">{timestamp}</span>}
          {emotion && <EmotionBadge emotion={emotion} />}
        </div>

        {/* Suggestion */}
        {suggestion && (
          <div className="mt-1 px-3 py-2 rounded-xl bg-violet-950/50 border border-violet-700/50 text-xs text-violet-300 max-w-sm">
            <span className="font-semibold">✨ Suggestion:</span> {suggestion}
          </div>
        )}
      </div>
    </div>
  );
}
