/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MetalType, METAL_REGISTRY, SaltBridgeType, PRESET_CELLS, PresetCell } from '../types';
import { Sliders, Beaker, Layers, Sparkles } from 'lucide-react';

interface LabControlsProps {
  metalLeft: MetalType;
  concentrationLeft: number;
  metalRight: MetalType;
  concentrationRight: number;
  saltBridge: SaltBridgeType;
  onUpdateLeftMetal: (metal: MetalType) => void;
  onUpdateLeftConcentration: (conc: number) => void;
  onUpdateRightMetal: (metal: MetalType) => void;
  onUpdateRightConcentration: (conc: number) => void;
  onUpdateSaltBridge: (bridge: SaltBridgeType) => void;
  onLoadPreset: (preset: PresetCell) => void;
}

export const LabControls: React.FC<LabControlsProps> = ({
  metalLeft,
  concentrationLeft,
  metalRight,
  concentrationRight,
  saltBridge,
  onUpdateLeftMetal,
  onUpdateLeftConcentration,
  onUpdateRightMetal,
  onUpdateRightConcentration,
  onUpdateSaltBridge,
  onLoadPreset
}) => {
  const metalList = Object.values(METAL_REGISTRY);

  return (
    <div id="controls-container" className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
      {/* 1. SECTION: CHOOSE STANDARD EXPERIMENT PRESETS (Cơ sở bài thí nghiệm chuẩn) */}
      <div>
        <h3 className="text-sm font-bold uppercase text-slate-400 tracking-wider mb-3 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          Mẫu Thí Nghiệm Sách Giáo Khoa (Hóa 12)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PRESET_CELLS.map((preset) => {
            const isMatch =
              preset.metalLeft === metalLeft &&
              preset.metalRight === metalRight &&
              preset.concentrationLeft === concentrationLeft &&
              preset.concentrationRight === concentrationRight &&
              preset.saltBridge === saltBridge;

            return (
              <button
                key={preset.id}
                id={`preset-${preset.id}`}
                onClick={() => onLoadPreset(preset)}
                className={`text-left p-3 rounded-xl border transition-all duration-200 ${
                  isMatch
                    ? 'bg-indigo-50/70 border-indigo-200 shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-100'
                }`}
              >
                <p className="font-extrabold text-xs text-slate-800 flex items-center justify-between">
                  {preset.name.split(' (')[0]}
                  <span className="font-mono text-[10px] bg-slate-200 text-slate-700 px-1 py-0.2 rounded">
                    {preset.metalLeft}-{preset.metalRight}
                  </span>
                </p>
                <p className="text-[10px] text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. SECTION: MANUAL ADJUSTMENT PANEL */}
      <div className="border-t border-slate-100 pt-5">
        <h3 className="text-sm font-bold uppercase text-slate-400 tracking-wider mb-4 flex items-center gap-1.5">
          <Sliders className="w-4 h-4 text-indigo-500" />
          Tùy Chỉnh Thông Số Điện Cực Phòng Thí Nghiệm
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Left half-cell configuration */}
          <div className="md:col-span-5 bg-gradient-to-br from-indigo-50/20 to-slate-50 border border-slate-100 p-4 rounded-xl space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-indigo-50">
              <Beaker className="w-4 h-4 text-indigo-500" />
              <h4 className="font-bold text-xs text-indigo-900 uppercase">NỬA PIN TRÁI (Beaker 1)</h4>
            </div>

            {/* Metal select */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Kim loại điện cực:</label>
              <select
                id="select-metal-left"
                value={metalLeft}
                onChange={(e) => onUpdateLeftMetal(e.target.value as MetalType)}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                {metalList.map((m) => (
                  <option key={m.symbol} value={m.symbol}>
                    {m.symbol} - {m.name} (Eº = {m.e0 > 0 ? `+${m.e0.toFixed(2)}` : m.e0.toFixed(2)}V)
                  </option>
                ))}
              </select>
            </div>

            {/* Concentration select */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-600">Nồng độ muối [M²⁺]:</label>
                <span className="font-mono text-xs font-extrabold text-indigo-600">{concentrationLeft.toFixed(2)} M</span>
              </div>
              <input
                id="slider-conc-left"
                type="range"
                min="0.01"
                max="2.0"
                step="0.01"
                value={concentrationLeft}
                onChange={(e) => onUpdateLeftConcentration(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>0.01 M (Kém dẫn)</span>
                <span>1.00 M (Tiêu chuẩn)</span>
                <span>2.00 M (Vừa khít)</span>
              </div>
            </div>
          </div>

          {/* Connection Bridge configuration in the middle */}
          <div className="md:col-span-2 flex flex-col justify-center bg-slate-50 border border-slate-100 p-4 rounded-xl items-center text-center">
            <div className="flex flex-col items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-600" />
              <h4 className="font-bold text-[10px] text-slate-700 uppercase tracking-wider">CẦU NỐI PIN</h4>
            </div>

            <div className="w-full mt-3 space-y-2">
              <label className="block text-[10px] font-semibold text-slate-500 mb-1">Dịch chất cầu muối:</label>
              {[
                { type: 'KNO3', name: 'Kali Nitrat' },
                { type: 'NaCl', name: 'Natri Clorua' },
                { type: 'None', name: 'Ngắt cầu muối' }
              ].map((item) => {
                const active = saltBridge === item.type;
                return (
                  <button
                    key={item.type}
                    id={`saltbridge-toggle-${item.type}`}
                    onClick={() => onUpdateSaltBridge(item.type as SaltBridgeType)}
                    className={`w-full py-1 rounded text-[10px] font-bold border transition-all ${
                      active
                        ? item.type === 'None'
                          ? 'bg-rose-50 border-rose-200 text-rose-700'
                          : 'bg-emerald-550 border-emerald-300 text-emerald-800 bg-emerald-50'
                        : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-600'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right half-cell configuration */}
          <div className="md:col-span-5 bg-gradient-to-br from-emerald-50/20 to-slate-50 border border-slate-100 p-4 rounded-xl space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-emerald-50">
              <Beaker className="w-4 h-4 text-emerald-500" />
              <h4 className="font-bold text-xs text-emerald-900 uppercase">NỬA PIN PHẢI (Beaker 2)</h4>
            </div>

            {/* Metal select */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Kim loại điện cực:</label>
              <select
                id="select-metal-right"
                value={metalRight}
                onChange={(e) => onUpdateRightMetal(e.target.value as MetalType)}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                {metalList.map((m) => (
                  <option key={m.symbol} value={m.symbol}>
                    {m.symbol} - {m.name} (Eº = {m.e0 > 0 ? `+${m.e0.toFixed(2)}` : m.e0.toFixed(2)}V)
                  </option>
                ))}
              </select>
            </div>

            {/* Concentration select */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-600">Nồng độ muối [N²⁺]:</label>
                <span className="font-mono text-xs font-extrabold text-emerald-600">{concentrationRight.toFixed(2)} M</span>
              </div>
              <input
                id="slider-conc-right"
                type="range"
                min="0.01"
                max="2.0"
                step="0.01"
                value={concentrationRight}
                onChange={(e) => onUpdateRightConcentration(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>0.01 M (Kém dẫn)</span>
                <span>1.00 M (Tiêu chuẩn)</span>
                <span>2.00 M (Vừa khít)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
