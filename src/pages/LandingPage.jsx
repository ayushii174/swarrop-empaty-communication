import { useNavigate } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Camera, Mic, Star, Ghost, Brain } from 'lucide-react';

const MOCK_CHAT = [
  { user: true,  text: "This sprint is a disaster, we're never going to finish on time!", detected: 'High Frustration 😠', suggestion: '"I\'m concerned about our sprint timeline, can we review our priorities?"' },
  { user: false, text: "I'm concerned about our sprint timeline, can we review our priorities?", detected: null },
];

const NAV_FEATURES = ['Features', 'App Preview', 'Astrologer', 'Ghost Reader'];

const FEATURES = [
  { icon: Camera,  title: 'Camera Emotion AI',  desc: 'Real-time facial expression analysis via webcam. No data stored.',       path: '/chat',         color: 'text-cyan-400',   bg: 'bg-cyan-900/20 border-cyan-700/40' },
  { icon: Mic,     title: 'Voice Commands',      desc: 'Speak your message — Sawroop transcribes and analyzes your tone.',      path: '/chat',         color: 'text-green-400',  bg: 'bg-green-900/20 border-green-700/40' },
  { icon: Brain,   title: 'AI Chat Agent',       desc: 'Empathetic AI responses tailored to your detected emotional state.',    path: '/chat',         color: 'text-primary-400',bg: 'bg-primary-900/20 border-primary-700/40' },
  { icon: Ghost,   title: 'Ghost Reader',        desc: 'Detect sarcasm, taunts & hidden meanings in any conversation.',        path: '/ghost-reader', color: 'text-violet-400', bg: 'bg-violet-900/20 border-violet-700/40' },
  { icon: Star,    title: 'Astrologer',          desc: 'Zodiac-based communication style insights & daily cosmic guidance.',   path: '/astrologer',   color: 'text-yellow-400', bg: 'bg-yellow-900/25 border-yellow-700/40' },
  { icon: Shield,  title: 'Safe Space',          desc: 'Crisis support, helplines, grounding tools & nearby hospitals.',       path: '/safe',         color: 'text-rose-400',   bg: 'bg-rose-900/20 border-rose-700/40' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0d0d0f] overflow-x-hidden">
      {/* Background mesh gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-cyan-600/8 rounded-full blur-[90px]" />
      </div>

      {/* ─── HERO ─────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-20 px-6 sm:px-12 lg:px-20 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">

          {/* LEFT */}
          <div className="flex flex-col gap-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 w-fit px-3 py-1.5 rounded-full border border-green-500/40 bg-green-900/20 text-green-400 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Real-time NLP Enabled
            </div>

            <h1 className="text-5xl sm:text-6xl font-extrabold leading-[1.1] text-white">
              Communicate<br />
              with{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">Empathy</span>
              {' '}and
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">Sawroop</span>
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
              Experience a new era of digital communication. Our platform analyzes emotional tone, offers constructive rephrasing, and safeguards mental health in real-time.
            </p>

            <div className="flex flex-wrap gap-3">
              <button id="cta-start" onClick={() => navigate('/chat')}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-500 to-violet-600 hover:from-primary-400 hover:to-violet-500 active:scale-95 transition-all duration-200 shadow-glow text-sm">
                Start Chatting Now <ArrowRight size={16} />
              </button>
              <button id="cta-explore" onClick={() => document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-gray-200 border border-gray-600 hover:border-gray-400 hover:text-white active:scale-95 transition-all duration-200 text-sm">
                Explore Features
              </button>
            </div>

            {/* Stats chips */}
            <div className="flex gap-4 mt-2">
              {[['94%', 'AI Accuracy'], ['6', 'Emotion States'], ['Real-time', 'Analysis']].map(([val, lbl]) => (
                <div key={lbl} className="flex flex-col">
                  <span className="text-xl font-bold gradient-text">{val}</span>
                  <span className="text-xs text-gray-500">{lbl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Mock chat window */}
          <div className="relative animate-float">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-violet-500/10 rounded-3xl blur-3xl scale-110" />
            <div className="relative bg-[#1a1a1f] border border-gray-700/60 rounded-2xl overflow-hidden shadow-2xl">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#141417] border-b border-gray-700/50">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-auto text-xs text-gray-400 font-medium">Team Chat (NLP Monitored)</span>
              </div>
              <div className="p-5 flex flex-col gap-4">
                {/* Incoming angry message */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">A</div>
                  <div className="bg-[#242428] border border-gray-700/50 rounded-2xl rounded-tl-md px-4 py-3 text-sm text-gray-200 max-w-xs">
                    {MOCK_CHAT[0].text}
                  </div>
                </div>
                {/* Emotion detection alert */}
                <div className="flex items-start gap-2 bg-yellow-950/50 border border-yellow-700/50 rounded-xl px-4 py-3">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 mt-1 flex-shrink-0 animate-pulse" />
                  <p className="text-xs text-yellow-300">Emotion reader detected <strong>high frustration.</strong></p>
                </div>
                {/* Suggestion box */}
                <div className="bg-[#1e1e28] border border-primary-700/50 rounded-xl px-4 py-3">
                  <p className="text-xs text-gray-400 mb-1"><span className="text-primary-400 font-semibold">Suggestion:</span> {MOCK_CHAT[0].suggestion}</p>
                </div>
                {/* Rephrased message */}
                <div className="flex justify-end">
                  <div className="bg-gradient-to-r from-primary-500 to-violet-600 rounded-2xl rounded-br-md px-4 py-3 text-sm text-white max-w-xs">
                    I'm concerned about our sprint timeline, can we review our priorities?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─────────────────────────────────── */}
      <section id="features-section" className="relative py-20 px-6 sm:px-12 lg:px-20 max-w-[1400px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-white mb-3">
            Powered by <span className="gradient-text">Next-Gen AI</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">Every feature is built to make digital communication safer, kinder, and more meaningful.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc, color, bg, path }) => (
            <div key={title} onClick={() => navigate(path)}
              className={`rounded-2xl border p-5 flex flex-col gap-3 hover:-translate-y-1 hover:shadow-glow transition-all duration-300 cursor-pointer active:scale-95 ${bg}`}>
              <div className={`w-10 h-10 rounded-xl bg-[#1a1a1f] flex items-center justify-center`}>
                <Icon size={20} className={color} />
              </div>
              <h3 className="font-semibold text-gray-100">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── BOTTOM CTA ───────────────────────────────── */}
      <section className="relative pb-24 px-6 sm:px-12 max-w-3xl mx-auto text-center">
        <div className="bg-[#111114] border border-gray-700/60 rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-violet-600/5" />
          <h2 className="text-3xl font-extrabold text-white mb-4 relative">Ready to talk with care?</h2>
          <p className="text-gray-400 mb-8 relative">Sawroop is your AI-powered emotional companion — for conversations that heal.</p>
          <button id="cta-bottom" onClick={() => navigate('/chat')}
            className="btn-primary px-12 py-4 shadow-glow relative text-base">
            Launch Sawroop <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
