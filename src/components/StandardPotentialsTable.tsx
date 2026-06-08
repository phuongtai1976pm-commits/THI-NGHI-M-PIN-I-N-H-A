/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MetalType, METAL_REGISTRY } from '../types';
import { Zap, HelpCircle, ArrowRight, Table } from 'lucide-react';

interface RowData {
  ox: string;
  red: string;
  e0: number;
  coupleSymbol: string;
  name: string;
  activeMetal?: MetalType;
}

const EXPERIMENTAL_POTENTIALS_LIST: RowData[] = [
  { ox: 'Li⁺', red: 'Li', e0: -3.04, coupleSymbol: 'Li+/Li', name: 'Lithium (Liti)' },
  { ox: 'K⁺', red: 'K', e0: -2.93, coupleSymbol: 'K+/K', name: 'Potassium (Kali)' },
  { ox: 'Ca²⁺', red: 'Ca', e0: -2.87, coupleSymbol: 'Ca2+/Ca', name: 'Calcium (Canxi)' },
  { ox: 'Na⁺', red: 'Na', e0: -2.71, coupleSymbol: 'Na+/Na', name: 'Sodium (Natri)' },
  { ox: 'Mg²⁺', red: 'Mg', e0: -2.37, coupleSymbol: 'Mg2+/Mg', name: 'Magnesium (Magiê)', activeMetal: 'Mg' },
  { ox: 'Al³⁺', red: 'Al', e0: -1.66, coupleSymbol: 'Al3+/Al', name: 'Aluminium (Nhôm)' },
  { ox: 'Zn²⁺', red: 'Zn', e0: -0.76, coupleSymbol: 'Zn2+/Zn', name: 'Zinc (Kẽm)', activeMetal: 'Zn' },
  { ox: 'Cr³⁺', red: 'Cr', e0: -0.74, coupleSymbol: 'Cr3+/Cr', name: 'Chromium (Crôm)' },
  { ox: 'Fe²⁺', red: 'Fe', e0: -0.44, coupleSymbol: 'Fe2+/Fe', name: 'Iron (Sắt)', activeMetal: 'Fe' },
  { ox: 'Ni²⁺', red: 'Ni', e0: -0.25, coupleSymbol: 'Ni2+/Ni', name: 'Nickel (Niken)' },
  { ox: 'Sn²⁺', red: 'Sn', e0: -0.14, coupleSymbol: 'Sn2+/Sn', name: 'Tin (Thiếc)' },
  { ox: 'Pb²⁺', red: 'Pb', e0: -0.13, coupleSymbol: 'Pb2+/Pb', name: 'Lead (Chì)', activeMetal: 'Pb' },
  { ox: '2H⁺', red: 'H₂', e0: 0.00, coupleSymbol: '2H+/H2', name: 'Hydrogen (Hiđrô)' },
  { ox: 'Cu²⁺', red: 'Cu', e0: 0.34, coupleSymbol: 'Cu2+/Cu', name: 'Copper (Đồng)', activeMetal: 'Cu' },
  { ox: 'Fe³⁺', red: 'Fe²⁺', e0: 0.77, coupleSymbol: 'Fe3+/Fe2+', name: 'Sắt(III)/Sắt(II)' },
  { ox: 'Ag⁺', red: 'Ag', e0: 0.80, coupleSymbol: 'Ag+/Ag', name: 'Silver (Bạc)', activeMetal: 'Ag' },
  { ox: 'Hg²⁺', red: 'Hg', e0: 0.85, coupleSymbol: 'Hg2+/Hg', name: 'Mercury (Thủy ngân)' },
  { ox: 'Pt²⁺', red: 'Pt', e0: 1.20, coupleSymbol: 'Pt2+/Pt', name: 'Platinum (Bạch kim)' },
  { ox: 'Au³⁺', red: 'Au', e0: 1.50, coupleSymbol: 'Au3+/Au', name: 'Gold (Vàng)' }
];

interface StandardPotentialsTableProps {
  onSelectPair?: (metalA: MetalType, metalB: MetalType) => void;
}

export const StandardPotentialsTable: React.FC<StandardPotentialsTableProps> = ({ onSelectPair }) => {
  const [selectedCouple1, setSelectedCouple1] = useState<number | null>(4); // default Mg
  const [selectedCouple2, setSelectedCouple2] = useState<number | null>(13); // default Cu

  const couple1 = selectedCouple1 !== null ? EXPERIMENTAL_POTENTIALS_LIST[selectedCouple1] : null;
  const couple2 = selectedCouple2 !== null ? EXPERIMENTAL_POTENTIALS_LIST[selectedCouple2] : null;

  const handleRowClick = (index: number) => {
    if (selectedCouple1 === null) {
      setSelectedCouple1(index);
    } else if (selectedCouple2 === null) {
      if (index === selectedCouple1) return; // Can't select same
      setSelectedCouple2(index);
    } else {
      // both were selected, replace oldest or reset
      setSelectedCouple1(index);
      setSelectedCouple2(null);
    }
  };

  const getSddExplanation = () => {
    if (couple1 === null || couple2 === null) return null;

    const e1 = couple1.e0;
    const e2 = couple2.e0;

    const [anode, cathode] = e1 < e2 ? [couple1, couple2] : [couple2, couple1];
    const sdd = Math.round((cathode.e0 - anode.e0) * 100) / 100;

    // React Equation according to Alpha Rule
    // Anode (oxi hoa): Anode.red -> Anode.ox + ne
    // Cathode (khu): Cathode.ox + ne -> Cathode.red
    // General: Anode.red + Cathode.ox -> Anode.ox + Cathode.red
    // Let's generate a quick text formula:
    let equation = '';
    const hasActiveBoth = anode.activeMetal && cathode.activeMetal;
    if (hasActiveBoth) {
      const metalA = METAL_REGISTRY[anode.activeMetal!];
      const metalC = METAL_REGISTRY[cathode.activeMetal!];
      const valA = metalA.valency;
      const valC = metalC.valency;

      if (valA === valC) {
        equation = `${metalA.symbol} + ${metalC.symbol}²⁺ → ${metalA.symbol}²⁺ + ${metalC.symbol}`;
      } else if (valA === 2 && valC === 1) { // Zn + 2Ag+ -> Zn2+ + 2Ag
        equation = `${metalA.symbol} + 2${metalC.symbol}⁺ → ${metalA.symbol}²⁺ + 2${metalC.symbol}`;
      } else if (valA === 1 && valC === 2) { // shouldn't happen based on e0 order, but just in case
        equation = `2${metalA.symbol} + ${metalC.symbol}²⁺ → 2${metalA.symbol}⁺ + ${metalC.symbol}`;
      } else {
        equation = `${valC}${metalA.symbol} + ${valA}${metalC.symbol}⁺ → ${valC}${metalA.symbol}ⁿ⁺ + ${valA}${metalC.symbol}`;
      }
    }

    return {
      anode,
      cathode,
      sdd,
      equation,
      hasActiveBoth
    };
  };

  const explanation = getSddExplanation();

  const handleApplyToSimulation = () => {
    if (explanation && explanation.anode.activeMetal && explanation.cathode.activeMetal && onSelectPair) {
      onSelectPair(explanation.anode.activeMetal, explanation.cathode.activeMetal);
    }
  };

  return (
    <div id="potentials-table-container" className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Table id="table-icon" className="w-5 h-5 text-indigo-600" />
          Dãy Thế Điện Cực Chuẩn (Hóa 12)
        </h2>
        <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">
          Dựa trên chương trình GDPT 2018
        </span>
      </div>

      <p className="text-sm text-slate-600 mb-5 leading-relaxed">
        Nhấn chọn <b className="text-indigo-600">2 cặp oxi hóa - khử</b> bất kỳ để kích hoạt quy tắc thế điện cực, tự động xác định cực âm (Anode), cực dương (Cathode), tính toán suất điện động chuẩn và viết phương trình hóa học tự phát theo quy tắc <strong className="text-red-500 font-semibold">Alpha (α)</strong>!
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Potentials scroll list */}
        <div id="potentials-list" className="lg:col-span-7 border border-slate-100 rounded-xl max-h-[420px] overflow-y-auto custom-scrollbar shadow-inner bg-slate-50">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="sticky top-0 bg-slate-100 shadow-sm z-10">
              <tr>
                <th className="px-3 py-2.5 text-xs text-slate-500 font-bold tracking-wider">Cặp Oxi hóa - Khử</th>
                <th className="px-3 py-2.5 text-xs text-slate-500 font-bold tracking-wider">Kim loại / Tên</th>
                <th className="px-3 py-2.5 text-xs text-slate-500 font-bold tracking-wider text-right">Eº (V)</th>
              </tr>
            </thead>
            <tbody>
              {EXPERIMENTAL_POTENTIALS_LIST.map((row, index) => {
                const isSelected = selectedCouple1 === index || selectedCouple2 === index;
                const isOne = selectedCouple1 === index;
                const isTwo = selectedCouple2 === index;

                return (
                  <tr
                    key={index}
                    id={`row-${index}`}
                    onClick={() => handleRowClick(index)}
                    className={`cursor-pointer transition-all border-b border-slate-100 hover:bg-slate-200/60 ${
                      isSelected
                        ? isOne
                          ? 'bg-indigo-50 border-emerald-300'
                          : 'bg-emerald-50 border-indigo-300'
                        : index === 12
                        ? 'bg-amber-50/50' // Highlight standard Hydrogen electrode
                        : ''
                    }`}
                  >
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-800">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          isOne ? 'bg-indigo-600 animate-pulse' : isTwo ? 'bg-emerald-600 animate-pulse' : 'bg-transparent'
                        }`}></span>
                        <span>{row.ox} / {row.red}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-xs text-slate-600 font-medium">
                      {row.name} {row.activeMetal && <span className="bg-blue-100 text-blue-700 font-bold px-1 rounded text-[10px]">Ưu tiên mô phỏng</span>}
                      {index === 12 && <span className="bg-amber-100 text-amber-800 font-bold px-1 rounded text-[10px]">Mốc 0.00V</span>}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono font-bold text-base">
                      <span className={row.e0 < 0 ? 'text-rose-600' : row.e0 > 0 ? 'text-emerald-600' : 'text-amber-600'}>
                        {row.e0 > 0 ? `+${row.e0.toFixed(2)}` : row.e0.toFixed(2)}V
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Dynamic calculation result */}
        <div id="analysis-panel" className="lg:col-span-5 flex flex-col justify-between">
          <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-5 h-full flex flex-col">
            <h3 className="text-sm font-bold uppercase text-slate-500 tracking-wider mb-4 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-500" />
              Tính toán & Quy tắc Alpha (α)
            </h3>

            {explanation ? (
              <div id="explanation-content" className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Pair comparison */}
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="bg-white border border-indigo-100 rounded-xl p-3 shadow-xs">
                      <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-wide">Cực âm (Anode)</p>
                      <p className="text-xl font-extrabold text-slate-800 tracking-tight font-mono">
                        {explanation.anode.red}
                      </p>
                      <p className="text-xs text-rose-500 font-medium font-mono">
                        Eº = {explanation.anode.e0.toFixed(2)}V
                      </p>
                      <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded-full font-bold">Quá trình Oxi hóa</span>
                    </div>

                    <div className="bg-white border border-emerald-100 rounded-xl p-3 shadow-xs">
                      <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-wide">Cực dương (Cathode)</p>
                      <p className="text-xl font-extrabold text-slate-800 tracking-tight font-mono">
                        {explanation.cathode.red}
                      </p>
                      <p className="text-xs text-emerald-500 font-medium font-mono">
                        Eº = {explanation.cathode.e0.toFixed(2)}V
                      </p>
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-full font-bold">Quá trình Khử</span>
                    </div>
                  </div>

                  {/* High E0 indicator */}
                  <div className="bg-white border border-slate-100 rounded-xl p-3 shadow-xs">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-slate-500">Suất điện động của pin (Eº_pin):</span>
                      <span className="font-mono font-bold text-xs">Eº_cath - Eº_anod</span>
                    </div>
                    <p className="text-3xl font-black text-indigo-600 font-mono tracking-tight text-center my-1.5">
                      {explanation.sdd.toFixed(2)} V
                    </p>
                    <p className="text-[11px] text-slate-600 text-center italic">
                      Dòng điện sẽ tự phát dời cực dương sang cực âm phía ngoài, electron chạy ngược lại.
                    </p>
                  </div>

                  {/* Reaction according to Alpha rule */}
                  {explanation.equation && (
                    <div className="bg-slate-900 text-slate-100 rounded-xl p-3.5 shadow-sm font-mono text-xs relative overflow-hidden">
                      <div className="absolute top-0 right-0 bg-red-600 text-white text-[9px] px-2 py-0.5 rounded-bl uppercase font-bold tracking-widest leading-none">
                        Quy tắc α
                      </div>
                      <p className="text-slate-400 text-[10px] uppercase font-bold mb-1">Phương trình phản ứng tự phát:</p>
                      <p className="text-base font-bold text-teal-300 text-center py-1 select-all">{explanation.equation}</p>
                      <div className="mt-1.5 text-[10px] text-slate-400 space-y-1">
                        <p>• Ở Anode (-): {explanation.anode.red} → {explanation.anode.ox} + ne</p>
                        <p>• Ở Cathode (+): {explanation.cathode.ox} + ne → {explanation.cathode.red}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Apply button if both are active in simulator */}
                <div className="mt-5">
                  {explanation.hasActiveBoth && onSelectPair ? (
                    <button
                      id="apply-sim-btn"
                      onClick={handleApplyToSimulation}
                      className="w-full bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      Lắp Ráp Vào Phòng Thí Nghiệm
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <div className="text-center p-3 border border-dashed border-amber-200 rounded-xl bg-amber-50 text-[11px] text-amber-700 leading-relaxed">
                      Để lắp ráp mô phỏng 3D dòng ion, hãy chọn hai kim loại có nhãn <b>"Ưu tiên mô phỏng"</b> (Mg, Zn, Fe, Pb, Cu, Ag) trong danh sách bên cạnh.
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-center p-6 border-2 border-dashed border-slate-200 rounded-2xl bg-white/40">
                <HelpCircle className="w-12 h-12 text-slate-300 mb-3 animate-pulse" />
                <p className="font-bold text-slate-700 text-sm">Chưa Đủ Số Cặp Điện Cực</p>
                <p className="text-xs text-slate-500 mt-1 max-w-xs">
                  Vui lòng chọn tiếp 1 cặp oxi hóa - khử khác trong bảng để tiến hành đối chiếu và tính suất điện động chuẩn cực kỳ sinh động!
                </p>
                {selectedCouple1 !== null && (
                  <div className="mt-4 bg-slate-100 text-slate-700 text-xs px-3 py-1.5 rounded-lg border border-slate-200 font-mono">
                    Đã chuẩn bị cực thứ 1: <b>{EXPERIMENTAL_POTENTIALS_LIST[selectedCouple1].coupleSymbol}</b>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
