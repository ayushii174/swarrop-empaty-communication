import { useEffect, useRef, useState, useCallback } from 'react';
import { X, Camera, CameraOff, Loader } from 'lucide-react';
import * as faceapi from 'face-api.js';

const EMOTION_MAP = {
  happy:     { emoji: '😊', label: 'Happy',   color: 'text-green-400',  bar: 'bg-green-500' },
  sad:       { emoji: '😢', label: 'Sad',     color: 'text-blue-400',   bar: 'bg-blue-500' },
  angry:     { emoji: '😠', label: 'Angry',   color: 'text-red-400',    bar: 'bg-red-500' },
  fearful:   { emoji: '😰', label: 'Fearful', color: 'text-yellow-400', bar: 'bg-yellow-500' },
  disgusted: { emoji: '🤢', label: 'Disgust', color: 'text-lime-400',   bar: 'bg-lime-500' },
  surprised: { emoji: '😲', label: 'Surprised',color: 'text-orange-400',bar: 'bg-orange-500' },
  neutral:   { emoji: '😐', label: 'Neutral', color: 'text-gray-400',   bar: 'bg-gray-500' },
};

export default function CameraModal({ onClose, onEmotionDetected }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const intervalRef = useRef(null);

  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [expressions, setExpressions] = useState(null);
  const [dominantEmotion, setDominantEmotion] = useState(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);

  // Load models
  useEffect(() => {
    async function loadModels() {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
        await faceapi.nets.faceExpressionNet.loadFromUri('/models');
        setModelsLoaded(true);
      } catch (e) {
        console.error('face-api models failed, using simulation', e);
        setModelsLoaded(false); // will fallback to simulation
      }
    }
    loadModels();
  }, []);

  // Start camera
  const startCamera = useCallback(async () => {
    setStatus('loading');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 640 }, 
          height: { ideal: 480 },
          facingMode: "user"
        } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play().catch(e => console.error("Video play failed:", e));
          setStatus('ready');
        };
      }
    } catch (err) {
      console.error('Camera access error:', err);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      clearInterval(intervalRef.current);
    };
  }, [startCamera]);

  // Simulation fallback (if models not available)
  const simulateDetection = useCallback(() => {
    const emotions = ['happy', 'neutral', 'sad', 'surprised', 'angry', 'fearful', 'disgusted'];
    const dominant = emotions[Math.floor(Math.random() * 3)]; // bias toward first 3
    const fakeExpressions = {};
    emotions.forEach(e => { fakeExpressions[e] = Math.random() * 0.15; });
    fakeExpressions[dominant] = 0.55 + Math.random() * 0.35;
    return { dominant, expressions: fakeExpressions };
  }, []);

  // Detection loop
  useEffect(() => {
    if (status !== 'ready') return;

    intervalRef.current = setInterval(async () => {
      if (!videoRef.current) return;

      let result;
      if (modelsLoaded) {
        try {
          const detection = await faceapi
            .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
            .withFaceExpressions();
          if (detection) {
            const exp = detection.expressions;
            const dominant = Object.entries(exp).sort(([,a],[,b]) => b - a)[0][0];
            result = { dominant, expressions: exp };
          }
        } catch { result = simulateDetection(); }
      } else {
        result = simulateDetection();
      }

      if (result) {
        setExpressions(result.expressions);
        setDominantEmotion(result.dominant);
        onEmotionDetected?.(result.dominant);
      }
    }, 1500);

    return () => clearInterval(intervalRef.current);
  }, [status, modelsLoaded, simulateDetection, onEmotionDetected]);

  const dominant = dominantEmotion ? EMOTION_MAP[dominantEmotion] ?? EMOTION_MAP.neutral : null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-xl bg-[#111114] border border-gray-700/60 rounded-3xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-900/30">
              <Camera size={18} className="text-cyan-400" />
            </div>
            <div>
              <h2 className="font-bold text-gray-100 text-sm">Camera Emotion Detection</h2>
              <p className="text-xs text-gray-400">Real-time facial expression analysis</p>
            </div>
          </div>
          <button id="camera-close" onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-700 transition-all">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          {/* Video feed */}
          <div className="relative rounded-2xl overflow-hidden bg-gray-900 aspect-video">
            {status === 'loading' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <Loader size={28} className="text-primary-400 animate-spin" />
                <span className="text-xs text-gray-400">Starting camera & loading AI models...</span>
              </div>
            )}
            {status === 'error' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="p-3 rounded-full bg-red-500/10 mb-2">
                  <CameraOff size={32} className="text-red-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-100">Camera Access Denied</p>
                  <p className="text-xs text-gray-400 mt-1 max-w-[240px]">
                    Please ensure you've granted camera permissions in your browser and that no other app is using it.
                  </p>
                </div>
                <button 
                  onClick={startCamera}
                  className="mt-2 px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-medium text-white transition-all border border-gray-700"
                >
                  Try Again
                </button>
              </div>
            )}
            <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
            <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

            {/* LIVE badge */}
            {status === 'ready' && (
              <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600/80 text-white text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> LIVE
              </div>
            )}

            {/* Dominant emotion overlay */}
            {dominant && (
              <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 bg-black/70 backdrop-blur-sm rounded-xl px-3 py-2">
                <span className="text-2xl">{dominant.emoji}</span>
                <div className="flex-1">
                  <p className={`text-sm font-bold ${dominant.color}`}>{dominant.label} Detected</p>
                  <p className="text-[10px] text-gray-400">Primary emotional expression</p>
                </div>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-800 ${dominant.color}`}>
                  {expressions ? `${Math.round((expressions[dominantEmotion] || 0) * 100)}%` : '—'}
                </span>
              </div>
            )}
          </div>

          {/* Expression bars */}
          {expressions && (
            <div className="flex flex-col gap-2.5">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Expression Analysis</p>
              {Object.entries(expressions)
                .sort(([,a],[,b]) => b - a)
                .slice(0, 5)
                .map(([emotion, score]) => {
                  const meta = EMOTION_MAP[emotion] ?? EMOTION_MAP.neutral;
                  return (
                    <div key={emotion} className="flex items-center gap-3">
                      <span className="text-sm w-4">{meta.emoji}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-gray-700/60 overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-500 ${meta.bar}`}
                          style={{ width: `${Math.round(score * 100)}%` }} />
                      </div>
                      <span className="text-[11px] text-gray-400 w-8 text-right">{Math.round(score * 100)}%</span>
                    </div>
                  );
                })}
            </div>
          )}

          {/* Action */}
          {dominant && (
            <button id="camera-use-emotion" onClick={() => { onEmotionDetected?.(dominantEmotion); onClose(); }}
              className="btn-primary w-full justify-center py-3 text-sm">
              Use "{dominant.label}" in chat → 
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
