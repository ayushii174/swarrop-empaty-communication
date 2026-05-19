import { useState } from 'react';
import { Ghost, Search, AlertTriangle, CheckCircle, Info, Zap, MessageSquare, ChevronRight, Eye } from 'lucide-react';

// ─── Detection engine ─────────────────────────────────────────────────────────
const SARCASM_PATTERNS = [
  { pattern: /oh (sure|yeah|really|wow|great|brilliant|fantastic|amazing|wonderful)/i, type: 'sarcasm', severity: 'high', message: 'Classic sarcasm detected — "Oh sure/wow/great" used ironically.' },
  { pattern: /right\./i,                          type: 'sarcasm', severity: 'medium', message: '"Right." alone often signals disbelief or sarcastic agreement.' },
  { pattern: /obviously|clearly|duh|of course/i, type: 'condescension', severity: 'medium', message: 'May imply the speaker thinks you should already know this.' },
  { pattern: /not (my|your|their|our) problem/i, type: 'dismissal', severity: 'high', message: 'Dismissive phrase — signals refusal to engage or take responsibility.' },
  { pattern: /whatever|who cares|as if/i,        type: 'dismissal', severity: 'high', message: 'Dismissive language — used to shut down conversation & invalidate feelings.' },
  { pattern: /cool story|nice try|good luck with that/i, type: 'taunt', severity: 'high', message: 'Taunt phrase — used to mock or belittle without directly saying so.' },
  { pattern: /must be nice/i,                     type: 'envy-taunt', severity: 'medium', message: '"Must be nice" — passive-aggressive jealousy or subtle jab.' },
  { pattern: /i was just (joking|kidding|messing around|being funny)/i, type: 'deflection', severity: 'medium', message: 'Deflection after hurtful comment — "just kidding" used to avoid accountability.' },
  { pattern: /not (bad|terrible|awful) for (someone|a person|you)/i, type: 'backhanded', severity: 'high', message: 'Backhanded compliment — appears positive but contains a subtle insult.' },
  { pattern: /calm down|relax|chill|you're overreacting|you're too sensitive/i, type: 'gaslighting', severity: 'critical', message: 'Gaslighting phrase — invalidates your emotional reaction as disproportionate.' },
  { pattern: /no offense but/i,                   type: 'pre-offense', severity: 'medium', message: '"No offense but..." — upcoming statement is almost certainly offensive.' },
  { pattern: /i never said (that|this)/i,         type: 'gaslighting', severity: 'high', message: 'Message denial — can be gaslighting if you clearly remember it being said.' },
  { pattern: /bless your heart/i,                 type: 'condescension', severity: 'high', message: 'Southern sarcasm — polite phrasing used to condescend or pity.' },
  { pattern: /typical|of course you (would|did)/i, type: 'negative-assumption', severity: 'medium', message: 'Negative generalization — assumes worst-case behavior as a pattern.' },
  { pattern: /fine\.|okay\.|sure\./i,             type: 'passive-aggression', severity: 'medium', message: 'Short "Fine./Okay./Sure." as a standalone often signals passive-aggressive compliance.' },
  { pattern: /\bha\b|\bhaha\b|\blol\b.*\b(not|but)\b/i, type: 'sarcastic-laugh', severity: 'low', message: '"Haha... but" — laughter followed by criticism masks a jab.' },
];

const SEVERITY_STYLES = {
  critical: { color: 'text-red-400', bg: 'bg-red-950/50 border-red-700/50', icon: AlertTriangle, badge: 'bg-red-900/60 text-red-300' },
  high:     { color: 'text-orange-400', bg: 'bg-orange-950/50 border-orange-700/50', icon: AlertTriangle, badge: 'bg-orange-900/60 text-orange-300' },
  medium:   { color: 'text-yellow-400', bg: 'bg-yellow-950/50 border-yellow-700/50', icon: Info, badge: 'bg-yellow-900/60 text-yellow-300' },
  low:      { color: 'text-blue-400',   bg: 'bg-blue-950/50 border-blue-700/50', icon: Info, badge: 'bg-blue-900/60 text-blue-300' },
};

const TYPE_LABELS = {
  sarcasm:             '🙄 Sarcasm',
  condescension:       '👆 Condescension',
  dismissal:           '🚫 Dismissal',
  taunt:               '😏 Taunt',
  'envy-taunt':        '😒 Envy/Taunt',
  deflection:          '🃏 Deflection',
  backhanded:          '🗡️ Backhanded Compliment',
  gaslighting:         '⚠️ Gaslighting',
  'pre-offense':       '⚡ Pre-Offense',
  'passive-aggression':'🌊 Passive Aggression',
  'negative-assumption':'🔮 Negative Assumption',
  'sarcastic-laugh':   '😄 Sarcastic Humor',
};

const SAMPLE_MESSAGES = [
  "Oh sure, take your time. It's not like any of us are waiting.",
  "I was just joking, why are you so sensitive?",
  "Not bad, for someone who just started last year.",
  "Calm down, you're totally overreacting again.",
  "No offense but you always do this kind of thing.",
  "Fine. Do whatever you want. I don't care anymore.",
  "Bless your heart for trying.",
  "Cool story. Maybe next time it'll work out for you.",
  "Must be nice to have so much free time.",
  "Obviously you wouldn't understand — it's complicated.",
];

function analyzeMessage(text) {
  const findings = [];
  for (const rule of SARCASM_PATTERNS) {
    if (rule.pattern.test(text)) findings.push(rule);
  }
  return findings;
}

function getOverallTone(findings) {
  if (!findings.length) return { label: 'Appears Genuine', emoji: '✅', color: 'text-green-400', score: 95 };
  const maxSev = findings.some(f => f.severity === 'critical') ? 'critical'
    : findings.some(f => f.severity === 'high') ? 'high'
    : findings.some(f => f.severity === 'medium') ? 'medium' : 'low';
  const scoreMap = { critical: 10, high: 30, medium: 55, low: 75 };
  return {
    label: maxSev === 'critical' ? 'Highly Manipulative' : maxSev === 'high' ? 'Likely Taunting' : maxSev === 'medium' ? 'Possibly Sarcastic' : 'Mildly Indirect',
    emoji: maxSev === 'critical' ? '🚨' : maxSev === 'high' ? '⚠️' : maxSev === 'medium' ? '🟡' : '🔵',
    color: maxSev === 'critical' ? 'text-red-400' : maxSev === 'high' ? 'text-orange-400' : maxSev === 'medium' ? 'text-yellow-400' : 'text-blue-400',
    score: scoreMap[maxSev],
  };
}

function getCounterSuggestion(type) {
  const COUNTERS = {
    sarcasm:              "Respond: 'I notice some sarcasm here — can we talk directly about what's bothering you?'",
    condescension:        "You can calmly say: 'I'd appreciate being spoken to without assumptions about what I know.'",
    dismissal:            "Try: 'I hear you're not interested right now. Can we revisit this later?'",
    taunt:                "Don't engage the taunt. Respond only to the substance, not the tone.",
    'envy-taunt':         "Acknowledge their feeling: 'It sounds like you might be frustrated. What's going on?'",
    deflection:           "Hold them accountable gently: 'The joke landed differently. How you said it still affected me.'",
    backhanded:           "You can name it: 'That sounded like a compliment but felt like a criticism. Could you clarify?'",
    gaslighting:          "This is concerning. Affirm your reality: 'My feelings are valid regardless of intent.'",
    'pre-offense':        "It's okay to say: 'If something is offensive, \"no offense\" doesn't make it okay.'",
    'passive-aggression': "Name the dynamic: 'I feel like there's something unsaid here. Can we discuss it openly?'",
    'negative-assumption':"You can reset: 'I'd rather you respond to what I actually did, not a pattern you're assuming.'",
    'sarcastic-laugh':    "Acknowledge the mixed signal: 'I'm not sure if that was a joke or a concern — which is it?'",
  };
  return COUNTERS[type] || "Stay calm and respond to the underlying concern, not the tone.";
}

export default function GhostReaderPage() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState(null);
  const [analyzed, setAnalyzed] = useState('');

  function handleAnalyze() {
    if (!input.trim()) return;
    setResults(analyzeMessage(input.trim()));
    setAnalyzed(input.trim());
  }

  function loadSample(msg) {
    setInput(msg);
    setResults(null);
    setAnalyzed('');
  }

  const overall = results ? getOverallTone(results) : null;

  return (
    <div className="min-h-screen bg-[#0d0d0f] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-2 text-xs font-semibold text-violet-400 mb-2 uppercase tracking-widest">
            <Ghost size={14} /> Hidden Message Analyzer
          </div>
          <h1 className="text-3xl font-extrabold text-white mb-1">
            Ghost Reader <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">Analysis</span>
          </h1>
          <p className="text-gray-400 text-sm">Paste any message to uncover hidden sarcasm, taunts, passive aggression & manipulation patterns.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input + samples */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Textarea */}
            <div className="bg-[#111114] border border-gray-700/50 rounded-2xl p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2 mb-1">
                <Eye size={16} className="text-violet-400" />
                <span className="text-sm font-semibold text-gray-200">Paste the message to analyze</span>
              </div>
              <textarea
                id="ghost-input"
                value={input}
                onChange={e => { setInput(e.target.value); setResults(null); }}
                placeholder="Paste any message here — Sawroop AI will reveal its hidden emotional layers..."
                rows={5}
                className="w-full bg-gray-900/60 border border-gray-700/50 rounded-xl px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 resize-none"
              />
              <button id="ghost-analyze" onClick={handleAnalyze} disabled={!input.trim()}
                className="btn-primary w-full justify-center py-3 text-sm disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(to right, #7c3aed, #06b6d4)' }}>
                <Search size={16} /> Analyze Hidden Meaning
              </button>
            </div>

            {/* Results */}
            {results !== null && (
              <div className="flex flex-col gap-4 animate-slide-up">
                {/* Quoted message */}
                <div className="bg-gray-900/60 border border-gray-700/40 rounded-2xl px-5 py-4">
                  <p className="text-xs text-gray-400 mb-1">Message analyzed:</p>
                  <p className="text-sm text-gray-200 italic">"{analyzed}"</p>
                </div>

                {/* Overall verdict */}
                <div className={`rounded-2xl border p-5 flex items-center gap-4 ${overall.score > 80 ? 'bg-green-950/40 border-green-700/40' : SEVERITY_STYLES[results.some(r=>r.severity==='critical')?'critical':results.some(r=>r.severity==='high')?'high':results.some(r=>r.severity==='medium')?'medium':'low'].bg}`}>
                  <span className="text-3xl">{overall.emoji}</span>
                  <div>
                    <p className={`font-bold text-base ${overall.color}`}>{overall.label}</p>
                    <p className="text-xs text-gray-400">Ghost Reader confidence score: {overall.score}/100</p>
                  </div>
                  <div className="ml-auto flex flex-col items-end gap-1">
                    <span className="text-2xl font-extrabold gradient-text">{overall.score}</span>
                    <span className="text-[10px] text-gray-500">Authenticity</span>
                  </div>
                </div>

                {results.length === 0 ? (
                  <div className="bg-green-950/30 border border-green-700/40 rounded-2xl p-5 flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-green-300">No hidden patterns detected!</p>
                      <p className="text-xs text-gray-400 mt-0.5">This message appears straightforward and genuine. No sarcasm, taunts, or gaslighting markers found.</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{results.length} pattern{results.length > 1 ? 's' : ''} detected:</p>
                    {results.map((r, i) => {
                      const style = SEVERITY_STYLES[r.severity];
                      const Icon = style.icon;
                      return (
                        <div key={i} className={`rounded-2xl border p-4 flex flex-col gap-3 ${style.bg}`}>
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <Icon size={15} className={style.color} />
                              <span className="font-semibold text-gray-100 text-sm">{TYPE_LABELS[r.type] || r.type}</span>
                            </div>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${style.badge}`}>{r.severity.toUpperCase()}</span>
                          </div>
                          <p className="text-xs text-gray-300 leading-relaxed">{r.message}</p>
                          <div className="border-t border-gray-700/40 pt-3">
                            <p className="text-[10px] text-gray-400 uppercase font-semibold mb-1 flex items-center gap-1"><Zap size={10} /> How to respond:</p>
                            <p className="text-xs text-violet-300">{getCounterSuggestion(r.type)}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div className="flex flex-col gap-4">
            {/* How it works */}
            <div className="bg-[#111114] border border-gray-700/50 rounded-2xl p-5">
              <h3 className="font-semibold text-gray-100 text-sm mb-3 flex items-center gap-2">
                <Ghost size={15} className="text-violet-400" /> How Ghost Reader Works
              </h3>
              <div className="flex flex-col gap-3">
                {[
                  { step: '1', label: 'Pattern Matching', desc: 'Scans for 12+ hidden communication patterns including sarcasm, gaslighting & taunts.' },
                  { step: '2', label: 'Severity Rating', desc: 'Rates each pattern from Low to Critical based on emotional impact.' },
                  { step: '3', label: 'Counter Suggestions', desc: 'Provides healthy, assertive ways to respond to each detected pattern.' },
                ].map(({ step, label, desc }) => (
                  <div key={step} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-violet-900/60 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[10px] font-bold text-violet-300">{step}</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-200">{label}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample messages */}
            <div className="bg-[#111114] border border-gray-700/50 rounded-2xl p-5">
              <h3 className="font-semibold text-gray-100 text-sm mb-3 flex items-center gap-2">
                <MessageSquare size={15} className="text-cyan-400" /> Try a Sample Message
              </h3>
              <div className="flex flex-col gap-2">
                {SAMPLE_MESSAGES.slice(0, 7).map((msg, i) => (
                  <button key={i} id={`sample-${i}`} onClick={() => loadSample(msg)}
                    className="text-left text-xs text-gray-400 hover:text-gray-200 px-3 py-2 rounded-xl hover:bg-gray-800 transition-all duration-200 flex items-center gap-2 group">
                    <ChevronRight size={11} className="text-gray-600 group-hover:text-violet-400 flex-shrink-0" />
                    <span className="line-clamp-1">"{msg}"</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Detected pattern types */}
            <div className="bg-[#111114] border border-gray-700/50 rounded-2xl p-5">
              <h3 className="font-semibold text-gray-100 text-sm mb-3">Detectable Patterns</h3>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(TYPE_LABELS).map(([, label]) => (
                  <span key={label} className="text-[10px] px-2 py-0.5 rounded-full bg-violet-900/30 text-violet-300 border border-violet-700/30">{label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
