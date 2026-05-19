import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, RefreshCw, Bot, Mic, MicOff, Camera, Sparkles } from 'lucide-react';
import { useChatContext, detectEmotion } from '../context/ChatContext';
import MessageBubble from '../components/MessageBubble';
import CameraModal from '../components/CameraModal';

// ─── Emotion UI ───────────────────────────────────────────────────────────────
const EMOTION_UI = {
  happy:     { emoji: '😊', label: 'Happy',    color: 'bg-green-900/50 text-green-300 border-green-700/50',   glow: 'hover:shadow-[0_0_14px_rgba(74,222,128,0.3)]' },
  sad:       { emoji: '😢', label: 'Sad',      color: 'bg-blue-900/50 text-blue-300 border-blue-700/50',     glow: 'hover:shadow-[0_0_14px_rgba(96,165,250,0.3)]' },
  angry:     { emoji: '😠', label: 'Angry',    color: 'bg-red-900/50 text-red-300 border-red-700/50',       glow: 'hover:shadow-[0_0_14px_rgba(248,113,113,0.3)]' },
  anxious:   { emoji: '😰', label: 'Anxious',  color: 'bg-yellow-900/50 text-yellow-300 border-yellow-700/50', glow: 'hover:shadow-[0_0_14px_rgba(251,191,36,0.3)]' },
  excited:   { emoji: '🤩', label: 'Excited',  color: 'bg-purple-900/50 text-purple-300 border-purple-700/50', glow: 'hover:shadow-[0_0_14px_rgba(167,139,250,0.3)]' },
  curious:   { emoji: '🧐', label: 'Curious',  color: 'bg-cyan-900/50 text-cyan-300 border-cyan-700/50',     glow: 'hover:shadow-[0_0_14px_rgba(34,211,238,0.3)]' },
  fearful:   { emoji: '😨', label: 'Fearful',  color: 'bg-orange-900/50 text-orange-300 border-orange-700/50', glow: '' },
  surprised: { emoji: '😲', label: 'Surprised',color: 'bg-pink-900/50 text-pink-300 border-pink-700/50',     glow: '' },
  neutral:   { emoji: '😐', label: 'Neutral',  color: 'bg-gray-800/60 text-gray-300 border-gray-600/50',     glow: '' },
};

// ─── AI Responses (Bilingual Support) ─────────────────────────────────────────
const AI = {
  en: {
    happy: [
      "Your positive energy is contagious! 😊 What's making you so happy today?",
      "That's wonderful! Keep radiating that joy ✨",
      "I'm so glad to hear you're feeling this way! What's the highlight of your day?",
    ],
    sad: [
      "I'm here with you 💙 Your feelings are completely valid. What's weighing on you?",
      "You don't have to carry this alone. I'm listening, with no judgment. 🤗",
      "I'm here for you. Take your time, I'm listening to everything you want to share.",
    ],
    angry: [
      "I can feel your frustration 🌬️ Let's take one breath together. What triggered this?",
      "Your anger makes sense. Let's unpack it calmly — what happened exactly?",
      "It's important to let those feelings out. I'm listening.",
    ],
    anxious: [
      "Breathe with me — 4 counts in, hold 4, out 6. 🧘 You're safe. What's worrying you?",
      "Anxiety can be overwhelming. Let's take it one step at a time. What feels most urgent?",
      "It's okay to feel overwhelmed. Let's break down what's bothering you together.",
    ],
    excited: [
      "YES!! 🚀 I love your energy! Tell me everything!",
      "This enthusiasm is incredible 🎉 What's the big news?",
      "That's awesome! I'm excited with you! What's the most exciting part?",
    ],
    curious: [
      "Great question! 🔍 Let's explore that together. What specifically are you trying to understand?",
      "I love your inquisitive mind! 💡 Let me help you explore.",
      "That's a fascinating thought! How did you come across this idea?",
    ],
    fearful: [
      "It's okay to feel scared. You're safe here 💙 What's frightening you?",
      "Fear is your mind trying to protect you. Let's look at it together calmly. 🕊️",
    ],
    surprised: [
      "Whoa! 😲 What just happened? Tell me more!",
      "Unexpected things can be unsettling. How are you feeling about it?",
    ],
    neutral: [
      "I'm here! 💬 What's on your mind today?",
      "Tell me anything — no pressure. I'm fully present for you. 🤝",
      "How's your day going so far?",
    ],
  },
  hi: { // Hinglish / Hindi
    happy: [
      "Wah! Yeh sunkar bahut khushi hui 😊 Aaj itna khush kyun ho?",
      "Aapki energy bahut positive hai ✨ Kya baat hai?",
      "Mujhe bhi bahut achha laga sunkar! Din ka sabse achha part kya tha?",
    ],
    sad: [
      "Main yahan hoon aapke saath 💙 Emotional feel karna normal hai. Kya baat hui?",
      "Aap akele nahi ho. Main bina kisi judgment ke sun raha hoon 🤗",
      "Dil halka karo, jo bhi mann mein hai batao. Main poori tarah aapka saath doonga.",
    ],
    angry: [
      "Main samajh sakta hoon ki aap gussa ho 🌬️ Chalo ek lambi saans lete hain. Hua kya?",
      "Gussa aana natural hai.冷静 se sochte hain — exact problem kya hai?",
      "Apni bhadaas nikal lo, main sun raha hoon. 💬",
    ],
    anxious: [
      "Ghabrao mat, mere saath saans lo 🧘 Aap safe ho. Kis baat ki chinta hai?",
      "Anxiety kabhi-kabhi haavi ho jati hai. Ek ek karke solve karte hain. Sabse zyada kya pareshan kar raha hai?",
      "Dheere-dheere sab theek ho jayega. Chalo saath milkar isse deal karte hain 💪",
    ],
    excited: [
      "ARE WAH!! 🚀 Yeh to bahut badhiya news hai! Poori baat batao!",
      "Superb! 🎉 Itni energy dekh kar maza aa gaya. Kya bada plan hai?",
      "Zabardast! Main bhi excited hoon aapke liye! Sabse best part kya hai?",
    ],
    curious: [
      "Achha sawal hai! 🔍 Chalo saath mein explore karte hain. Aap exactly kya samajhna chahte ho?",
      "Aapka dimaag bahut sharp hai! 💡 Batao main kaise help karoon?",
      "Interesting sochna hai yeh! Aapke dimaag mein yeh idea kaise aaya?",
    ],
    fearful: [
      "Daro mat, main yahan hoon aapke saath 💙 Kya cheez aapko dara rahi hai?",
      "Darr lagna normal hai, lekin yaad rakho — aap safe ho. 🕊️",
    ],
    surprised: [
      "Baap re! 😲 Yeh kab hua? Details batao jaldi!",
      "Unexpected cheezein kabhi-kabhi shock kar deti hain. Aap ab kaisa feel kar rahe ho?",
    ],
    neutral: [
      "Main yahan hoon! 💬 Aur batao, kya chal raha hai?",
      "Jo bhi mann mein hai share karo — no pressure. 🤝",
      "Aaj ka din kaisa ja raha hai?",
    ],
  }
};

const SUGGESTIONS = {
  angry: 'Try: "I feel frustrated because..." instead of assigning blame.',
  sad: 'Express your needs: "I could really use support with..."',
  anxious: 'Reframe: "I am working through this one step at a time."',
  happy: 'Your positivity elevates the entire conversation!',
  excited: 'Balance enthusiasm with clarity so your message lands well.',
};

function isHindi(text) {
  const hindiKeywords = ['tu', 'kaisa', 'hai', 'kaise', 'main', 'tum', 'kar', 'raha', 'hun', 'ho', 'yaar', 'bhai', 'nahi', 'toh', 'apne', 'mere', 'kuch', 'baat', 'theek', 'achi', 'acha', 'sab', 'banai', 'rahi', 'hu'];
  const lower = text.toLowerCase();
  return hindiKeywords.some(k => lower.split(/\s+/).includes(k)) || /[\u0900-\u097F]/.test(text);
}

function getAIResponses(text, emotion) {
  const lower = text.toLowerCase();
  const responses = [];
  const lang = isHindi(text) ? 'hi' : 'en';

  // 1. High-priority emergency check
  if (['die', 'suicide', 'kill', 'worthless', 'no reason to live', 'end it all'].some(k => lower.includes(k))) {
    if (lang === 'hi') return ["Main aapke liye chintit hoon 💙", "Kripya 'Safe Space' tab par jayein aur help line se baat karein."];
    return ["I'm deeply concerned 💙", "Please visit the **Safe Space** tab for help."];
  }

  // 2. Intent Detection (Specific Keyword Matching)
  
  // Website / App / Creation
  if (lower.includes('website') || lower.includes('app') || lower.includes('banai') || lower.includes('project')) {
    if (lang === 'hi') {
      responses.push("Wah! Ek website banayi hai? Yeh toh bahut badhiya hai! 🌐");
      responses.push("Aapne kis baare mein website banayi hai? Mujhe aur jaana hai.");
    } else {
      responses.push("That's impressive! Making a website is a great skill. 🌐");
      responses.push("What is your website about? I'd love to hear more about your project.");
    }
    return responses;
  }

  // Working / Job / Office
  if (lower.includes('work') || lower.includes('working') || lower.includes('job') || lower.includes('kam') || lower.includes('kaam')) {
    if (lang === 'hi') {
      responses.push("Achha, toh kaam chal raha hai! 💼");
      responses.push("Kya aap kisi special project par kaam kar rahe ho? Thaka toh nahi gaye?");
    } else {
      responses.push("I see you're staying productive! 💼");
      responses.push("What kind of work are you busy with today? Remember to take breaks.");
    }
    return responses;
  }

  // 3. Conversational Intents
  
  // How are you?
  if (lower.includes('how are you') || lower.includes('how r u') || (lower.includes('kaisa') && lower.includes('hai'))) {
    if (lang === 'hi') {
      responses.push("Main bilkul theek hoon, puchne ke liye shukriya! 😊");
      responses.push("Aap bataiye, aapka din kaisa ja raha hai?");
    } else {
      responses.push("I'm doing great, thank you for asking! 😊");
      responses.push("How are things on your end?");
    }
    return responses;
  }

  // Greetings
  if (['hi', 'hello', 'hey', 'namaste', 'salam'].some(k => lower === k || lower.startsWith(k + ' '))) {
    if (lang === 'hi') {
      responses.push("Namaste! 👋 Kaise ho aap?");
    } else {
      responses.push("Hello! 👋 How can I help you feel better today?");
    }
    return responses;
  }

  // Anything else? (Acknowledge generic work/life input)
  if (lower.includes('kuch nahi') || lower.includes('nothing much')) {
     if (lang === 'hi') {
      responses.push("Koi baat nahi, aaraam bhi zaroori hai. 😊");
      responses.push("Jab bhi baat karne ka mann ho, main yahan hoon.");
    } else {
      responses.push("That's perfectly fine. Sometimes doing nothing is good too. 😊");
      responses.push("I'm here whenever you feel like chatting.");
    }
    return responses;
  }

  // 4. Context-aware responses (Emotions)
  if (lower.includes('lost') && (lower.includes('money') || lower.includes('rs'))) {
    responses.push(lang === 'hi' ? "Paisa khone ka dukh bahut bada hota hai. 😟" : "I am so sorry to hear about your loss. 😟");
    responses.push(lang === 'hi' ? "Dhairya rakhein, sab theek ho jayega." : "Stay strong, things will get better soon.");
    return responses;
  }

  // Fallback to emotion-based random response
  const pool = AI[lang][emotion] || AI[lang].neutral;
  responses.push(pool[Math.floor(Math.random() * pool.length)]);
  
  return responses;
}

function getTimestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const INIT_MSG = { id: 1, sender: 'bot', text: "Hello! 👋 I'm **Sawroop AI** — your emotion-aware companion. You can type, tap a feeling chip, 🎤 use voice, or 📷 use your camera to let me know how you feel. I'm here for you!", emotion: 'excited', suggestion: null, timestamp: getTimestamp() };

const QUICK = [
  { emotion: 'happy',   text: "I'm feeling really happy today!" },
  { emotion: 'sad',     text: "I'm feeling sad and lonely..." },
  { emotion: 'angry',   text: "I'm so frustrated right now!" },
  { emotion: 'anxious', text: "I'm worried and overwhelmed." },
  { emotion: 'excited', text: "I'm super excited about something!" },
  { emotion: 'curious', text: "I'm curious — can you help me?" },
];

// ─── Voice recognition hook ───────────────────────────────────────────────────
function useVoice(onResult) {
  const recogRef = useRef(null);
  const [listening, setListening] = useState(false);
  const [supported] = useState(() => !!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window));

  const start = useCallback(() => {
    if (!supported) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const r = new SR();
    r.lang = 'en-US';
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = e => { onResult(e.results[0][0].transcript); setListening(false); };
    r.onerror = () => setListening(false);
    r.onend = () => setListening(false);
    recogRef.current = r;
    r.start();
    setListening(true);
  }, [supported, onResult]);

  const stop = useCallback(() => {
    recogRef.current?.stop();
    setListening(false);
  }, []);

  return { listening, start, stop, supported };
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ChatInterface() {
  const { addMessage } = useChatContext();
  const [messages, setMessages] = useState([INIT_MSG]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeEmotion, setActiveEmotion] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraEmotion, setCameraEmotion] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isTyping]);

  // Voice
  const handleVoiceResult = useCallback((text) => { setInput(text); }, []);
  const { listening, start: startVoice, stop: stopVoice, supported: voiceSupported } = useVoice(handleVoiceResult);

  async function handleSend(textOverride) {
    const text = (textOverride ?? input).trim();
    if (!text) return;
    
    // Process User Message
    const emotion = cameraEmotion ? mapFaceToChat(cameraEmotion) : detectEmotion(text);
    setCameraEmotion(null);
    const userMsg = { id: Date.now(), sender: 'user', text, emotion, suggestion: SUGGESTIONS[emotion] || null, timestamp: getTimestamp() };
    
    setMessages(p => [...p, userMsg]);
    addMessage(userMsg);
    setInput('');
    setActiveEmotion(emotion);

    // Process Bot Responses
    setIsTyping(true);
    const botResponses = getAIResponses(text, emotion);
    
    // Simulate natural typing with multiple messages
    for (let i = 0; i < botResponses.length; i++) {
      await new Promise(res => setTimeout(res, 800 + Math.random() * 1000));
      
      const botMsg = { 
        id: Date.now() + i + 1, 
        sender: 'bot', 
        text: botResponses[i], 
        emotion: i === botResponses.length - 1 ? emotion : 'neutral', 
        suggestion: null, 
        timestamp: getTimestamp() 
      };
      
      setMessages(p => [...p, botMsg]);
      addMessage(botMsg); // Now Bot messages are also in context
      
      if (i < botResponses.length - 1) {
        setIsTyping(true);
      } else {
        setIsTyping(false);
      }
    }
  }

  function mapFaceToChat(faceEmotion) {
    const MAP = { happy: 'happy', sad: 'sad', angry: 'angry', fearful: 'anxious', surprised: 'excited', disgusted: 'angry', neutral: 'neutral' };
    return MAP[faceEmotion] || 'neutral';
  }

  function handleKeyDown(e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }
  function handleClear() { setMessages([INIT_MSG]); setInput(''); setActiveEmotion(null); setCameraEmotion(null); }

  return (
    <div className="min-h-screen bg-[#0d0d0f] transition-colors duration-300 pt-24 pb-8 px-4 sm:px-6 lg:px-8">
      {showCamera && (
        <CameraModal
          onClose={() => setShowCamera(false)}
          onEmotionDetected={(em) => { setCameraEmotion(em); setShowCamera(false); }}
        />
      )}

      <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-7rem)]">
        {/* Header */}
        <div className="bg-[#111114] border border-gray-700/50 rounded-2xl px-5 py-4 flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center shadow-glow">
              <Bot size={18} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-100 text-sm">Sawroop AI Chat</h1>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Emotion detection active
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {cameraEmotion && (
              <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${EMOTION_UI[mapFaceToChat(cameraEmotion)]?.color}`}>
                📷 {EMOTION_UI[mapFaceToChat(cameraEmotion)]?.emoji} From camera
              </span>
            )}
            {activeEmotion && !cameraEmotion && (
              <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${EMOTION_UI[activeEmotion]?.color}`}>
                {EMOTION_UI[activeEmotion]?.emoji} {EMOTION_UI[activeEmotion]?.label}
              </span>
            )}
            <button id="chat-clear" onClick={handleClear} title="Clear"
              className="p-2 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-900/20 transition-all">
              <RefreshCw size={15} />
            </button>
          </div>
        </div>

        {/* Quick chips */}
        <div className="flex gap-2 flex-wrap mb-3">
          {QUICK.map(({ emotion, text }) => (
            <button key={emotion} id={`quick-${emotion}`} onClick={() => handleSend(text)}
              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all duration-200 cursor-pointer ${EMOTION_UI[emotion]?.color} ${EMOTION_UI[emotion]?.glow} active:scale-95`}>
              {EMOTION_UI[emotion]?.emoji} {EMOTION_UI[emotion]?.label}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 bg-[#111114] border border-gray-700/50 rounded-2xl p-5 overflow-y-auto flex flex-col gap-5 mb-3">
          {messages.map(msg => <MessageBubble key={msg.id} message={msg} />)}
          {isTyping && (
            <div className="flex gap-3 items-end animate-fade-in">
              <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-primary-400 flex-shrink-0">
                <Sparkles size={14} />
              </div>
              <div className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-2xl rounded-bl-md">
                <div className="flex gap-1.5 items-center h-4">
                  {[0, 0.18, 0.36].map(d => (
                    <span key={d} className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: `${d}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input row */}
        <div className="bg-[#111114] border border-gray-700/50 rounded-2xl p-3 flex gap-2 items-end">
          {/* Camera button */}
          <button id="camera-open" onClick={() => setShowCamera(true)} title="Detect emotion via camera"
            className={`flex-shrink-0 p-3 rounded-xl transition-all duration-200 ${cameraEmotion ? 'bg-cyan-900/50 text-cyan-400' : 'text-gray-400 hover:text-cyan-400 hover:bg-cyan-900/20'}`}>
            <Camera size={18} />
          </button>

          {/* Voice button */}
          {voiceSupported && (
            <button id="voice-toggle" onClick={listening ? stopVoice : startVoice} title="Voice input"
              className={`flex-shrink-0 p-3 rounded-xl transition-all duration-200 ${listening ? 'bg-red-900/50 text-red-400 animate-pulse' : 'text-gray-400 hover:text-green-400 hover:bg-green-900/20'}`}>
              {listening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
          )}

          <textarea id="chat-input" value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown}
            placeholder={listening ? '🎤 Listening...' : 'Type, speak, or use camera to share how you feel...'}
            rows={2}
            className="flex-1 resize-none bg-transparent text-gray-100 placeholder-gray-500 text-sm leading-relaxed focus:outline-none" />

          <button id="chat-send" onClick={() => handleSend()} disabled={!input.trim()}
            className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-r from-primary-500 to-violet-600 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:from-primary-400 hover:to-violet-500 active:scale-95 transition-all duration-200 shadow-glow">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
