/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { MetalType, METAL_REGISTRY, SaltBridgeType } from '../types';
import { Play, Pause, RotateCcw, Zap, AlertTriangle, Fan, Lightbulb, Activity } from 'lucide-react';

interface ElectrochemicalCellSimProps {
  metalLeft: MetalType;
  concentrationLeft: number;
  metalRight: MetalType;
  concentrationRight: number;
  saltBridge: SaltBridgeType;
}

export const ElectrochemicalCellSim: React.FC<ElectrochemicalCellSimProps> = ({
  metalLeft,
  concentrationLeft,
  metalRight,
  concentrationRight,
  saltBridge
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [loadType, setLoadType] = useState<'voltmeter' | 'lightbulb' | 'motor'>('voltmeter');
  const [tick, setTick] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(1);
  const [anodeMassDelta, setAnodeMassDelta] = useState<number>(0);
  const [cathodeMassDelta, setCathodeMassDelta] = useState<number>(0);

  // Reset mass changes when metals or concentration changes
  useEffect(() => {
    setAnodeMassDelta(0);
    setCathodeMassDelta(0);
    setTick(0);
  }, [metalLeft, metalRight, concentrationLeft, concentrationRight, saltBridge]);

  // Animation frame loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setTick((prev) => prev + 1);

      // If circuit is closed (salt bridge is not none)
      if (saltBridge !== 'None') {
        // Slowly decrease anode mass and increase cathode mass for visual effect
        setAnodeMassDelta((prev) => Math.min(prev + 0.005 * speed, 12));
        setCathodeMassDelta((prev) => Math.min(prev + 0.005 * speed, 12));
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, saltBridge, speed]);

  const handleReset = () => {
    setAnodeMassDelta(0);
    setCathodeMassDelta(0);
    setTick(0);
    setIsPlaying(false);
  };

  // Determine electrochemical roles
  const ml = METAL_REGISTRY[metalLeft];
  const mr = METAL_REGISTRY[metalRight];

  // Identical metals guard
  const isIdentical = metalLeft === metalRight;

  // Let's decide which is Anode and which is Cathode.
  // Smaller E0 = Anode (oxidation, dissolves)
  // Larger E0 = Cathode (reduction, deposits)
  const isLeftAnode = ml.e0 < mr.e0;

  const anode = isLeftAnode ? ml : mr;
  const cathode = isLeftAnode ? mr : ml;

  const concAnode = isLeftAnode ? concentrationLeft : concentrationRight;
  const concCathode = isLeftAnode ? concentrationRight : concentrationLeft;

  // Compute cell potential using Nernst equation:
  // E_half = E0 + (0.0592 / n) * log10(C)
  const eHalfAnode = anode.e0 + (0.0592 / anode.valency) * Math.log10(concAnode || 1e-4);
  const eHalfCathode = cathode.e0 + (0.0592 / cathode.valency) * Math.log10(concCathode || 1e-4);

  // Final potential difference
  const rawVoltage = eHalfCathode - eHalfAnode;
  const isVoltagePositive = rawVoltage > 0 && !isIdentical;

  // If there's no salt bridge, open circuit: voltage is 0.00V
  const cellVoltage = saltBridge === 'None' || isIdentical ? 0 : Math.round(rawVoltage * 100) / 100;

  // Active status
  const isCircuitActive = isPlaying && saltBridge !== 'None' && isVoltagePositive;

  // Generated solution names for display
  const leftSolName = `${metalLeft}SO₄`;
  const rightSolName = `${metalRight}SO₄`;

  return (
    <div id="sim-main-container" className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-slate-100 shadow-2xl relative overflow-hidden">
      {/* Absolute ambient grid for look and feel */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      {/* Header and Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <span className="text-xs bg-indigo-500/20 text-indigo-400 font-bold border border-indigo-500/30 px-3 py-1 rounded-full flex items-center w-fit gap-1.5 mb-1.5">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            PHÒNG THÍ NGHIỆM TRỰC QUAN 3D
          </span>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            Mỏ Pin Điện Hóa: <span className="text-teal-400 font-mono font-bold">
              {isIdentical ? `${metalLeft} || ${metalRight}` : `${anode.symbol} - ${cathode.symbol}`}
            </span>
          </h1>
        </div>

        {/* Load switcher and speed */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Consumer loads */}
          <div className="bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/80 flex gap-1">
            <button
              id="load-voltmeter"
              onClick={() => setLoadType('voltmeter')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                loadType === 'voltmeter' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Đo Suất điện động chuẩn bằng vôn kế"
            >
              <Zap className="w-3.5 h-3.5" />
              Vôn kế
            </button>
            <button
              id="load-lightbulb"
              onClick={() => setLoadType('lightbulb')}
              disabled={isIdentical}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                isIdentical ? 'opacity-30 cursor-not-allowed' : ''
              } ${
                loadType === 'lightbulb' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Thắp sáng bóng đèn thí nghiệm"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              Bóng đèn
            </button>
            <button
              id="load-motor"
              onClick={() => setLoadType('motor')}
              disabled={isIdentical}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                isIdentical ? 'opacity-30 cursor-not-allowed' : ''
              } ${
                loadType === 'motor' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Quạt quay theo hiệu điện thế"
            >
              <Fan className="w-3.5 h-3.5" />
              Động cơ
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex gap-1.5 items-center">
            <button
              id="sim-play-pause"
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-2.5 rounded-xl text-white font-bold transition-all shadow-md ${
                isPlaying ? 'bg-amber-600 hover:bg-amber-500' : 'bg-emerald-600 hover:bg-emerald-500'
              }`}
              title={isPlaying ? "Tạm dừng mô phỏng" : "Tiếp tục chạy"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              id="sim-reset"
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700/80 hover:text-white"
              title="Khôi phục trạng thái ban đầu"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Safety message for identical elements */}
      {isIdentical && (
        <div className="mb-4 bg-rose-500/20 border border-rose-500/30 text-rose-300 rounded-xl p-3 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>
            <strong>Hai điện cực làm từ cùng kim loại {metalLeft}!</strong> Thế điện cực hai bên bằng nhau ({ml.e0.toFixed(2)}V), không xuất hiện sự chênh lệch thế nên Suất điện động bằng 0. Không có dòng điện hay phản ứng hóa học tự phát xảy ra.
          </span>
        </div>
      )}

      {/* Warning if no salt bridge */}
      {saltBridge === 'None' && !isIdentical && (
        <div className="mb-4 bg-amber-500/20 border border-amber-500/30 text-amber-300 rounded-xl p-3 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Thiếu cầu muối (Open Circuit)!</strong> Mạch điện hóa bị hở. Electron không thể di chuyển liên tục vì hai dung dịch bị tích điện tích trái dấu mà không được trung hòa. Hãy bật cầu muối trong bảng điều khiển để nối kín dòng điện.
          </span>
        </div>
      )}

      {/* 3D-Like SVG Simulation Canvas */}
      <div id="sim-canvas-viewport" className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex flex-col items-center relative min-h-[360px] select-none shadow-inner">
        {/* EMF / State Gauge Display overlay */}
        <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-3 shadow-md z-10 flex flex-col">
          <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Số Đo Vôn Kế:</span>
          <span className="text-3xl font-black font-mono text-cyan-400 tracking-tight flex items-baseline">
            {cellVoltage.toFixed(2)} <span className="text-sm font-semibold text-slate-400 ml-1">V</span>
          </span>
          <span className="text-[9px] text-slate-500 italic mt-0.5">
            {isCircuitActive ? 'Mạch khép kín' : saltBridge === 'None' ? 'Mạch hở (No Bridge)' : 'Đang tạm dừng'}
          </span>
        </div>

        {/* Consumer load visualizer on top wire */}
        <div id="load-visualizer" className="h-16 flex items-center justify-center relative translate-y-2 z-20">
          {loadType === 'voltmeter' && (
            <div className="bg-slate-900 border-2 border-indigo-500 rounded-xl px-3 py-1 flex flex-col items-center shadow-lg">
              <span className="text-[9px] text-indigo-300 font-bold tracking-widest uppercase">VOLTMETER</span>
              <div className="flex items-center gap-1">
                {/* Simulated small dial needle */}
                <svg className="w-8 h-4 text-slate-400" viewBox="0 0 40 20">
                  <path d="M5 18 A 15 15 0 0 1 35 18" stroke="#cbd5e1" strokeWidth="2" fill="none" />
                  <line
                    x1="20"
                    y1="18"
                    x2={20 + 12 * Math.sin((cellVoltage / 3) * Math.PI - Math.PI / 2)}
                    y2={18 - 12 * Math.cos((cellVoltage / 3) * Math.PI - Math.PI / 2)}
                    stroke="#10b981"
                    strokeWidth="2"
                  />
                </svg>
                <span className="text-xs font-mono text-emerald-400 font-bold">{cellVoltage.toFixed(2)}V</span>
              </div>
            </div>
          )}

          {loadType === 'lightbulb' && (
            <div className="relative flex flex-col items-center">
              <Lightbulb className={`w-10 h-10 transition-all ${
                isCircuitActive
                  ? 'text-amber-300 drop-shadow-[0_0_20px_rgba(245,158,11,0.8)] scale-110 pointer-events-none'
                  : 'text-slate-600'
              }`} />
              {isCircuitActive && (
                <span className="absolute -inset-1 rounded-full bg-amber-500/20 blur-md animate-ping" />
              )}
              <span className="text-[9px] text-amber-500 font-black tracking-wider uppercase mt-1">ĐÈN SÁNG CHIẾU SÁNG</span>
            </div>
          )}

          {loadType === 'motor' && (
            <div className="flex flex-col items-center">
              <div className="relative">
                <Fan className={`w-10 h-10 text-slate-200 transition-transform ${
                  isCircuitActive ? 'origin-center' : ''
                }`}
                style={isCircuitActive ? { animation: `spin ${1 / (cellVoltage || 0.1)}s linear infinite` } : {}}
                />
              </div>
              <span className="text-[9px] text-emerald-400 font-black tracking-wider uppercase mt-1">ĐỘNG CƠ QUAY QUẠT</span>
            </div>
          )}
        </div>

        {/* Electrochemistry Main SVG */}
        <svg id="electrochem-svg" className="w-full max-w-[640px] h-[280px]" viewBox="0 0 600 280">
          {/* External Metal Circuit Wire (connecting Left Metal to Load through Voltmeter/Load position) */}
          {/* Wire points: Left Metal contact (150, 110) -> High contact (150, 40) -> Load (300, 40) -> Right High contact (450, 40) -> Right Metal contact (450, 110) */}
          <path
            d="M 125,120 L 125,45 L 475,45 L 475,120"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Electron flows on the wire */}
          {/* If left is anode, electrons move from Left (125,12) to Right (475,y). Otherwise, right to left. */}
          {isCircuitActive && (
            <path
              id="electron-path"
              d={isLeftAnode ? "M 125,120 L 125,45 L 475,45 L 475,120" : "M 475,120 L 475,45 L 125,45 L 125,120"}
              fill="none"
              stroke="#60a5fa"
              strokeWidth="4"
              strokeDasharray="8 8"
              strokeDashoffset={-tick * 2}
              className="transition-all"
            />
          )}

          {/* LEFT BEAKER AND ELECTROLYTE */}
          {/* Glass Beaker left: 60 to 220 in x, 110 to 250 in y */}
          <rect x="55" y="100" width="160" height="150" rx="12" ry="12" fill="rgba(30, 41, 59, 0.4)" stroke="#475569" strokeWidth="3" />
          {/* Solution left: slightly lower: y=115 to 245 */}
          <rect x="58" y="115" width="154" height="132" rx="8" ry="8" fill={ml.solutionColor} />
          {/* Fluid levels markings label inside beaker */}
          <line x1="58" y1="150" x2="68" y2="150" stroke="#475569" strokeWidth="1" />
          <line x1="58" y1="200" x2="68" y2="200" stroke="#475569" strokeWidth="1" />

          {/* RIGHT BEAKER AND ELECTROLYTE */}
          {/* Glass Beaker right: 380 to 540 in x */}
          <rect x="385" y="100" width="160" height="150" rx="12" ry="12" fill="rgba(30, 41, 59, 0.4)" stroke="#475569" strokeWidth="3" />
          {/* Solution right: */}
          <rect x="388" y="115" width="154" height="132" rx="8" ry="8" fill={mr.solutionColor} />
          <line x1="531" y1="150" x2="541" y2="150" stroke="#475569" strokeWidth="1" />
          <line x1="531" y1="200" x2="541" y2="200" stroke="#475569" strokeWidth="1" />

          {/* SALT BRIDGE (Cầu muối) */}
          {/* Tube connecting left beaker (y=130) over the walls (y=80) into right beaker */}
          {saltBridge !== 'None' && (
            <g id="salt-bridge">
              {/* Outside glass pipe of Salt Bridge */}
              <path
                d="M 170,140 L 170,80 L 430,80 L 430,140"
                fill="none"
                stroke="#64748b"
                strokeWidth="18"
                strokeLinecap="square"
              />
              {/* Gel core inside salt bridge */}
              <path
                d="M 170,141 L 170,80 L 430,80 L 430,141"
                fill="none"
                stroke="#1e293b"
                strokeWidth="12"
                strokeLinecap="square"
                opacity="0.9"
              />

              {/* Salt bridge ion graphics - NO3- and K+ */}
              {isCircuitActive && (
                <>
                  {/* Cations of salt bridge (K+) move to the CATHODE beaker to balance consumed ions */}
                  {/* If left is Cathode, K+ moves to Left. If right is Cathode, K+ moves to Right. */}
                  <text
                    x={isLeftAnode ? (300 + (tick * 1.5) % 120) : (300 - (tick * 1.5) % 120)}
                    y="84"
                    fill="#34d399"
                    fontSize="9.5"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    K⁺
                  </text>

                  {/* Anions of salt bridge (NO3-) move to ANODE beaker to balance positive charges created */}
                  <text
                    x={isLeftAnode ? (300 - (tick * 1.5) % 120) : (300 + (tick * 1.5) % 120)}
                    y="84"
                    fill="#f87171"
                    fontSize="9.5"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    NO₃⁻
                  </text>

                  {/* Descending ions in the tubes */}
                  <text
                    x={isLeftAnode ? 430 : 170}
                    y={95 + (tick % 4) * 10}
                    fill="#34d399"
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    K⁺
                  </text>
                  <text
                    x={isLeftAnode ? 170 : 430}
                    y={95 + (tick % 4) * 10}
                    fill="#f87171"
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    NO₃⁻
                  </text>
                </>
              )}
              {/* Text label for Salt Bridge */}
              <text x="300" y="73" fill="#94a3b8" fontSize="9" fontWeight="bold" textAnchor="middle">
                CẦU MUỐI {saltBridge === 'KNO3' ? '(KNO₃)' : saltBridge === 'NaCl' ? '(NaCl)' : '(Agar-KCl)'}
              </text>
            </g>
          )}

          {/* LEFT METAL ELECTRODE */}
          {/* Metal plate left dips into solution: x = 110 to 140, y = 70 to 200 */}
          {/* If left is Anode, we make its width thinner over time. If Cathode, we show copper/silver coating */}
          <g>
            <rect
              x={108 + (isLeftAnode ? anodeMassDelta * 0.2 : 0)}
              y="70"
              width={26 - (isLeftAnode ? anodeMassDelta * 0.4 : -cathodeMassDelta * 0.15)}
              height="130"
              rx="2"
              fill={ml.color}
              stroke="#334155"
              strokeWidth="1.5"
            />
            {/* Overlay if Cathode to show deposition layer */}
            {!isLeftAnode && cathodeMassDelta > 1 && (
              <rect
                x="105"
                y="90"
                width="32"
                height="112"
                rx="3"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                opacity="0.8"
                className="animate-pulse"
              />
            )}
            {/* Label for metal */}
            <rect x="100" y="105" width="40" height="18" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1" />
            <text x="120" y="118" fill="#e2e8f0" fontSize="11" fontWeight="extrabold" fontFamily="sans-serif" textAnchor="middle">
              {metalLeft}
            </text>
            {/* Electrode Charge sign: Anode (-) or Cathode (+) */}
            <circle cx="120" cy="55" r="10" fill={isLeftAnode ? '#f87171' : '#34d399'} />
            <text x="120" y="59" fill="#0f172a" fontSize="14" fontWeight="black" textAnchor="middle">
              {isLeftAnode ? '−' : '+'}
            </text>
            <text x="120" y="38" fill={isLeftAnode ? '#f87171' : '#34d399'} fontSize="9.5" fontWeight="bold" textAnchor="middle">
              {isLeftAnode ? 'ANODE' : 'CATHODE'}
            </text>
          </g>

          {/* RIGHT METAL ELECTRODE */}
          <g>
            <rect
              x={468 + (!isLeftAnode ? anodeMassDelta * 0.2 : 0)}
              y="70"
              width={26 - (!isLeftAnode ? anodeMassDelta * 0.4 : -cathodeMassDelta * 0.15)}
              height="130"
              rx="2"
              fill={mr.color}
              stroke="#334155"
              strokeWidth="1.5"
            />
            {/* Overlay if Cathode to show deposition layer */}
            {isLeftAnode && cathodeMassDelta > 1 && (
              <rect
                x="465"
                y="90"
                width="32"
                height="112"
                rx="3"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                opacity="0.8"
                className="animate-pulse"
              />
            )}
            {/* Label for metal */}
            <rect x="460" y="105" width="40" height="18" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1" />
            <text x="480" y="118" fill="#e2e8f0" fontSize="11" fontWeight="extrabold" fontFamily="sans-serif" textAnchor="middle">
              {metalRight}
            </text>
            {/* Charge sign */}
            <circle cx="480" cy="55" r="10" fill={!isLeftAnode ? '#f87171' : '#34d399'} />
            <text x="480" y="59" fill="#0f172a" fontSize="14" fontWeight="black" textAnchor="middle">
              {!isLeftAnode ? '−' : '+'}
            </text>
            <text x="480" y="38" fill={!isLeftAnode ? '#f87171' : '#34d399'} fontSize="9.5" fontWeight="bold" textAnchor="middle">
              {!isLeftAnode ? 'ANODE' : 'CATHODE'}
            </text>
          </g>

          {/* DISSOLVING / DEPOSITING ION ANIMATIONS IN SOLUTION */}
          {isCircuitActive && (
            <>
              {/* Anode Ions: metal atoms dissolving into solution */}
              {/* Left is Anode container: x=55..215, y=115..247 */}
              <g id="dissolving-ions">
                <circle cx={isLeftAnode ? 120 : 480} cy={160 + (tick % 3) * 15} r="5" fill={anode.ionColor} opacity={0.8} />
                <path d={isLeftAnode ? "M 120,165 Q 110,180 100,195" : "M 480,165 Q 470,180 460,195"} fill="none" stroke={anode.ionColor} strokeWidth="1" strokeDasharray="2 2" />
                <text x={isLeftAnode ? 100 : 460} y="205" fill={anode.ionColor} fontSize="9" fontWeight="bold" fontFamily="monospace">
                  {anode.symbol}²⁺
                </text>
                <text x={isLeftAnode ? 130 : 495} y={150 + (tick % 2) * 20} fill="#62758d" fontSize="6.5" fontWeight="bold">⚙️ Oxi hóa</text>
              </g>

              {/* Cathode Ions: solution ions migrating towards cathode plate to gain valence */}
              {/* Cathode: Left or Right */}
              <g id="depositing-ions">
                <circle cx={isLeftAnode ? 430 - (tick % 3) * 12 : 170 + (tick % 3) * 12} cy="190" r="5.5" fill={cathode.ionColor} className="animate-pulse" />
                <path d={isLeftAnode ? "M 410,190 L 460,190" : "M 190,190 L 140,190"} fill="none" stroke="#60a5fa" strokeWidth="1" strokeDasharray="3 3" />
                <text x={isLeftAnode ? 405 : 195} y="185" fill={cathode.ionColor} fontSize="9.5" fontWeight="black" fontFamily="monospace">
                  {cathode.symbol}{cathode.valency === 1 ? '⁺' : '²⁺'}
                </text>
                <text x={isLeftAnode ? 440 : 140} y="225" fill="#34d399" fontSize="6.5" fontWeight="bold">✨ Nhận e- (Khử)</text>
              </g>
            </>
          )}

          {/* Liquid beaker background ion text purely as decorations */}
          <text x="80" y="230" fill={ml.ionColor} fontSize="10" opacity="0.3" fontWeight="bold">{metalLeft}{ml.valency === 1 ? '⁺' : '²⁺'}</text>
          <text x="170" y="223" fill="#f87171" fontSize="10" opacity="0.3" fontWeight="bold">SO₄²⁻</text>
          <text x="120" y="240" fill="#f87171" fontSize="10" opacity="0.2" fontWeight="bold">SO₄²⁻</text>

          <text x="410" y="230" fill={mr.ionColor} fontSize="10" opacity="0.3" fontWeight="bold">{metalRight}{mr.valency === 1 ? '⁺' : '²⁺'}</text>
          <text x="500" y="223" fill="#f87171" fontSize="10" opacity="0.3" fontWeight="bold">SO₄²⁻</text>
          <text x="450" y="240" fill="#f87171" fontSize="10" opacity="0.2" fontWeight="bold">SO₄²⁻</text>

          {/* Current Flow arrows visual labeling */}
          {isCircuitActive && (
            <g id="current-labeled-arrows">
              {/* Dòng điện chạy từ Cathode (+) sang Anode (-) ngoài dây */}
              <text x="300" y="32" fill="#34d399" fontSize="8" fontWeight="bold" textAnchor="middle" className="animate-pulse">
                DỰNG DÒNG ĐIỆN (I) {isLeftAnode ? '◀' : '▶'}
              </text>
              {/* Electron chạy từ Anode (-) sang Cathode (+) */}
              <text x="300" y="16" fill="#60a5fa" fontSize="8" fontWeight="bold" textAnchor="middle">
                DÒNG ELECTRON (e⁻) {isLeftAnode ? '▶' : '◀'}
              </text>
            </g>
          )}
        </svg>

        {/* Dynamic Chemical half-reactions text box inside simulator frame */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 px-2">
          {/* Left chemical station info */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3 text-xs">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-slate-400">Điện cực TRÁI: {metalLeft}</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                isLeftAnode ? 'bg-rose-500/10 text-rose-300' : 'bg-emerald-500/10 text-emerald-300'
              }`}>
                {isLeftAnode ? `ANODE Cực Âm (-)` : `CATHODE Cực Dương (+)`}
              </span>
            </div>
            <p className="font-mono text-slate-300 mt-1">
              Thế chuẩn: <b className="text-white">{ml.e0.toFixed(2)} V</b> (nồng độ: {concentrationLeft}M)
            </p>
            <div className="mt-2 text-slate-400 font-mono text-[11px] border-t border-slate-800 pt-1.5">
              <span className="text-amber-400 font-semibold">Phản ứng:</span>{' '}
              {isLeftAnode ? (
                <span>{metalLeft} → {metalLeft}²⁺ + 2e⁻ (Sự oxi hóa)</span>
              ) : (
                <span>{metalLeft}{ml.valency === 1 ? '⁺' : '²⁺'} + {ml.valency}e⁻ → {metalLeft} (Sự khử)</span>
              )}
            </div>
          </div>

          {/* Right chemical station info */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3 text-xs">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-slate-400">Điện cực PHẢI: {metalRight}</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                !isLeftAnode ? 'bg-rose-500/10 text-rose-300' : 'bg-emerald-500/10 text-emerald-300'
              }`}>
                {!isLeftAnode ? `ANODE Cực Âm (-)` : `CATHODE Cực Dương (+)`}
              </span>
            </div>
            <p className="font-mono text-slate-300 mt-1">
              Thế chuẩn: <b className="text-white">{mr.e0.toFixed(2)} V</b> (nồng độ: {concentrationRight}M)
            </p>
            <div className="mt-2 text-slate-400 font-mono text-[11px] border-t border-slate-800 pt-1.5">
              <span className="text-amber-400 font-semibold">Phản ứng:</span>{' '}
              {!isLeftAnode ? (
                <span>{metalRight} → {metalRight}²⁺ + 2e⁻ (Sự oxi hóa)</span>
              ) : (
                <span>{metalRight}{mr.valency === 1 ? '⁺' : '²⁺'} + {mr.valency}e⁻ → {metalRight} (Sự khử)</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Simulator speed controller and educational details */}
      <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between text-slate-400 text-xs gap-3">
        {/* Speed multiplier slider */}
        <div className="flex items-center gap-3">
          <span>Tốc độ phản ứng mô phỏng:</span>
          <div className="flex gap-1.5">
            {[1, 2, 5].map((multiplier) => (
              <button
                key={multiplier}
                onClick={() => setSpeed(multiplier)}
                className={`px-2.5 py-1 rounded-md font-mono text-xs ${
                  speed === multiplier
                    ? 'bg-indigo-600 text-white font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {multiplier}x
              </button>
            ))}
          </div>
        </div>

        {/* Interactive explanation summary box */}
        <div className="text-right flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>
            {isCircuitActive
              ? `Electron di chuyển từ cực âm ${anode.symbol} sang cực dương ${cathode.symbol}.`
              : 'Nối mạch để quan sát chiều dịch chuyển electron.'}
          </span>
        </div>
      </div>
    </div>
  );
};
