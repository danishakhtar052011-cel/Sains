
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Beranda', icon: 'fa-house' },
    { path: '/categories', label: 'Eksplorasi', icon: 'fa-compass' },
    { path: '/imagine', label: 'Visualisasi', icon: 'fa-palette' },
    { path: '/live', label: 'Live Assistant', icon: 'fa-headset' },
    { path: '/ai-lab', label: 'Chat Lab', icon: 'fa-microchip' },
    { path: '/quiz', label: 'Kuis', icon: 'fa-gamepad' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 glass-morphism border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 science-gradient rounded-xl flex items-center justify-center shadow-lg">
                <i className="fas fa-atom text-white text-xl"></i>
              </div>
              <span className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-blue-600">
                SainsKita
              </span>
            </Link>

            <div className="hidden lg:flex space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    location.pathname === item.path
                      ? 'text-emerald-600 bg-emerald-50 font-bold'
                      : 'text-gray-600 hover:text-emerald-500 hover:bg-gray-50'
                  }`}
                >
                  <i className={`fas ${item.icon}`}></i>
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>

            <button className="lg:hidden text-gray-600">
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <i className="fas fa-atom text-emerald-400 text-2xl"></i>
            <span className="text-2xl font-bold">SainsKita</span>
          </div>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Misi kami adalah mendemokratisasi akses ke pengetahuan sains melalui teknologi AI dan pengalaman belajar yang interaktif.
          </p>
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="hover:text-emerald-400"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="hover:text-emerald-400"><i className="fab fa-twitter"></i></a>
            <a href="#" className="hover:text-emerald-400"><i className="fab fa-instagram"></i></a>
            <a href="#" className="hover:text-emerald-400"><i className="fab fa-youtube"></i></a>
          </div>
          <div className="border-t border-gray-800 pt-8 text-sm text-gray-500">
            &copy; {new Date().getFullYear()} SainsKita - Pengetahuan Alam untuk Semua.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
