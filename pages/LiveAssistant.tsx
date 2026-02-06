
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';

const LiveAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcription, setTranscription] = useState<string[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Decoding functions for raw PCM
  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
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

  const encode = (bytes: Uint8Array) => {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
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
              sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextRef.current!.destination);
          },
          onmessage: async (message) => {
            if (message.serverContent?.outputTranscription) {
              const text = message.serverContent.outputTranscription.text;
              setTranscription(prev => [...prev.slice(-4), `Assistant: ${text}`]);
            }
            if (message.serverContent?.inputTranscription) {
              const text = message.serverContent.inputTranscription.text;
              setTranscription(prev => [...prev.slice(-4), `You: ${text}`]);
            }

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
              const ctx = outputAudioContextRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(ctx.destination);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
              source.onended = () => sourcesRef.current.delete(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => console.error("Live Error:", e),
          onclose: () => {
            setIsActive(false);
            setIsConnecting(false);
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: 'Anda adalah asisten sains suara yang ramah. Jawablah pertanyaan dengan singkat dan jelas dalam bahasa Indonesia.',
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } } },
          outputAudioTranscription: {},
          inputAudioTranscription: {},
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setIsConnecting(false);
    }
  };

  const stopSession = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (audioContextRef.current) audioContextRef.current.close();
    if (outputAudioContextRef.current) outputAudioContextRef.current.close();
    setIsActive(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 flex flex-col items-center min-h-[70vh]">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Live Voice Assistant</h1>
        <p className="text-gray-600">Bicaralah secara langsung dengan asisten sains kami.</p>
      </div>

      <div className="relative mb-12">
        <div className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-500 ${
          isActive ? 'bg-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.5)] scale-110' : 'bg-gray-100'
        }`}>
          {isActive ? (
            <div className="flex space-x-1 items-center">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className={`w-1.5 bg-white rounded-full animate-bounce`} style={{ animationDelay: `${i * 0.1}s`, height: `${Math.random() * 40 + 20}px` }}></div>
              ))}
            </div>
          ) : (
            <i className={`fas fa-microphone text-4xl ${isConnecting ? 'text-emerald-400 animate-pulse' : 'text-gray-300'}`}></i>
          )}
        </div>
        {isActive && (
          <div className="absolute inset-0 rounded-full border-4 border-emerald-400 animate-ping opacity-20"></div>
        )}
      </div>

      <div className="w-full max-w-lg mb-10">
        <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 min-h-[150px] flex flex-col justify-end space-y-2">
          {transcription.length === 0 ? (
            <p className="text-gray-400 text-center italic">Klik tombol di bawah untuk mulai berbicara...</p>
          ) : (
            transcription.map((t, i) => (
              <p key={i} className={`text-sm ${t.startsWith('You') ? 'text-emerald-600 font-bold text-right' : 'text-gray-800'}`}>
                {t}
              </p>
            ))
          )}
        </div>
      </div>

      <button
        onClick={isActive ? stopSession : startSession}
        disabled={isConnecting}
        className={`px-12 py-5 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center space-x-3 ${
          isActive 
            ? 'bg-red-500 text-white hover:bg-red-600' 
            : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200'
        }`}
      >
        {isConnecting ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Menghubungkan...</span>
          </>
        ) : isActive ? (
          <>
            <i className="fas fa-stop"></i>
            <span>Berhenti Diskusi</span>
          </>
        ) : (
          <>
            <i className="fas fa-play"></i>
            <span>Mulai Bicara</span>
          </>
        )}
      </button>

      <div className="mt-8 text-sm text-gray-500 text-center">
        Pastikan mikrofon Anda aktif. Kami menyarankan menggunakan headphone <br/> untuk pengalaman terbaik tanpa gema.
      </div>
    </div>
  );
};

export default LiveAssistant;
