
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';

const LiveAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcription, setTranscription] = useState<{ role: string, text: string }[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Manual Base64 Helper (Required by Guidelines)
  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const encode = (bytes: Uint8Array) => {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number) => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const startSession = async () => {
    try {
      setIsConnecting(true);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setIsActive(true);
            setIsConnecting(false);
            const source = audioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              sessionPromise.then(session => {
                if (session) session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextRef.current!.destination);
          },
          onmessage: async (message) => {
            if (message.serverContent?.outputTranscription) {
              setTranscription(prev => [...prev.slice(-5), { role: 'assistant', text: message.serverContent?.outputTranscription?.text || '' }]);
            }
            if (message.serverContent?.inputTranscription) {
              setTranscription(prev => [...prev.slice(-5), { role: 'user', text: message.serverContent?.inputTranscription?.text || '' }]);
            }

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
              const ctx = outputAudioContextRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
              const sourceNode = ctx.createBufferSource();
              sourceNode.buffer = audioBuffer;
              sourceNode.connect(ctx.destination);
              sourceNode.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(sourceNode);
              sourceNode.onended = () => sourcesRef.current.delete(sourceNode);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => { try { s.stop(); } catch(e){} });
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            console.error("Live Error:", e);
            setIsConnecting(false);
          },
          onclose: () => {
            setIsActive(false);
            setIsConnecting(false);
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: 'Anda adalah asisten sains suara yang ramah. Jawablah pertanyaan dengan singkat dan jelas dalam bahasa Indonesia.',
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
          outputAudioTranscription: {},
          inputAudioTranscription: {},
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error("Session Start Fail:", err);
      setIsConnecting(false);
      alert("Gagal mengakses mikrofon atau memulai sesi AI.");
    }
  };

  const stopSession = () => {
    if (sessionRef.current) {
      try { sessionRef.current.close(); } catch(e){}
      sessionRef.current = null;
    }
    if (audioContextRef.current) audioContextRef.current.close();
    if (outputAudioContextRef.current) outputAudioContextRef.current.close();
    setIsActive(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 flex flex-col h-[75vh] page-enter">
      <div className="flex-grow bento-card rounded-[4rem] p-12 md:p-20 relative overflow-hidden bg-gray-900 text-white flex flex-col items-center justify-center">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_70%)]"></div>
        
        <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">Science Live Assist</h1>
            <p className="text-emerald-400 font-bold tracking-widest uppercase text-xs">Diskusi Real-time Melalui Suara</p>
          </div>

          <div className="relative mb-16">
            <div className={`w-64 h-64 rounded-full border-4 flex items-center justify-center transition-all duration-700 ${
              isActive ? 'border-emerald-500 scale-110 shadow-[0_0_100px_rgba(16,185,129,0.3)]' : 'border-white/10'
            }`}>
              {isActive ? (
                <div className="flex space-x-2 items-center">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <div 
                      key={i} 
                      className="w-1.5 bg-emerald-500 rounded-full animate-pulse" 
                      style={{ 
                        animationDelay: `${i * 0.1}s`, 
                        height: isActive ? `${20 + Math.random() * 80}px` : '4px' 
                      }}
                    ></div>
                  ))}
                </div>
              ) : (
                <i className={`fas fa-microphone text-6xl ${isConnecting ? 'text-emerald-500 animate-pulse' : 'text-white/20'}`}></i>
              )}
            </div>
          </div>

          <div className="w-full space-y-4 mb-16 h-40 overflow-y-auto flex flex-col justify-center">
            {transcription.length === 0 ? (
              <p className="text-gray-500 italic">"Tekan tombol di bawah untuk mulai berinteraksi..."</p>
            ) : (
              transcription.map((t, i) => (
                <div key={i} className={`animate-in fade-in slide-in-from-bottom-2 duration-500 ${t.role === 'user' ? 'text-emerald-400 font-bold' : 'text-gray-300'}`}>
                   {t.role === 'user' ? 'Anda: ' : 'AI: '} {t.text}
                </div>
              ))
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <button
              onClick={isActive ? stopSession : startSession}
              disabled={isConnecting}
              className={`px-16 py-6 rounded-[2.5rem] font-black text-xl shadow-2xl transition-all flex items-center space-x-4 ${
                isActive 
                  ? 'bg-red-500 text-white hover:bg-red-600' 
                  : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-500/20'
              }`}
            >
              {isConnecting ? (
                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <i className={`fas ${isActive ? 'fa-stop' : 'fa-play'}`}></i>
                  <span>{isActive ? 'Akhiri Sesi' : 'Mulai Bicara'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveAssistant;
