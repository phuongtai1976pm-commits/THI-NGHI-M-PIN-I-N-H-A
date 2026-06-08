/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MetalType, SaltBridgeType, PresetCell } from './types';
import { ElectrochemicalCellSim } from './components/ElectrochemicalCellSim';
import { LabControls } from './components/LabControls';
import { StandardPotentialsTable } from './components/StandardPotentialsTable';
import { TheorySection } from './components/TheorySection';
import { QuizSection } from './components/QuizSection';
import { Zap, Beaker, Table, BookOpen, Award, GraduationCap, ChevronRight, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'lab' | 'potentials' | 'theory' | 'quiz'>('lab');

  // Simulation states
  const [metalLeft, setMetalLeft] = useState<MetalType>('Zn');
  const [concentrationLeft, setConcentrationLeft] = useState<number>(1.0);
  const [metalRight, setMetalRight] = useState<MetalType>('Cu');
  const [concentrationRight, setConcentrationRight] = useState<number>(1.0);
  const [saltBridge, setSaltBridge] = useState<SaltBridgeType>('KNO3');

  const handleLoadPreset = (preset: PresetCell) => {
    setMetalLeft(preset.metalLeft);
    setConcentrationLeft(preset.concentrationLeft);
    setMetalRight(preset.metalRight);
    setConcentrationRight(preset.concentrationRight);
    setSaltBridge(preset.saltBridge);
  };

  const handlePairSelectedFromTable = (metalA: MetalType, metalB: MetalType) => {
    setMetalLeft(metalA);
    setConcentrationLeft(1.0);
    setMetalRight(metalB);
    setConcentrationRight(1.0);
    setSaltBridge('KNO3');
    setActiveTab('lab'); // Switch back to lab view
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-sans flex flex-col justify-between">
      {/* 1. MAIN HEADER / APP BAR */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-200">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-base font-extrabold text-slate-900 tracking-tight leading-none">
                  HÓA HỌC ẢO 12
                </h1>
                <p className="text-[10px] font-bold text-slate-500 mt-0.5 tracking-wider uppercase">
                  Phòng Thí Nghiệm Pin Điện Hóa Số Hóa
                </p>
              </div>
            </div>

            {/* Quick stats / visual indicator badge on edge */}
            <div className="hidden sm:flex items-center gap-2 bg-indigo-50/60 border border-indigo-100 rounded-full px-3 py-1 text-xs text-indigo-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-semibold text-[11px]">Chương Trình GDPT mới 2018</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. DYNAMIC MAIN BODY */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Workspace Quick Guide Panel */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-5 md:p-6 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-5 pointer-events-none" />
          <div className="space-y-1 md:max-w-xl">
            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Học Thuyết Điện Hóa Trực Quan Tương Tác
            </h2>
            <p className="text-xs text-indigo-200 leading-relaxed">
              Dành riêng cho lớp 12. Tự do phối kết hợp <strong className="text-white font-semibold">6 loại cực kim loại</strong> tiêu chuẩn. Hệ thống tự động tính toán suất điện động chuẩn, phân cực Anode/Cathode, biểu diễn dòng chuyển động electron và dòng ion cầu muối chân thực.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              id="switch-potentials-tip"
              onClick={() => setActiveTab('potentials')}
              className="px-4 py-2 bg-indigo-700/80 hover:bg-indigo-600/90 border border-indigo-500/30 rounded-xl text-xs font-bold transition-all"
            >
              Mẹo tra cứu α
            </button>
            <button
              id="switch-quiz-tip"
              onClick={() => setActiveTab('quiz')}
              className="px-4 py-2 bg-white text-slate-900 hover:bg-slate-100 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1"
            >
              Luyện Trắc Nghiệm
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* STUDY LEVEL NAVIGATION REGULATION TABS */}
        <div className="bg-white p-1.5 rounded-2xl border border-gray-100 flex flex-wrap gap-1 shadow-2xs">
          <button
            id="tab-lab-main"
            onClick={() => setActiveTab('lab')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-150 ${
              activeTab === 'lab'
                ? 'bg-indigo-650 bg-indigo-600 text-white shadow-sm'
                : 'text-slate-650 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Beaker className="w-4 h-4" />
            Thí Nghiệm Pin Điện Ảo
          </button>

          <button
            id="tab-potentials-main"
            onClick={() => setActiveTab('potentials')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-150 ${
              activeTab === 'potentials'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Table className="w-4 h-4" />
            Bảng Thế Điện Cực & α
          </button>

          <button
            id="tab-theory-main"
            onClick={() => setActiveTab('theory')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-150 ${
              activeTab === 'theory'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Sổ Tay Lý Thuyết Trọng Tâm
          </button>

          <button
            id="tab-quiz-main"
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-150 ${
              activeTab === 'quiz'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Award className="w-4 h-4" />
            Đấu Trường Trắc Nghiệm
          </button>
        </div>

        {/* 3. SWITCH RENDER PORTION BASED ON ACTIVE TAB */}
        <div id="tab-viewport-container" className="transition-all duration-300">
          {activeTab === 'lab' && (
            <div className="space-y-6">
              {/* Animated 3D Lab Simulation Component */}
              <ElectrochemicalCellSim
                metalLeft={metalLeft}
                concentrationLeft={concentrationLeft}
                metalRight={metalRight}
                concentrationRight={concentrationRight}
                saltBridge={saltBridge}
              />

              {/* Lab Customization Controls panel */}
              <LabControls
                metalLeft={metalLeft}
                concentrationLeft={concentrationLeft}
                metalRight={metalRight}
                concentrationRight={concentrationRight}
                saltBridge={saltBridge}
                onUpdateLeftMetal={setMetalLeft}
                onUpdateLeftConcentration={setConcentrationLeft}
                onUpdateRightMetal={setMetalRight}
                onUpdateRightConcentration={setConcentrationRight}
                onUpdateSaltBridge={setSaltBridge}
                onLoadPreset={handleLoadPreset}
              />
            </div>
          )}

          {activeTab === 'potentials' && (
            <StandardPotentialsTable onSelectPair={handlePairSelectedFromTable} />
          )}

          {activeTab === 'theory' && <TheorySection />}

          {activeTab === 'quiz' && <QuizSection />}
        </div>
      </main>

      {/* 4. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 mt-12 border-t border-slate-805">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="space-y-1">
            <p className="font-extrabold text-white text-sm">Học liệu Hóa học chuẩn GDPT 2018</p>
            <p className="text-[11px] text-slate-500">Mô phỏng 3D dòng di dịch ion, quá trình khử / oxi hóa chất lượng cao.</p>
          </div>
          <div className="flex gap-4 text-[11px]">
            <span>Học sinh ứng dụng: Hóa Học Lớp 12</span>
            <span>•</span>
            <span>Chương: Điện Hóa Học</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
