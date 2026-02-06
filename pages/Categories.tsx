
import React from 'react';
import { SCIENCE_CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';

const Categories: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Perpustakaan Sains</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Jelajahi berbagai cabang ilmu pengetahuan alam. Dari mikroorganisme yang tak kasat mata hingga galaksi yang tak terbatas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SCIENCE_CATEGORIES.map((cat) => (
          <div key={cat.id} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="h-48 overflow-hidden relative">
              <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className={`absolute top-4 right-4 ${cat.color} text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg`}>
                <i className={`fas ${cat.icon}`}></i>
              </div>
            </div>
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{cat.title}</h2>
              <p className="text-gray-600 mb-6 line-clamp-3">
                {cat.description}
              </p>
              <div className="flex items-center justify-between">
                <Link 
                  to={`/categories/${cat.id}`} 
                  className="px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-emerald-600 transition-colors"
                >
                  Pelajari
                </Link>
                <Link 
                  to={`/quiz?cat=${cat.id}`}
                  className="text-emerald-600 font-bold hover:underline"
                >
                  Ikut Kuis <i className="fas fa-chevron-right text-xs ml-1"></i>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
