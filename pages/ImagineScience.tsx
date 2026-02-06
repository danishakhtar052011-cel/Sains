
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
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Visualisasi Sains</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Ubah deskripsi teks menjadi ilustrasi ilmiah yang memukau. Visualisasikan apa yang sulit dibayangkan!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Visual</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Contoh: Struktur atom oksigen dengan elektron yang berputar, atau Pemandangan permukaan Mars saat matahari terbenam..."
              className="w-full h-40 p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none resize-none transition-all"
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className={`w-full mt-4 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all ${
                isLoading || !prompt.trim() ? 'bg-gray-200 text-gray-400' : 'bg-emerald-600 text-white shadow-lg shadow-emerald-100 hover:bg-emerald-700'
              }`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <i className="fas fa-wand-magic-sparkles"></i>
                  <span>Visualisasikan</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center space-x-2">
              <i className="fas fa-lightbulb"></i>
              <span>Tips Prompt:</span>
            </h4>
            <ul className="text-sm text-blue-700 space-y-2 list-disc pl-4">
              <li>Gunakan istilah medis atau astronomi yang spesifik.</li>
              <li>Sebutkan pencahayaan (misal: "sinar ultraviolet").</li>
              <li>Tentukan gaya (misal: "ilustrasi 3D realistis").</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-gray-100 rounded-3xl overflow-hidden min-h-[400px] flex items-center justify-center relative border-4 border-dashed border-gray-200">
            {imageUrl ? (
              <div className="animate-in fade-in zoom-in duration-700 w-full h-full">
                <img src={imageUrl} alt="Generated Science" className="w-full h-full object-contain shadow-2xl" />
                <button 
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = imageUrl;
                    link.download = 'sainskita-visual.png';
                    link.click();
                  }}
                  className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  <i className="fas fa-download text-gray-800"></i>
                </button>
              </div>
            ) : (
              <div className="text-center p-12 text-gray-400">
                <i className="fas fa-image text-6xl mb-4 opacity-20"></i>
                <p>Belum ada gambar yang dihasilkan. Masukkan deskripsi di samping.</p>
              </div>
            )}
            
            {isLoading && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="font-bold text-emerald-800">Sedang melukis sains untukmu...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagineScience;
