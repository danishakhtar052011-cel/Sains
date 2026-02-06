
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
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bento-card rounded-[3rem] p-12 md:p-20 relative overflow-hidden flex flex-col justify-center">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-60"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-60"></div>
            
            <div className="relative z-10 space-y-8">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold tracking-widest uppercase">
                <i className="fas fa-sparkles"></i>
                <span>Masa Depan Pembelajaran</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-[1.1] tracking-tighter">
                Eksplorasi <span className="text-gradient">Sains</span> <br/> Tanpa Batas.
              </h1>
              
              <p className="text-xl text-gray-500 max-w-xl leading-relaxed">
                Platform interaktif untuk membedah misteri alam semesta. Dari mikroorganisme hingga galaksi, pelajari semuanya dengan bantuan AI tercanggih.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/categories" className="group px-10 py-5 bg-gray-900 text-white rounded-[2rem] font-bold text-lg hover:bg-emerald-600 transition-all flex items-center space-x-3 shadow-2xl shadow-gray-900/10">
                  <span>Mulai Sekarang</span>
                  <i className="fas fa-arrow-right transition-transform group-hover:translate-x-2"></i>
                </Link>
                <Link to="/live" className="px-10 py-5 bg-white border-2 border-gray-100 text-gray-900 rounded-[2rem] font-bold text-lg hover:border-emerald-500 hover:bg-emerald-50 transition-all shadow-xl shadow-gray-200/5">
                  Voice Assistant
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex-grow bento-card rounded-[3rem] p-10 relative overflow-hidden flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 science-gradient rounded-[2rem] flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20 floating">
                <i className="fas fa-lightbulb text-white text-3xl"></i>
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-4">Fakta Menarik</h3>
              <p className="text-gray-500 leading-relaxed italic">
                "{fact?.content || 'Menghitung kecepatan cahaya...'}"
              </p>
            </div>
            <div className="h-48 bento-card rounded-[3rem] p-1 relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" 
                className="w-full h-full object-cover rounded-[2.8rem] transition-transform duration-700 group-hover:scale-110"
                alt="Cosmos"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]">
                <span className="text-white font-black text-2xl tracking-tighter">Astronomi</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { count: '10k+', label: 'Pelajar Aktif', icon: 'fa-users', color: 'bg-emerald-500' },
            { count: '500+', label: 'Materi Sains', icon: 'fa-book-open', color: 'bg-blue-500' },
            { count: '100%', label: 'Teknologi AI', icon: 'fa-robot', color: 'bg-amber-500' },
            { count: '24/7', label: 'Asisten Live', icon: 'fa-headset', color: 'bg-purple-500' },
          ].map((stat, i) => (
            <div key={i} className="bento-card rounded-[2.5rem] p-8 text-center flex flex-col items-center group">
              <div className={`w-14 h-14 ${stat.color} text-white rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:rotate-12`}>
                <i className={`fas ${stat.icon} text-xl`}></i>
              </div>
              <div className="text-3xl font-black text-gray-900 mb-1 tracking-tighter">{stat.count}</div>
              <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* News Grounding Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gray-900 rounded-[4rem] p-12 md:p-20 relative overflow-hidden text-white">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/10 blur-[100px] rounded-full translate-x-1/2"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 text-emerald-400 mb-6 font-bold tracking-widest uppercase text-xs">
                <i className="fas fa-satellite"></i>
                <span>Live Intelligence</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black mb-8 leading-[1.1] tracking-tighter">
                Berita <span className="text-emerald-400">Terhangat</span> <br/> Dunia Sains.
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed mb-10">
                Data real-time yang divalidasi dengan sumber terpercaya untuk memastikan Anda tidak tertinggal penemuan terbaru.
              </p>
              <div className="flex space-x-4">
                <button className="px-8 py-4 bg-white text-gray-900 rounded-[2rem] font-bold hover:bg-emerald-500 hover:text-white transition-all">
                  Baca Selengkapnya
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {isLoadingNews ? (
                <div className="space-y-4 animate-pulse">
                  {[1, 2, 3].map(n => (
                    <div key={n} className="h-24 bg-white/5 rounded-3xl"></div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl">
                    <p className="text-gray-300 leading-relaxed italic line-clamp-4">
                      {news.text}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {news.sources.slice(0, 3).map((source: any, i: number) => (
                      <a 
                        key={i} 
                        href={source.web?.uri} 
                        target="_blank" 
                        className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm font-bold hover:bg-emerald-500 transition-all flex items-center space-x-2"
                      >
                        <i className="fas fa-link text-xs"></i>
                        <span className="max-w-[150px] truncate">{source.web?.title || 'Source'}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories Bento */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-5xl font-black text-gray-900 tracking-tighter">Perpustakaan Alam</h2>
            <p className="text-gray-500 max-w-lg text-lg">Pilih jalur pembelajaranmu dan mulai petualangan ilmiah hari ini.</p>
          </div>
          <Link to="/categories" className="px-8 py-4 bg-gray-50 text-gray-900 rounded-[2rem] font-bold hover:bg-emerald-50 transition-all flex items-center space-x-2">
            <span>Lihat Semua</span>
            <i className="fas fa-chevron-right text-xs"></i>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SCIENCE_CATEGORIES.slice(0, 3).map((cat, i) => (
            <Link key={cat.id} to={`/categories/${cat.id}`} className="group bento-card rounded-[3rem] overflow-hidden flex flex-col min-h-[450px]">
              <div className="h-64 overflow-hidden relative">
                <img src={cat.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={cat.title} />
                <div className={`absolute top-6 left-6 ${cat.color} text-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform`}>
                  <i className={`fas ${cat.icon} text-lg`}></i>
                </div>
              </div>
              <div className="p-10 flex flex-col flex-grow">
                <h3 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">{cat.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-8 flex-grow">{cat.description}</p>
                <div className="flex items-center text-emerald-600 font-black group-hover:translate-x-2 transition-transform">
                  <span>Mulai Belajar</span>
                  <i className="fas fa-arrow-right ml-2"></i>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
