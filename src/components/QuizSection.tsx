/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { DRILL_QUESTIONS } from '../questions';
import { Sparkles, Check, X, Award, RotateCcw, ArrowRight, HelpCircle, AlertCircle } from 'lucide-react';

export const QuizSection: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedSingleOpt, setSelectedSingleOpt] = useState<number | null>(null);

  // For GDPT 2018 Yes/No (Đúng/Sai) type: map index to 'T' (Đúng) or 'F' (Sai)
  // key: statement_index, value: boolean (true = Đúng, false = Sai)
  const [truthAnswers, setTruthAnswers] = useState<Record<number, boolean>>({});

  // For short answer type: simple typing input string
  const [typeAnswer, setTypeAnswer] = useState<string>('');

  const [hasChecked, setHasChecked] = useState<boolean>(false);
  const [sessionScore, setSessionScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);
  const [answersLog, setAnswersLog] = useState<{ isCorrect: boolean; questionId: number }[]>([]);

  const q: QuizQuestion = DRILL_QUESTIONS[currentIdx];

  const handleResetQuiz = () => {
    setCurrentIdx(0);
    setSelectedSingleOpt(null);
    setTruthAnswers({});
    setTypeAnswer('');
    setHasChecked(false);
    setSessionScore(0);
    setCompleted(false);
    setAnswersLog([]);
  };

  const checkAnswer = () => {
    if (hasChecked) return;

    let isCorrect = false;

    if (q.type === 'single') {
      if (selectedSingleOpt === null) return;
      isCorrect = q.correctAnswers[0] === selectedSingleOpt;
    } else if (q.type === 'truth') {
      // For yes/no, ALL 4 statements must be answered correctly according to current standard grading
      // format: checking each statement with its target isCorrect
      let allCorrect = true;
      q.truthStatements?.forEach((stmt, idx) => {
        if (truthAnswers[idx] !== stmt.isCorrect) {
          allCorrect = false;
        }
      });
      isCorrect = allCorrect;
    } else if (q.type === 'short') {
      const sanitizedSubmit = typeAnswer.trim().toLowerCase().replace(',', '.');
      const sanitizedTarget = (q.correctAnswers as string).trim().toLowerCase();
      isCorrect = sanitizedSubmit === sanitizedTarget;
    }

    if (isCorrect) {
      setSessionScore((prev) => prev + 1);
    }

    setAnswersLog((prev) => [...prev, { isCorrect, questionId: q.id }]);
    setHasChecked(true);
  };

  const handleNext = () => {
    if (currentIdx < DRILL_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedSingleOpt(null);
      setTruthAnswers({});
      setTypeAnswer('');
      setHasChecked(false);
    } else {
      setCompleted(true);
    }
  };

  const getPercentageRank = () => {
    const percent = (sessionScore / DRILL_QUESTIONS.length) * 100;
    if (percent >= 90) return { title: 'Thủ Khoa Đất Việt 🏆', flavor: 'Bạn nắm siêu vững lý thuyết lẫn tính toán Nernst cùng các dạng pin điện hóa!' };
    if (percent >= 70) return { title: 'HSG Hóa Học Lớp 12 🌟', flavor: 'Cực tốt! Sẵn sàng chinh phục điểm tuyệt đối trong kỳ thi tốt nghiệp THPT.' };
    if (percent >= 50) return { title: 'Học Sinh Khá Tiêu Biểu 📖', flavor: 'Rất triển vọng. Hãy ôn lại sơ bộ cách hoạt động của Anode và chiều dịch chuyển e.' };
    return { title: 'Cần Luyện Tập Thêm ⚙️', flavor: 'Đừng nản chí! Nghiên cứu kỹ sơ đồ dòng dịch chuyển ion và thử giải lại quiz nhé!' };
  };

  const isCurrentInteractable = () => {
    if (q.type === 'single') return selectedSingleOpt !== null;
    if (q.type === 'truth') {
      // Must answer all statements
      return Object.keys(truthAnswers).length === (q.truthStatements?.length || 0);
    }
    if (q.type === 'short') return typeAnswer.trim() !== '';
    return false;
  };

  return (
    <div id="quiz-workspace" className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
        <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          Đấu Trường Trắc Nghiệm Tốt Nghiệp THPT Hóa 12
        </h2>
        {!completed && (
          <span className="text-xs bg-indigo-50 text-indigo-700 font-bold px-3 py-1 rounded-full font-mono">
            Câu {currentIdx + 1} / {DRILL_QUESTIONS.length}
          </span>
        )}
      </div>

      {!completed ? (
        <div id="question-card" className="space-y-5">
          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-full transition-all duration-300"
              style={{ width: `${((currentIdx) / DRILL_QUESTIONS.length) * 100}%` }}
            />
          </div>

          {/* Question Text */}
          <div className="bg-slate-50/70 border border-slate-100 rounded-xl p-4">
            <span className="text-[10px] uppercase font-black tracking-wider text-slate-400 bg-white border px-2 py-0.5 rounded shadow-2xs">
              {q.type === 'single' ? 'Trắc nghiệm nhiều lựa chọn' : q.type === 'truth' ? 'Trắc nghiệm Đúng/Sai 2025' : 'Trắc nghiệm trả lời ngắn'}
            </span>
            <p className="text-sm font-bold text-slate-800 mt-2.5 leading-relaxed">
              {q.question}
            </p>
          </div>

          {/* Interactive Answer Inputs */}
          <div id="answers-container">
            {/* 1. SINGLE TYPE */}
            {q.type === 'single' && (
              <div className="space-y-2">
                {q.options?.map((option, idx) => {
                  const isSelected = selectedSingleOpt === idx;
                  const isCorrectAnswer = q.correctAnswers[0] === idx;

                  // Styling combinations
                  let btnStyle = 'border-slate-200 hover:bg-slate-50 text-slate-700 bg-white';
                  let iconElement = null;

                  if (hasChecked) {
                    if (isCorrectAnswer) {
                      btnStyle = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-bold';
                      iconElement = <Check className="w-4 h-4 text-emerald-600 shrink-0" />;
                    } else if (isSelected) {
                      btnStyle = 'border-rose-300 bg-rose-50 text-rose-900';
                      iconElement = <X className="w-4 h-4 text-rose-600 shrink-0" />;
                    } else {
                      btnStyle = 'border-slate-100 bg-white text-slate-400 opacity-60';
                    }
                  } else if (isSelected) {
                    btnStyle = 'border-indigo-600 ring-2 ring-indigo-100 bg-indigo-50/40 text-indigo-900 font-bold';
                  }

                  return (
                    <button
                      key={idx}
                      id={`opt-${idx}`}
                      onClick={() => !hasChecked && setSelectedSingleOpt(idx)}
                      disabled={hasChecked}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex items-start gap-3 leading-relaxed ${btnStyle}`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center border font-mono font-black text-[10px] mt-0.5 shrink-0 ${
                        isSelected ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 text-slate-500'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1">{option}</span>
                      {iconElement}
                    </button>
                  );
                })}
              </div>
            )}

            {/* 2. TRUTH TYPE (Đúng / Sai) */}
            {q.type === 'truth' && q.truthStatements && (
              <div className="border border-slate-100 rounded-xl overflow-hidden shadow-xs bg-white">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="p-3 font-semibold text-slate-600 w-2/3">Phát biểu phân tích</th>
                      <th className="p-3 font-semibold text-center text-emerald-700 w-1/6">ĐÚNG</th>
                      <th className="p-3 font-semibold text-center text-rose-700 w-1/6">SAI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {q.truthStatements.map((stmt, idx) => {
                      const userChoice = truthAnswers[idx];
                      const isCorrectChoice = userChoice === stmt.isCorrect;

                      return (
                        <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                          <td className="p-3 text-slate-700 leading-relaxed font-medium">
                            <div className="flex gap-2">
                              <span className="font-mono text-slate-400 font-bold">{idx + 1}.</span>
                              <span className="text-[11px]">{stmt.statement}</span>
                            </div>
                          </td>
                          {/* Option Đúng */}
                          <td className="p-3 text-center">
                            <input
                              type="radio"
                              id={`yes-${idx}`}
                              name={`stmt-choice-${idx}`}
                              checked={userChoice === true}
                              onChange={() => !hasChecked && setTruthAnswers((prev) => ({ ...prev, [idx]: true }))}
                              disabled={hasChecked}
                              className={`w-4 h-4 cursor-pointer accent-emerald-600`}
                            />
                          </td>
                          {/* Option Sai */}
                          <td className="p-3 text-center">
                            <input
                              type="radio"
                              id={`no-${idx}`}
                              name={`stmt-choice-${idx}`}
                              checked={userChoice === false}
                              onChange={() => !hasChecked && setTruthAnswers((prev) => ({ ...prev, [idx]: false }))}
                              disabled={hasChecked}
                              className="w-4 h-4 cursor-pointer accent-rose-600"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {hasChecked && (
                  <div className="p-3 bg-indigo-50 border-t border-indigo-100 text-[11px] text-indigo-950 font-medium">
                    <p className="font-bold text-indigo-900 mb-1">Kết quả kiểm tra chi tiết:</p>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {q.truthStatements.map((stmt, idx) => {
                        const correct = truthAnswers[idx] === stmt.isCorrect;
                        return (
                          <li key={idx} className={correct ? 'text-emerald-700 font-bold' : 'text-rose-600'}>
                            Phát biểu {idx + 1}: {correct ? 'Đã chọn ĐÚNG' : `Chọn chưa chuẩn (Đáp án: ${stmt.isCorrect ? 'Đúng' : 'Sai'})`}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* 3. SHORT RESPONSE TYPE */}
            {q.type === 'short' && (
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-slate-600">Nhập đáp án của bạn:</label>
                <div className="flex gap-2">
                  <input
                    id="type-answer-field"
                    type="text"
                    value={typeAnswer}
                    onChange={(e) => !hasChecked && setTypeAnswer(e.target.value)}
                    disabled={hasChecked}
                    placeholder="Nhập số thập phân (e.g. 1.10) hoặc kí hiệu..."
                    className="flex-1 bg-white border border-slate-200 focus:ring-2 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all font-mono"
                  />
                </div>
                {hasChecked && (
                  <div className={`p-3.5 rounded-xl border text-xs flex gap-2 ${
                    typeAnswer.trim().toLowerCase().replace(',', '.') === (q.correctAnswers as string).trim().toLowerCase()
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-bold'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}>
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <div>
                      <p>Phương án bạn điền: <strong>{typeAnswer}</strong></p>
                      <p className="mt-1">Đáp án chính xác: <strong className="font-mono text-emerald-700">{q.correctAnswers as string}</strong></p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Result explanation feedback */}
          {hasChecked && (
            <div id="quiz-explanation-box" className="p-4 bg-slate-900 text-slate-250 border border-slate-800 rounded-xl space-y-2">
              <p className="text-xs font-bold text-amber-400 flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5" />
                Giải thích khoa học 12:
              </p>
              <p className="text-slate-300 text-xs leading-relaxed font-sans first-letter:uppercase">
                {q.explanation}
              </p>
            </div>
          )}

          {/* Bottom command panel */}
          <div className="flex justify-end gap-2.5">
            {!hasChecked ? (
              <button
                id="submit-answer-btn"
                onClick={checkAnswer}
                disabled={!isCurrentInteractable()}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5 ${
                  isCurrentInteractable()
                    ? 'bg-slate-900 hover:bg-slate-850 text-white cursor-pointer'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200 shadow-none'
                }`}
              >
                Nộp Bài & Check Kết Quả
              </button>
            ) : (
              <button
                id="next-question-btn"
                onClick={handleNext}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 animate-bounce-right"
              >
                {currentIdx < DRILL_QUESTIONS.length - 1 ? 'Câu tiếp theo' : 'Hoàn thành bài tập'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* QUIZ SCORE COMPLETION & CERTIFICATE VIEW */
        <div id="completion-certificate" className="text-center py-8 px-4 flex flex-col items-center">
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center shadow-lg border border-indigo-100 mb-4 animate-bounce">
            <Award className="w-10 h-10" />
          </div>

          <h3 className="text-xl font-black text-slate-800 tracking-tight">
            Nhiệm Vụ Đã Hoàn Thành!
          </h3>
          <p className="text-xs text-slate-500 mt-1">Đánh giá chuẩn năng lực Hóa học lớp 12 mới</p>

          {/* Large dynamic score badge */}
          <div className="my-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-inner w-full max-w-xs relative overflow-hidden">
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl"></div>
            <p className="text-[10px] uppercase font-bold text-indigo-400 tracking-widest">Điểm thi của bạn:</p>
            <p className="text-5xl font-black text-cyan-400 font-mono tracking-tight my-2">
              {sessionScore} <span className="text-xl font-semibold text-slate-500">/ {DRILL_QUESTIONS.length}</span>
            </p>
            <div className="border-t border-slate-800 pt-3 mt-1 text-xs">
              <p className="font-bold text-amber-400">{getPercentageRank().title}</p>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{getPercentageRank().flavor}</p>
            </div>
          </div>

          {/* Quick checklist of answered questions */}
          <div className="w-full max-w-md bg-slate-50 border border-slate-100 rounded-xl p-3.5 mb-6">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide text-left mb-2">Báo cáo đáp án từng câu:</p>
            <div className="flex gap-2 justify-center flex-wrap">
              {answersLog.map((log, idx) => (
                <div
                  key={idx}
                  className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center font-mono border ${
                    log.isCorrect
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}
                  title={log.isCorrect ? "Câu trả lời đúng" : "Câu trả lời sai"}
                >
                  {idx + 1}
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <button
            id="quiz-retry-btn"
            onClick={handleResetQuiz}
            className="w-full max-w-xs bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4 text-emerald-400" />
            Làm lại từ đầu
          </button>
        </div>
      )}
    </div>
  );
};
