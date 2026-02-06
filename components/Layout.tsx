
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Beranda', icon: 'fa-house' },
    { path: '/categories', label: 'Eksplorasi', icon: 'fa-compass' },
    { path: '/imagine', label: 'Visualisasi', icon: 'fa-wand-magic-sparkles' },
    { path: '/live', label: 'Voice AI', icon: 'fa-microphone-lines' },
    { path: '/ai-lab', label: 'Lab', icon: 'fa-flask' },
    { path: '/quiz', label: 'Kuis', icon: 'fa-trophy' },
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
      <header 
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <nav className={`glass rounded-[2rem] transition-all duration-500 ${
            isScrolled ? 'shadow-2xl shadow-emerald-900/5 px-6' : 'px-8 bg-transparent border-transparent'
          }`}>
            <div className="flex justify-between h-16 items-center">
              <Link to="/" className="flex items-center space-x-3 group">
                <div className="w-10 h-10 science-gradient rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                  <i className="fas fa-atom text-white text-xl"></i>
                </div>
                <span className="text-2xl font-black text-gray-900 tracking-tight">
                  Sains<span className="text-emerald-500">Kita</span>
                </span>
              </Link>

              <div className="hidden lg:flex items-center space-x-1">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`relative flex items-center space-x-2 px-5 py-2.5 rounded-2xl transition-all duration-300 group ${
                        isActive
                          ? 'text-emerald-600 bg-emerald-50/80 font-bold'
                          : 'text-gray-500 hover:text-emerald-600'
                      }`}
                    >
                      <i className={`fas ${item.icon} text-sm transition-transform group-hover:scale-110`}></i>
                      <span className="text-sm font-semibold tracking-tight">{item.label}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-500 rounded-full"></span>
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center space-x-4">
                <button className="hidden md:flex items-center space-x-2 bg-gray-900 text-white px-5 py-2.5 rounded-2xl font-bold text-sm hover:bg-emerald-600 transition-colors shadow-lg shadow-gray-900/10">
                  <span>Sign In</span>
                </button>
                <button className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-600 rounded-xl hover:bg-gray-100">
                  <i className="fas fa-bars-staggered text-xl"></i>
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-20">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1.5 space-y-6">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 science-gradient rounded-xl flex items-center justify-center">
                  <i className="fas fa-atom text-white text-xl"></i>
                </div>
                <span className="text-2xl font-black text-gray-900">SainsKita</span>
              </Link>
              <p className="text-gray-500 leading-relaxed max-w-sm">
                Platform pembelajaran sains masa depan yang menggabungkan kecerdasan buatan dengan kurikulum interaktif untuk menciptakan pengalaman belajar yang tak terlupakan.
              </p>
              <div className="flex space-x-4">
                {['facebook-f', 'twitter', 'instagram', 'github'].map((icon) => (
                  <a key={icon} href="#" className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-emerald-500 hover:text-white transition-all">
                    <i className={`fab fa-${icon}`}></i>
                  </a>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <h4 className="font-bold text-gray-900">Program</h4>
              <ul className="space-y-4 text-gray-500">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Eksplorasi Alam</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Visualisasi AI</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Simulasi Fisika</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Kuis Mingguan</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-gray-900">Bantuan</h4>
              <ul className="space-y-4 text-gray-500">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Pusat Bantuan</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Kebijakan Privasi</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Syarat Ketentuan</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Kontak Kami</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-gray-900">Newsletter</h4>
              <p className="text-sm text-gray-500">Dapatkan update fakta sains menarik setiap harinya.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Email anda..." 
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                />
                <button className="absolute right-2 top-2 bottom-2 bg-gray-900 text-white px-4 rounded-xl hover:bg-emerald-600 transition-all">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-400 font-medium">
            <p>&copy; {new Date().getFullYear()} SainsKita. Seluruh hak cipta dilindungi.</p>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-emerald-500">Indonesia</a>
              <a href="#" className="hover:text-emerald-500">Privacy</a>
              <a href="#" className="hover:text-emerald-500">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
