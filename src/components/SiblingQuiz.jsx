import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { HelpCircle, Sparkles, Smile, RefreshCw, Trophy } from 'lucide-react';
import { sound } from '../utils/audio';

export default function SiblingQuiz({ quiz, senderName, receiverName }) {
  const [answers, setAnswers] = useState({});
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectOption = (qId, option) => {
    sound.playClickSound();
    const updated = { ...answers, [qId]: option };
    setAnswers(updated);

    if (activeQuestionIdx < quiz.length - 1) {
      setTimeout(() => {
        setActiveQuestionIdx(prev => prev + 1);
      }, 350);
    } else {
      setTimeout(() => {
        setIsCompleted(true);
        confetti({
          particleCount: 60,
          spread: 65,
          origin: { y: 0.6 },
          colors: ['#FF6B00', '#FFAA00', '#D62246']
        });
      }, 400);
    }
  };

  const handleResetQuiz = () => {
    sound.playClickSound();
    setAnswers({});
    setActiveQuestionIdx(0);
    setIsCompleted(false);
  };

  const currentQ = quiz[activeQuestionIdx];

  return (
    <section id="quiz" className="relative z-10 py-12 px-4 max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100 border border-rose-300 text-rose-950 text-xs font-bold mb-3 shadow-xs">
          <Smile className="w-3.5 h-3.5 text-rose-600" />
          <span>The Ultimate Sibling Roast</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 font-cinzel">
          Who Is More Likely To...? 😂
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 mt-2">
          Let's find out who the real troublemaker is between Nishanth and Aishani!
        </p>
      </div>

      {/* Quiz Card */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-xl relative overflow-hidden">
        
        {!isCompleted ? (
          <div>
            {/* Progress Bar */}
            <div className="flex items-center justify-between text-xs font-bold text-stone-500 mb-4">
              <span>Question {activeQuestionIdx + 1} of {quiz.length}</span>
              <span className="text-rose-600">{Math.round(((activeQuestionIdx) / quiz.length) * 100)}% Answered</span>
            </div>
            
            <div className="w-full bg-stone-100 h-2 rounded-full mb-6 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-rose-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${((activeQuestionIdx + 1) / quiz.length) * 100}%` }}
              ></div>
            </div>

            {/* Question Text */}
            <div className="text-center my-6">
              <h3 className="text-xl sm:text-2xl font-bold text-stone-900 font-cinzel">
                {currentQ.question}
              </h3>
            </div>

            {/* Option Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <button
                onClick={() => handleSelectOption(currentQ.id, 'A')}
                className="p-5 rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-amber-50 to-white hover:border-amber-500 hover:scale-[1.02] active:scale-98 transition-all text-left shadow-sm hover:shadow-md"
              >
                <span className="text-xs font-extrabold uppercase text-amber-700 block mb-1">
                  Option A
                </span>
                <p className="font-bold text-stone-900 text-sm sm:text-base">
                  {currentQ.optionA}
                </p>
              </button>

              <button
                onClick={() => handleSelectOption(currentQ.id, 'B')}
                className="p-5 rounded-2xl border-2 border-rose-300 bg-gradient-to-b from-rose-50 to-white hover:border-rose-500 hover:scale-[1.02] active:scale-98 transition-all text-left shadow-sm hover:shadow-md"
              >
                <span className="text-xs font-extrabold uppercase text-rose-700 block mb-1">
                  Option B
                </span>
                <p className="font-bold text-stone-900 text-sm sm:text-base">
                  {currentQ.optionB}
                </p>
              </button>
            </div>

            {/* Funny insight tip */}
            {answers[currentQ.id] && (
              <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-center text-xs font-semibold text-amber-900 animate-fade-in">
                {currentQ.funnyResponse}
              </div>
            )}
          </div>
        ) : (
          /* Quiz Results Breakdown */
          <div className="text-center py-6 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-rose-500 text-white flex items-center justify-center mx-auto mb-4 shadow-glow-gold">
              <Trophy className="w-8 h-8" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-cinzel mb-2">
              Banter Rating: 100% Chaos & Love! 💥
            </h3>
            
            <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto mb-6">
              According to sibling science, you two have the perfect balance of teasing, food theft, and unconditional support!
            </p>

            <button
              onClick={handleResetQuiz}
              className="px-6 py-2.5 rounded-full bg-white text-stone-700 border border-stone-300 hover:bg-stone-50 font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retake Sibling Quiz</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
