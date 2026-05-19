import { useState } from 'react';
import { Shield, Phone, MapPin, Heart, AlertTriangle, ExternalLink, ChevronDown, ChevronUp, Ambulance, Brain, Sun, Wind, Droplets } from 'lucide-react';
import { useChatContext } from '../context/ChatContext';

// ─── Data ────────────────────────────────────────────────────────────────────
const HELPLINES = [
  { name: 'iCall (TISS)', number: '9152987821', desc: 'Mental health helpline — Mon–Sat, 8am–10pm', type: 'mental' },
  { name: 'Vandrevala Foundation', number: '1860-2662-345', desc: '24/7 mental health support in India', type: 'mental' },
  { name: 'Snehi Suicide Helpline', number: '044-24640050', desc: 'Crisis support for suicidal thoughts', type: 'crisis' },
  { name: 'National Emergency', number: '112', desc: 'Police, Fire & Medical emergencies combined', type: 'emergency' },
  { name: 'Ambulance (EMRI)', number: '108', desc: 'Medical emergency & ambulance service', type: 'emergency' },
  { name: 'iMind (NIMHANS)', number: '080-46110007', desc: 'National Institute of Mental Health helpline', type: 'mental' },
];

const HOSPITALS = [
  { name: 'NIMHANS (National Inst. of Mental Health)', city: 'Bengaluru', phone: '080-46110007', specialty: 'Psychiatry & Mental Health', urgent: true },
  { name: 'AIIMS New Delhi', city: 'New Delhi', phone: '011-26588500', specialty: 'General & Psychiatric Emergency', urgent: true },
  { name: 'KEM Hospital', city: 'Mumbai', phone: '022-24136051', specialty: 'Mental Health & Emergency', urgent: true },
  { name: 'PGI Chandigarh', city: 'Chandigarh', phone: '0172-2747585', specialty: 'Psychiatry & Emergency', urgent: false },
  { name: 'IHBAS', city: 'New Delhi', phone: '011-22114761', specialty: 'Mental Health Specialist', urgent: false },
  { name: 'Vidyasagar Institute', city: 'Kolkata', phone: '033-24558814', specialty: 'Psychiatric Care', urgent: false },
];

const BREATHING_STEPS = [
  { label: 'Inhale', duration: 4, icon: Wind, color: 'text-blue-400', desc: 'Breathe in slowly through your nose' },
  { label: 'Hold',   duration: 4, icon: Droplets, color: 'text-purple-400', desc: 'Hold your breath gently' },
  { label: 'Exhale', duration: 6, icon: Wind, color: 'text-green-400', desc: 'Breathe out slowly through your mouth' },
];

const GROUNDING = [
  { icon: '👁️', count: 5, sense: 'See', color: 'text-blue-400', prompt: 'Name 5 things you can currently see around you.' },
  { icon: '✋', count: 4, sense: 'Touch', color: 'text-green-400', prompt: 'Feel 4 textures — floor, table, clothing, etc.' },
  { icon: '👂', count: 3, sense: 'Hear', color: 'text-yellow-400', prompt: 'Listen for 3 distinct sounds around you.' },
  { icon: '👃', count: 2, sense: 'Smell', color: 'text-pink-400', prompt: 'Identify 2 smells — a candle, coffee, fresh air.' },
  { icon: '👅', count: 1, sense: 'Taste', color: 'text-red-400', prompt: 'Notice 1 taste — a sip of water or a breath of air.' },
];

const AFFIRMATIONS = [
  "You are stronger than you think. 💜",
  "This moment shall pass. Better days are ahead. 🌅",
  "You are not alone — help is always available. 🤝",
  "Your feelings are valid and worthy of care. 💙",
  "Reaching out for help is a sign of incredible strength. 🌟",
  "You matter — more than you will ever know. ❤️",
];

// ─── Sub-components ──────────────────────────────────────────────────────────
function HelplineCard({ name, number, desc, type }) {
  const styles = {
    emergency: { bg: 'bg-red-950/40 border-red-500/40', badge: 'bg-red-900/60 text-red-300', numColor: 'text-red-400' },
    crisis:    { bg: 'bg-orange-950/40 border-orange-500/40', badge: 'bg-orange-900/60 text-orange-300', numColor: 'text-orange-400' },
    mental:    { bg: 'bg-blue-950/40 border-blue-500/40', badge: 'bg-blue-900/60 text-blue-300', numColor: 'text-blue-400' },
  };
  const s = styles[type];
  return (
    <div className={`rounded-2xl border p-4 flex flex-col gap-2 hover:-translate-y-0.5 hover:shadow-glow transition-all duration-200 ${s.bg}`}>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gray-100 text-sm">{name}</span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${s.badge}`}>{type}</span>
      </div>
      <p className="text-xs text-gray-400">{desc}</p>
      <a
        href={`tel:${number}`}
        id={`call-${number.replace(/\D/g, '')}`}
        className={`flex items-center gap-2 font-bold text-lg mt-1 ${s.numColor} hover:opacity-80 transition-opacity`}
      >
        <Phone size={16} /> {number}
      </a>
    </div>
  );
}

function HospitalCard({ name, city, phone, specialty, urgent }) {
  return (
    <div className={`glass-card p-4 flex flex-col gap-2 hover:-translate-y-0.5 hover:shadow-glow transition-all duration-200 ${urgent ? 'border-l-4 border-l-red-500' : ''}`}>
      {urgent && <span className="text-[10px] text-red-400 font-semibold flex items-center gap-1"><AlertTriangle size={10} /> 24/7 Emergency</span>}
      <h4 className="font-semibold text-gray-100 text-sm">{name}</h4>
      <p className="text-xs text-gray-400 flex items-center gap-1"><MapPin size={11} /> {city}</p>
      <p className="text-xs text-violet-300">{specialty}</p>
      <a href={`tel:${phone}`} className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1 font-medium mt-1">
        <Phone size={12} /> {phone}
      </a>
    </div>
  );
}

function AffirmationCarousel() {
  const [idx, setIdx] = useState(0);
  return (
    <div className="glass-card p-6 flex flex-col items-center gap-4 text-center">
      <Sun size={28} className="text-yellow-400 animate-pulse-slow" />
      <p className="text-lg font-semibold text-gray-100 leading-relaxed animate-fade-in">
        {AFFIRMATIONS[idx]}
      </p>
      <div className="flex gap-1.5">
        {AFFIRMATIONS.map((_, i) => (
          <button key={i} id={`affirmation-dot-${i}`} onClick={() => setIdx(i)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${i === idx ? 'bg-primary-400 w-5' : 'bg-gray-600'}`} />
        ))}
      </div>
      <div className="flex gap-3">
        <button id="affirmation-prev" onClick={() => setIdx(i => (i - 1 + AFFIRMATIONS.length) % AFFIRMATIONS.length)}
          className="btn-secondary text-xs px-4 py-1.5">← Prev</button>
        <button id="affirmation-next" onClick={() => setIdx(i => (i + 1) % AFFIRMATIONS.length)}
          className="btn-primary text-xs px-4 py-1.5">Next →</button>
      </div>
    </div>
  );
}

function BreathingExercise() {
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(BREATHING_STEPS[0].duration);
  const [timer, setTimer] = useState(null);

  function start() {
    setActive(true);
    setStep(0);
    setCount(BREATHING_STEPS[0].duration);
    let s = 0, c = BREATHING_STEPS[0].duration;
    const t = setInterval(() => {
      c -= 1;
      if (c <= 0) {
        s = (s + 1) % BREATHING_STEPS.length;
        c = BREATHING_STEPS[s].duration;
        setStep(s);
      }
      setCount(c);
    }, 1000);
    setTimer(t);
  }

  function stop() {
    clearInterval(timer);
    setActive(false);
    setStep(0);
    setCount(BREATHING_STEPS[0].duration);
  }

  const current = BREATHING_STEPS[step];
  const Icon = current.icon;

  return (
    <div className="glass-card p-5 flex flex-col items-center gap-4">
      <h3 className="font-semibold text-gray-100 text-sm">4-4-6 Breathing Exercise</h3>
      <div className={`w-24 h-24 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-500 ${active ? 'border-primary-500 shadow-glow scale-110' : 'border-gray-600'}`}>
        <Icon size={24} className={current.color} />
        <span className="text-2xl font-bold text-gray-100 mt-1">{count}</span>
      </div>
      <p className={`text-sm font-semibold ${current.color}`}>{current.label}</p>
      <p className="text-xs text-gray-400 text-center">{current.desc}</p>
      <button id={active ? 'breathing-stop' : 'breathing-start'} onClick={active ? stop : start}
        className={active ? 'btn-secondary text-sm' : 'btn-primary text-sm'}>
        {active ? '⏹ Stop' : '▶ Start Breathing'}
      </button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SafeSpace() {
  const { dominantEmotion, totalMessages } = useChatContext();
  const [showAllHospitals, setShowAllHospitals] = useState(false);
  const isCrisis = dominantEmotion === 'sad' || dominantEmotion === 'angry' || dominantEmotion === 'anxious';

  const displayedHospitals = showAllHospitals ? HOSPITALS : HOSPITALS.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-rose-950/30 transition-colors duration-300 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-6 animate-slide-up">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 mb-2 uppercase tracking-widest">
            <Shield size={14} /> Safe Space · Sawroop
          </div>
          <h1 className="text-3xl font-extrabold text-gray-100 mb-1">You Are Not Alone 💜</h1>
          <p className="text-gray-400 text-sm">This is a safe, judgment-free space. Find support, resources, and calming tools whenever you need them.</p>
        </div>

        {/* Crisis banner */}
        {isCrisis && totalMessages > 0 && (
          <div className="mb-6 glass-card px-5 py-4 border-l-4 border-l-rose-500 animate-fade-in flex flex-col sm:flex-row sm:items-center gap-3">
            <AlertTriangle size={22} className="text-rose-400 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-rose-300">We noticed you may be going through a difficult time.</p>
              <p className="text-xs text-gray-400 mt-0.5">Your emotions are valid. Please explore the resources below or call a helpline. Help is just one call away. 💙</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-5">
            {/* Affirmation */}
            <AffirmationCarousel />

            {/* Breathing */}
            <BreathingExercise />

            {/* 5-4-3-2-1 grounding */}
            <div className="glass-card p-5">
              <h3 className="font-semibold text-gray-100 text-sm mb-4 flex items-center gap-2">
                <Brain size={16} className="text-violet-400" /> 5-4-3-2-1 Grounding Technique
              </h3>
              <div className="flex flex-col gap-3">
                {GROUNDING.map(({ icon, count, sense, color, prompt }) => (
                  <div key={sense} id={`grounding-${sense.toLowerCase()}`}
                    className="flex items-start gap-3 p-3 rounded-xl bg-gray-800/50 hover:bg-gray-800 transition-all duration-200 cursor-default">
                    <span className="text-xl">{icon}</span>
                    <div>
                      <p className={`text-xs font-bold ${color}`}>{count} things you can {sense}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{prompt}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CENTER + RIGHT COLUMNS */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Emergency numbers */}
            <div>
              <h2 className="font-bold text-gray-100 mb-3 flex items-center gap-2">
                <Phone size={16} className="text-red-400" /> Emergency & Helplines
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HELPLINES.map(h => (
                  <HelplineCard key={h.number} {...h} />
                ))}
              </div>
            </div>

            {/* Hospitals */}
            <div>
              <h2 className="font-bold text-gray-100 mb-3 flex items-center gap-2">
                <MapPin size={16} className="text-blue-400" /> Nearby Mental Health Hospitals
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {displayedHospitals.map(h => (
                  <HospitalCard key={h.name} {...h} />
                ))}
              </div>
              <button
                id="toggle-hospitals"
                onClick={() => setShowAllHospitals(v => !v)}
                className="mt-3 text-xs text-primary-400 flex items-center gap-1 hover:text-primary-300 transition-colors"
              >
                {showAllHospitals ? <><ChevronUp size={13} /> Show fewer</> : <><ChevronDown size={13} /> Show all hospitals</>}
              </button>
            </div>

            {/* Ambulance block */}
            <div className="glass-card p-5 border-l-4 border-l-red-500">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-red-900/30">
                  <Ambulance size={20} className="text-red-400" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-100 text-sm">Medical Emergency</h3>
                  <p className="text-xs text-gray-400">Call immediately if you or someone is in immediate danger</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Ambulance (EMRI)', number: '108', color: 'bg-red-900/40 border-red-500/50 text-red-300' },
                  { label: 'National Emergency', number: '112', color: 'bg-orange-900/40 border-orange-500/50 text-orange-300' },
                ].map(({ label, number, color }) => (
                  <a
                    key={number}
                    href={`tel:${number}`}
                    id={`emergency-call-${number}`}
                    className={`flex flex-col items-center gap-1.5 p-4 rounded-2xl border font-bold text-2xl transition-all duration-200 hover:scale-105 active:scale-95 ${color}`}
                  >
                    <Phone size={20} />
                    {number}
                    <span className="text-xs font-normal opacity-80">{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Emotion-specific suggestions */}
            <div className="glass-card p-5">
              <h3 className="font-semibold text-gray-100 text-sm mb-4 flex items-center gap-2">
                <Heart size={16} className="text-pink-400" /> Suggestions Based on Your Feeling
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    emotion: 'sad', emoji: '😢', label: 'If you feel Sad',
                    tips: ['Call a trusted friend or family member', 'Take a slow 10-minute walk outside', 'Watch something comforting', 'Write your feelings in a journal'],
                    color: 'border-blue-500/30 bg-blue-950/30',
                  },
                  {
                    emotion: 'angry', emoji: '😠', label: 'If you feel Angry',
                    tips: ['Step away from the screen for 10 minutes', 'Do 10 jumping jacks or a brisk walk', 'Write what made you angry — then tear it up', 'Call a calm person you trust'],
                    color: 'border-red-500/30 bg-red-950/30',
                  },
                  {
                    emotion: 'anxious', emoji: '😰', label: 'If you feel Anxious',
                    tips: ['Try the 4-4-6 breathing exercise above', 'Do the 5-4-3-2-1 grounding technique', 'Sip warm water slowly', 'Tell yourself: "I am safe right now"'],
                    color: 'border-yellow-500/30 bg-yellow-950/30',
                  },
                  {
                    emotion: 'happy', emoji: '😊', label: 'Spread the Joy',
                    tips: ['Send a kind message to someone today', 'Express gratitude out loud', 'Share your win with someone you love', 'Help someone in need — joy multiplies!'],
                    color: 'border-green-500/30 bg-green-950/30',
                  },
                ].map(({ emotion, emoji, label, tips, color }) => (
                  <div key={emotion} id={`suggestion-${emotion}`} className={`rounded-2xl border p-4 hover:shadow-glow transition-all duration-200 ${color}`}>
                    <p className="font-semibold text-gray-100 text-sm mb-2">{emoji} {label}</p>
                    <ul className="flex flex-col gap-1.5">
                      {tips.map((t, i) => (
                        <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                          <span className="text-primary-400 mt-0.5">•</span> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Online resources */}
            <div className="glass-card p-5">
              <h3 className="font-semibold text-gray-100 text-sm mb-3 flex items-center gap-2">
                <ExternalLink size={15} className="text-cyan-400" /> Online Mental Health Resources
              </h3>
              <div className="flex flex-col gap-2">
                {[
                  { label: 'iCall TISS — Online Counselling', url: 'https://icallhelpline.org' },
                  { label: 'The Live Love Laugh Foundation', url: 'https://www.thelivelovelaughfoundation.org' },
                  { label: 'Vandrevala Foundation Resources', url: 'https://www.vandrevalafoundation.com' },
                  { label: 'MindPeers — Mental Wellness App', url: 'https://www.mindpeers.co' },
                ].map(({ label, url }) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-gray-800/60 hover:bg-gray-700/60 text-xs text-gray-200 hover:text-white transition-all duration-200 group">
                    {label}
                    <ExternalLink size={11} className="text-gray-500 group-hover:text-primary-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
