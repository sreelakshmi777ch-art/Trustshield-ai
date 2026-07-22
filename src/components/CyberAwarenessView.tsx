import React, { useState } from 'react';
import { BookOpen, Award, CheckCircle2, XCircle, HelpCircle, Sparkles } from 'lucide-react';
import { CYBER_NEWS, CYBER_QUIZ_QUESTIONS } from '../data/mockData';

export const CyberAwarenessView: React.FC = () => {
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = CYBER_QUIZ_QUESTIONS[currentQuizIndex];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuizIndex < CYBER_QUIZ_QUESTIONS.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="space-y-1">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 font-bold text-xs">
          <BookOpen className="w-4 h-4" />
          <span>Interactive Cyber Defense Education</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Cyber Awareness & Quiz Module
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Learn how social engineering scams operate and test your threat recognition reflexes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* News & Education Articles */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Latest Cyber Threat Intelligence Articles</h2>
          <div className="space-y-4">
            {CYBER_NEWS.map(news => (
              <div key={news.id} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-bold text-cyan-500">{news.tag}</span>
                  <span>{news.date}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{news.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{news.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Quiz Module */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>Cyber Reflex Challenge</span>
            </h2>
            <span className="text-xs font-bold text-slate-400">
              Q {currentQuizIndex + 1} of {CYBER_QUIZ_QUESTIONS.length}
            </span>
          </div>

          {!quizFinished ? (
            <div className="space-y-4">
              <p className="text-xs font-bold text-cyan-300 leading-relaxed">
                {currentQ.question}
              </p>

              <div className="space-y-2">
                {currentQ.options.map((opt, i) => {
                  const isCorrect = i === currentQ.correctIndex;
                  const isSelected = selectedOption === i;

                  return (
                    <button
                      key={i}
                      onClick={() => handleSelectOption(i)}
                      className={`w-full p-3 rounded-xl text-xs text-left transition-all font-medium border ${
                        selectedOption === null
                          ? 'bg-slate-950 border-slate-800 hover:border-cyan-500 text-slate-200'
                          : isCorrect
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold'
                          : isSelected
                          ? 'bg-red-500/20 border-red-500 text-red-300'
                          : 'bg-slate-950/40 border-slate-800/40 text-slate-500'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 animate-fade-in text-xs">
                  <p className="text-slate-300 leading-relaxed font-medium">{currentQ.explanation}</p>
                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold transition-all hover:bg-cyan-400"
                  >
                    {currentQuizIndex < CYBER_QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'View Final Score'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <Award className="w-16 h-16 text-cyan-400 mx-auto animate-bounce" />
              <h3 className="text-lg font-extrabold text-white">Quiz Completed!</h3>
              <p className="text-2xl font-black text-emerald-400">
                Score: {quizScore} / {CYBER_QUIZ_QUESTIONS.length}
              </p>
              <button
                onClick={resetQuiz}
                className="px-6 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-all"
              >
                Retake Challenge
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

