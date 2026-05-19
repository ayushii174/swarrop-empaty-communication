import { useState } from 'react';
import { Star, Moon, Sun, Zap, Heart, MessageSquare, ChevronDown, Sparkles } from 'lucide-react';

const ZODIACS = [
  { sign: 'Aries',       emoji: '♈', dates: 'Mar 21 – Apr 19', element: 'Fire',  ruling: 'Mars',    color: 'text-red-400',    bg: 'bg-red-900/25 border-red-700/40' },
  { sign: 'Taurus',      emoji: '♉', dates: 'Apr 20 – May 20', element: 'Earth', ruling: 'Venus',   color: 'text-green-400',  bg: 'bg-green-900/25 border-green-700/40' },
  { sign: 'Gemini',      emoji: '♊', dates: 'May 21 – Jun 20', element: 'Air',   ruling: 'Mercury', color: 'text-yellow-400', bg: 'bg-yellow-900/25 border-yellow-700/40' },
  { sign: 'Cancer',      emoji: '♋', dates: 'Jun 21 – Jul 22', element: 'Water', ruling: 'Moon',    color: 'text-blue-400',   bg: 'bg-blue-900/25 border-blue-700/40' },
  { sign: 'Leo',         emoji: '♌', dates: 'Jul 23 – Aug 22', element: 'Fire',  ruling: 'Sun',     color: 'text-orange-400', bg: 'bg-orange-900/25 border-orange-700/40' },
  { sign: 'Virgo',       emoji: '♍', dates: 'Aug 23 – Sep 22', element: 'Earth', ruling: 'Mercury', color: 'text-lime-400',   bg: 'bg-lime-900/25 border-lime-700/40' },
  { sign: 'Libra',       emoji: '♎', dates: 'Sep 23 – Oct 22', element: 'Air',   ruling: 'Venus',   color: 'text-pink-400',   bg: 'bg-pink-900/25 border-pink-700/40' },
  { sign: 'Scorpio',     emoji: '♏', dates: 'Oct 23 – Nov 21', element: 'Water', ruling: 'Pluto',   color: 'text-violet-400', bg: 'bg-violet-900/25 border-violet-700/40' },
  { sign: 'Sagittarius', emoji: '♐', dates: 'Nov 22 – Dec 21', element: 'Fire',  ruling: 'Jupiter', color: 'text-amber-400',  bg: 'bg-amber-900/25 border-amber-700/40' },
  { sign: 'Capricorn',   emoji: '♑', dates: 'Dec 22 – Jan 19', element: 'Earth', ruling: 'Saturn',  color: 'text-teal-400',   bg: 'bg-teal-900/25 border-teal-700/40' },
  { sign: 'Aquarius',    emoji: '♒', dates: 'Jan 20 – Feb 18', element: 'Air',   ruling: 'Uranus',  color: 'text-cyan-400',   bg: 'bg-cyan-900/25 border-cyan-700/40' },
  { sign: 'Pisces',      emoji: '♓', dates: 'Feb 19 – Mar 20', element: 'Water', ruling: 'Neptune', color: 'text-indigo-400', bg: 'bg-indigo-900/25 border-indigo-700/40' },
];

const INSIGHTS = {
  Aries:       { style: 'Direct & passionate', strength: 'Energetic leadership',   weakness: 'Can be impulsive in tone', tip: 'Pause 3 seconds before firing off a response. Your first draft is rarely your best.' },
  Taurus:      { style: 'Steady & reliable',   strength: 'Patient listener',        weakness: 'Can be overly blunt',     tip: 'Soften strong opinions with "In my experience..." to invite dialogue.' },
  Gemini:      { style: 'Quick & witty',        strength: 'Adaptable communicator', weakness: 'Can seem inconsistent',   tip: 'Stick to one core message per conversation — depth over breadth.' },
  Cancer:      { style: 'Empathetic & warm',    strength: 'Deep emotional connect', weakness: 'Can be over-sensitive',   tip: 'Use "I feel" statements and acknowledge others do too.' },
  Leo:         { style: 'Bold & expressive',    strength: 'Natural motivator',      weakness: 'Can dominate dialogue',   tip: 'Ask more than you tell. Questions show you value their perspective.' },
  Virgo:       { style: 'Precise & analytical', strength: 'Clear structured ideas', weakness: 'Can seem critical',       tip: 'Lead with appreciation before offering corrections.' },
  Libra:       { style: 'Diplomatic & fair',    strength: 'Excellent mediator',     weakness: 'Avoids conflict too long',tip: 'Address issues early — small talks prevent big storms.' },
  Scorpio:     { style: 'Intense & perceptive', strength: 'Reads between lines',    weakness: 'Can hold grudges',        tip: 'Express vulnerability — it builds far more trust than walls.' },
  Sagittarius: { style: 'Optimistic & candid',  strength: 'Inspiring storyteller',  weakness: 'Can overpromise',         tip: 'Filter enthusiasm through realistic framing to maintain credibility.' },
  Capricorn:   { style: 'Reserved & purposeful',strength: 'Highly professional',    weakness: 'Can seem cold',           tip: 'Add one personal touch to professional messages — it humanizes you.' },
  Aquarius:    { style: 'Visionary & unique',   strength: 'Forward-thinking ideas', weakness: 'Can seem detached',       tip: 'Ground big ideas in shared emotions to connect with your audience.' },
  Pisces:      { style: 'Gentle & intuitive',   strength: 'Deeply empathetic',      weakness: 'Can be indirect',         tip: 'Practice saying what you mean clearly — kindness and clarity coexist.' },
};

const DAILY = [
  "Mercury is in retrograde — double-check messages before sending to avoid misunderstandings. 🌀",
  "Venus energizes your communication today. Express appreciation to strengthen bonds. 💛",
  "The Moon in Gemini sparks witty and playful exchanges. Enjoy light-hearted conversations. 🌙",
  "Mars urges directness today — say what you mean with compassion. 🔥",
  "Jupiter's influence expands your social circle. Reach out to a long-lost connection. ✨",
  "Saturn reminds you: quality over quantity in conversations. One meaningful talk beats ten shallow ones. ⭐",
];

const COMPAT = {
  Fire:  { best: ['Air', 'Fire'],  avoid: ['Water', 'Earth'] },
  Earth: { best: ['Water', 'Earth'], avoid: ['Fire', 'Air'] },
  Air:   { best: ['Fire', 'Air'],  avoid: ['Water', 'Earth'] },
  Water: { best: ['Earth', 'Water'], avoid: ['Fire', 'Air'] },
};

const ELEMENT_COLORS = { Fire: 'text-red-400', Earth: 'text-green-400', Air: 'text-yellow-400', Water: 'text-blue-400' };

export default function AstrologerPage() {
  const [selected, setSelected] = useState(null);
  const [dailyIdx] = useState(() => new Date().getDate() % DAILY.length);
  const zodiac = ZODIACS.find(z => z.sign === selected);
  const insight = selected ? INSIGHTS[selected] : null;

  return (
    <div className="min-h-screen bg-[#0d0d0f] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Starfield bg */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 60 }).map((_, i) => (
          <div key={i} className="absolute rounded-full bg-white/10" style={{
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `pulse ${2 + Math.random() * 3}s infinite`,
            animationDelay: `${Math.random() * 3}s`,
          }} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="mb-8 text-center animate-slide-up">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-yellow-400 mb-3 uppercase tracking-widest">
            <Star size={14} /> Cosmic Intelligence by Sawroop
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-2">
            Your{' '}<span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-amber-500">Astrologer</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">Discover how the stars shape your communication style. Select your zodiac for cosmic communication insights.</p>
        </div>

        {/* Daily cosmic message */}
        <div className="mb-8 max-w-3xl mx-auto">
          <div className="bg-[#111114] border border-yellow-700/40 rounded-2xl px-6 py-4 flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-yellow-900/30 flex-shrink-0">
              <Moon size={20} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-xs text-yellow-400 font-semibold mb-1 uppercase tracking-wider">Today's Cosmic Message</p>
              <p className="text-sm text-gray-200">{DAILY[dailyIdx]}</p>
            </div>
          </div>
        </div>

        {/* Zodiac grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 mb-8">
          {ZODIACS.map(({ sign, emoji, dates, color, bg }) => (
            <button
              key={sign}
              id={`zodiac-${sign.toLowerCase()}`}
              onClick={() => setSelected(s => s === sign ? null : sign)}
              className={`rounded-2xl border p-4 flex flex-col items-center gap-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-glow active:scale-95
                ${selected === sign ? `${bg} ring-2 ring-yellow-500/50 scale-105` : 'bg-[#111114] border-gray-700/50 hover:border-gray-500/60'}`}
            >
              <span className="text-2xl">{emoji}</span>
              <span className={`text-xs font-bold ${selected === sign ? color : 'text-gray-300'}`}>{sign}</span>
              <span className="text-[10px] text-gray-500 text-center">{dates}</span>
            </button>
          ))}
        </div>

        {/* Selected zodiac panel */}
        {zodiac && insight && (
          <div className="max-w-4xl mx-auto animate-slide-up mb-8">
            <div className={`rounded-3xl border p-8 ${zodiac.bg}`}>
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Left info */}
                <div className="flex flex-col gap-4 sm:w-64 flex-shrink-0">
                  <div className="text-center">
                    <span className="text-7xl">{zodiac.emoji}</span>
                    <h2 className={`text-3xl font-extrabold mt-2 ${zodiac.color}`}>{zodiac.sign}</h2>
                    <p className="text-sm text-gray-400">{zodiac.dates}</p>
                  </div>
                  <div className="bg-black/20 rounded-2xl p-4 flex flex-col gap-2">
                    {[
                      { label: 'Element',      value: zodiac.element, icon: Zap, color: ELEMENT_COLORS[zodiac.element] },
                      { label: 'Ruling Body',  value: zodiac.ruling,  icon: Star },
                    ].map(({ label, value, icon: Icon, color }) => (
                      <div key={label} className="flex items-center gap-2">
                        <Icon size={14} className={color || 'text-gray-400'} />
                        <span className="text-xs text-gray-400">{label}:</span>
                        <span className={`text-xs font-semibold ${color || 'text-gray-200'}`}>{value}</span>
                      </div>
                    ))}
                  </div>
                  {/* Compatibility */}
                  <div className="bg-black/20 rounded-2xl p-4">
                    <p className="text-xs font-semibold text-gray-300 mb-2">Communicates best with:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {COMPAT[zodiac.element]?.best.map(el => (
                        <span key={el} className={`text-[11px] px-2 py-0.5 rounded-full bg-black/30 font-medium ${ELEMENT_COLORS[el]}`}>{el}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right insights */}
                <div className="flex-1 flex flex-col gap-4">
                  <h3 className="font-bold text-gray-100 text-lg">{zodiac.sign} Communication Profile</h3>
                  {[
                    { label: 'Communication Style', value: insight.style,    icon: MessageSquare, color: 'text-primary-400' },
                    { label: 'Strengths',            value: insight.strength, icon: Heart,         color: 'text-green-400' },
                    { label: 'Blind Spots',          value: insight.weakness, icon: ChevronDown,   color: 'text-red-400' },
                  ].map(({ label, value, icon: Icon, color }) => (
                    <div key={label} className="bg-black/20 rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <Icon size={14} className={color} />
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</span>
                      </div>
                      <p className="text-sm text-gray-200">{value}</p>
                    </div>
                  ))}
                  {/* Daily tip */}
                  <div className="bg-gradient-to-r from-yellow-950/60 to-amber-950/60 border border-yellow-700/40 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles size={14} className="text-yellow-400" />
                      <span className="text-xs font-semibold text-yellow-400 uppercase tracking-wider">Cosmic Communication Tip</span>
                    </div>
                    <p className="text-sm text-gray-200">{insight.tip}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Compatibility chart */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#111114] border border-gray-700/50 rounded-3xl p-6">
            <h3 className="font-bold text-gray-100 mb-4 flex items-center gap-2">
              <Sun size={16} className="text-yellow-400" /> Elemental Communication Compatibility
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(COMPAT).map(([element, { best, avoid }]) => (
                <div key={element} className="bg-gray-800/40 rounded-2xl p-4">
                  <p className={`font-semibold text-sm mb-2 ${ELEMENT_COLORS[element]}`}>{element} Signs</p>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-green-400 font-medium w-20">Best match:</span>
                      <div className="flex gap-1.5">
                        {best.map(el => <span key={el} className={`text-[11px] px-2 py-0.5 rounded-full bg-green-900/30 ${ELEMENT_COLORS[el]}`}>{el}</span>)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-red-400 font-medium w-20">Challenging:</span>
                      <div className="flex gap-1.5">
                        {avoid.map(el => <span key={el} className={`text-[11px] px-2 py-0.5 rounded-full bg-red-900/20 ${ELEMENT_COLORS[el]}`}>{el}</span>)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
