
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRandomScienceFact, getLatestScienceNews } from '../services/geminiService';
import { SCIENCE_CATEGORIES } from '../constants';

const Home: React.FC = () => {
  const [fact, setFact] = useState<{title: string, content: string} | null>(null);
  const [news, setNews] = useState<{text: string, sources: any[]}>({ text: '', sources: [] });
  const [isLoadingNews, setIsLoadingNews] = useState(true);

  useEffect(() => {
    getRandomScienceFact().then(setFact);
    getLatestScienceNews().then(res => {
      setNews(res);
      setIsLoadingNews(false);
    });
  }, []);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 bg-white">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 space-y-6">
            <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-sm font-bold tracking-wide uppercase">
              Jendela Dunia Sains
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Jelajahi <span className="text-emerald-600">Misteri</span> Alam Semesta.
            </h1>
            <p className="text-xl text-gray-600 max-w-lg">
              Temukan jawaban atas fenomena alam di sekitar kita dengan asisten AI tercanggih dan materi yang seru.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/categories" className="px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center space-x-2">
                <span>Mulai Eksplorasi</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
              <Link to="/imagine" className="px-8 py-4 bg-white border-2 border-gray-100 text-gray-700 rounded-xl font-bold hover:border-emerald-200 hover:bg-emerald-50 transition-all">
                Visualisasi Sains
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1000&q=80" 
                alt="Science Lab" 
                className="rounded-3xl shadow-2xl z-10 relative"
              />
              <div className="absolute -bottom-6 -left-6 glass-morphism p-6 rounded-2xl shadow-xl z-20 max-w-xs animate-bounce">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center">
                    <i className="fas fa-lightbulb text-white"></i>
                  </div>
                  <span className="font-bold text-gray-800">Tahukah Kamu?</span>
                </div>
                <p className="text-sm text-gray-600">
                  {fact?.content || "Memuat fakta menarik..."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Science News (Search Grounding) */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gray-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 blur-3xl rounded-full"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 text-emerald-400 mb-4 font-bold tracking-widest uppercase text-sm">
              <i className="fas fa-globe"></i>
              <span>Berita Sains Terkini</span>
            </div>
            <h2 className="text-4xl font-bold mb-8">Apa yang Terjadi di Dunia Sains Hari Ini?</h2>
            
            {isLoadingNews ? (
              <div className="space-y-4">
                <div className="h-4 bg-gray-800 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-gray-800 rounded w-1/2 animate-pulse"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <p className="text-xl text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {news.text}
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-emerald-400">Sumber Terpercaya:</h4>
                  <div className="flex flex-col space-y-3">
                    {news.sources.map((source: any, idx: number) => (
                      <a 
                        key={idx} 
                        href={source.web?.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-between group"
                      >
                        <span className="text-sm truncate pr-4">{source.web?.title || source.web?.uri}</span>
                        <i className="fas fa-external-link-alt text-xs opacity-0 group-hover:opacity-100 transition-opacity"></i>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Cabang Ilmu Pengetahuan Alam</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Pilih kategori yang ingin kamu pelajari hari ini. Setiap bidang menawarkan keunikan tersendiri.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SCIENCE_CATEGORIES.slice(0, 3).map((cat) => (
            <Link key={cat.id} to={`/categories/${cat.id}`} className="group relative overflow-hidden rounded-2xl aspect-[4/3]">
              <img src={cat.image} alt={cat.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <div className={`${cat.color} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
                  <i className={`fas ${cat.icon}`}></i>
                </div>
                <h3 className="text-2xl font-bold mb-1">{cat.title}</h3>
                <p className="text-sm text-gray-300 line-clamp-2">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
