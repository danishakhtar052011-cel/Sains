
import React, { useState } from 'react';
import { generateScienceImage } from '../services/geminiService';

const ImagineScience: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    const result = await generateScienceImage(prompt);
    setImageUrl(result);
    setIsLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 page-enter">
      <div className="mb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 tracking-tighter">Studio Visual <span className="text-gradient">Sains</span></h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-medium">Visualisasikan fenomena alam semesta yang paling kompleks hanya dengan perintah teks.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="bento-card rounded-[3rem] p-10">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-emerald-600 font-black">
                <i className="fas fa-terminal"></i>
                <span className="uppercase tracking-widest text-xs">Prompt Generator</span>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Deskripsikan gambar yang ingin kamu buat... (Contoh: Ledakan Supernova dengan warna ungu dan emas yang dramatis)"
                className="w-full h-48 bg-gray-50 border border-gray-100 rounded-[2rem] p-8 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all resize-none text-lg font-medium"
              />
              <button
                onClick={handleGenerate}
                disabled={isLoading || !prompt.trim()}
                className={`w-full py-6 rounded-[2rem] font-black text-xl shadow-2xl transition-all flex items-center justify-center space-x-4 ${
                  isLoading || !prompt.trim() 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-gray-900 text-white hover:bg-emerald-600 shadow-gray-900/10'
                }`}
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <i className="fas fa-wand-magic-sparkles"></i>
                    <span>Generate Visual</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {['Quantum Physics', 'Biology Lab', 'Cosmos', 'Deep Sea'].map((tag) => (
              <button 
                key={tag}
                onClick={() => setPrompt(tag)}
                className="p-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-500 hover:text-emerald-600 hover:border-emerald-500 transition-all text-center"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bento-card rounded-[3rem] aspect-video flex items-center justify-center relative overflow-hidden bg-gray-50 group">
            {imageUrl ? (
              <div className="w-full h-full animate-in zoom-in duration-700">
                <img src={imageUrl} className="w-full h-full object-cover" alt="Generated" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                   <button 
                    onClick={() => {
                      const a = document.createElement('a');
                      a.href = imageUrl;
                      a.download = 'sainskita.png';
                      a.click();
                    }}
                    className="bg-white text-gray-900 px-8 py-4 rounded-full font-black flex items-center space-x-3 hover:scale-105 transition-transform"
                   >
                     <i className="fas fa-download"></i>
                     <span>Simpan Gambar</span>
                   </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center p-12 space-y-6">
                <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center text-gray-200 shadow-sm border border-gray-100 rotate-12">
                   <i className="fas fa-palette text-4xl"></i>
                </div>
                <div>
                   <h3 className="text-xl font-black text-gray-400">Siap untuk Berkreasi?</h3>
                   <p className="text-gray-400 text-sm">Hasil visualisasi kamu akan muncul di sini.</p>
                </div>
              </div>
            )}

            {isLoading && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-md flex flex-col items-center justify-center z-50">
                <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                <p className="text-xl font-black text-emerald-800 tracking-tighter">Merenungkan Konsep...</p>
                <p className="text-sm text-emerald-600 font-bold opacity-60">AI sedang memproses imajinasi Anda</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagineScience;
