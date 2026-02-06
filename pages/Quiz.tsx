
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { generateQuiz } from '../services/geminiService';
import { QuizQuestion } from '../types';
import { SCIENCE_CATEGORIES } from '../constants';

const Quiz: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'biology';
  
  const [category, setCategory] = useState(initialCat);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const startQuiz = async () => {
    setIsLoading(true);
    setIsFinished(false);
    setCurrentIdx(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    
    const catTitle = SCIENCE_CATEGORIES.find(c => c.id === category)?.title || category;
    const newQuestions = await generateQuiz(catTitle);
    setQuestions(newQuestions);
    setIsLoading(false);
  };

  useEffect(() => {
    startQuiz();
  }, [category]);

  const handleAnswer = (idx: number) => {
    if (showResult) return;
    setSelectedAnswer(idx);
    setShowResult(true);
    if (idx === questions[currentIdx].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-xl font-bold text-gray-700">Menyiapkan tantangan baru untukmu...</p>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-8">🎉</div>
        <h1 className="text-4xl font-extrabold mb-4">Kuis Selesai!</h1>
        <p className="text-xl text-gray-600 mb-8">
          Skor kamu: <span className="text-emerald-600 font-black">{score}</span> dari {questions.length}
        </p>
        <div className="flex flex-col space-y-4">
          <button 
            onClick={startQuiz}
            className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100"
          >
            Coba Lagi
          </button>
          <button 
            onClick={() => window.location.href = '#/categories'}
            className="px-8 py-4 bg-white border-2 border-gray-100 text-gray-700 rounded-2xl font-bold"
          >
            Pilih Materi Lain
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-red-500">Gagal memuat kuis. Silakan coba lagi.</p>
        <button onClick={startQuiz} className="mt-4 px-6 py-2 bg-emerald-600 text-white rounded-lg">Ulangi</button>
      </div>
    );
  }

  const current = questions[currentIdx];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10">
        <div className="space-y-1">
          <div className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Kuis {SCIENCE_CATEGORIES.find(c => c.id === category)?.title}</div>
          <h2 className="text-gray-500">Soal {currentIdx + 1} dari {questions.length}</h2>
        </div>
        <div className="px-4 py-1 bg-gray-100 rounded-full text-sm font-bold text-gray-600">
          Skor: {score}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-50 mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 leading-snug">
          {current.question}
        </h3>

        <div className="space-y-4">
          {current.options.map((opt, idx) => {
            let style = "bg-gray-50 hover:bg-gray-100 border-2 border-transparent";
            if (showResult) {
              if (idx === current.correctAnswer) style = "bg-emerald-100 border-emerald-500 text-emerald-800";
              else if (idx === selectedAnswer) style = "bg-red-100 border-red-500 text-red-800";
              else style = "bg-gray-50 opacity-50";
            } else if (selectedAnswer === idx) {
              style = "bg-emerald-50 border-emerald-500";
            }

            return (
              <button
                key={idx}
                disabled={showResult}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left p-6 rounded-2xl font-semibold transition-all flex items-center justify-between ${style}`}
              >
                <span>{opt}</span>
                {showResult && idx === current.correctAnswer && (
                  <i className="fas fa-check-circle text-emerald-600"></i>
                )}
                {showResult && idx === selectedAnswer && idx !== current.correctAnswer && (
                  <i className="fas fa-times-circle text-red-600"></i>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {showResult && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl mb-8">
            <h4 className="font-bold text-amber-800 mb-2 flex items-center space-x-2">
              <i className="fas fa-info-circle"></i>
              <span>Penjelasan:</span>
            </h4>
            <p className="text-amber-700 leading-relaxed">{current.explanation}</p>
          </div>
          <button 
            onClick={nextQuestion}
            className="w-full py-5 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all shadow-xl"
          >
            {currentIdx + 1 === questions.length ? 'Lihat Hasil Akhir' : 'Pertanyaan Selanjutnya'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
