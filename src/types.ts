/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MetalType = 'Mg' | 'Zn' | 'Fe' | 'Pb' | 'Cu' | 'Ag';

export interface MetalData {
  symbol: MetalType;
  name: string;
  latinName: string;
  e0: number; // Standard reduction potential (V)
  valency: number; // typical ion valency (e.g. Mg2+, Ag+)
  color: string; // Hex color for the electrode plate
  ionColor: string; // Hex color for the ion representation
  solutionColor: string; // Tailwind class or color for the electrolyte solution
  crystalStructure: string; // for educational facts
  molarMass: number; // g/mol
}

export const METAL_REGISTRY: Record<MetalType, MetalData> = {
  Mg: {
    symbol: 'Mg',
    name: 'Magnesium (Magiê)',
    latinName: 'Magnesium',
    e0: -2.37,
    valency: 2,
    color: '#D1D5DB', // light silver gray
    ionColor: '#9CA3AF',
    solutionColor: 'rgba(239, 246, 255, 0.4)', // almost clear light blue/gray
    crystalStructure: 'Lục giác xếp chặt (HCP)',
    molarMass: 24.3
  },
  Zn: {
    symbol: 'Zn',
    name: 'Kẽm',
    latinName: 'Zinc',
    e0: -0.76,
    valency: 2,
    color: '#9CA3AF', // slate gray
    ionColor: '#6B7280',
    solutionColor: 'rgba(243, 244, 246, 0.4)', // clear
    crystalStructure: 'Lục giác xếp chặt lệch (HCP)',
    molarMass: 65.4
  },
  Fe: {
    symbol: 'Fe',
    name: 'Sắt',
    latinName: 'Iron',
    e0: -0.44,
    valency: 2,
    color: '#858E96', // dark steel gray
    ionColor: '#B45309', // yellowish brown for Fe2+/Fe3+ mix
    solutionColor: 'rgba(254, 243, 199, 0.4)', // light yellow-greenish tint
    crystalStructure: 'Lập phương tâm khối (BCC)',
    molarMass: 55.8
  },
  Pb: {
    symbol: 'Pb',
    name: 'Chì',
    latinName: 'Lead',
    e0: -0.13,
    valency: 2,
    color: '#4B5563', // dull dark gray
    ionColor: '#374151',
    solutionColor: 'rgba(249, 250, 251, 0.4)', // clear
    crystalStructure: 'Lập phương tâm diện (FCC)',
    molarMass: 207.2
  },
  Cu: {
    symbol: 'Cu',
    name: 'Đồng',
    latinName: 'Copper',
    e0: 0.34,
    valency: 2,
    color: '#D97706', // reddish orange
    ionColor: '#3B82F6', // classic copper blue (Cu2+)
    solutionColor: 'rgba(191, 219, 254, 0.7)', // bright copper blue
    crystalStructure: 'Lập phương tâm diện (FCC)',
    molarMass: 63.5
  },
  Ag: {
    symbol: 'Ag',
    name: 'Bạc',
    latinName: 'Silver',
    e0: 0.80,
    valency: 1,
    color: '#E5E7EB', // bright white silver
    ionColor: '#D1D5DB',
    solutionColor: 'rgba(243, 244, 246, 0.4)', // clear
    crystalStructure: 'Lập phương tâm diện (FCC)',
    molarMass: 107.9
  }
};

export interface ElectrodeConfig {
  metal: MetalType;
  concentration: number; // in M (mol/L)
}

export type SaltBridgeType = 'KNO3' | 'NaCl' | 'Agar-KCI' | 'None';

export interface QuizQuestion {
  id: number;
  type: 'single' | 'multiselect' | 'truth' | 'short';
  question: string;
  options?: string[]; // for single and multiselect
  truthStatements?: { statement: string; isCorrect: boolean }[]; // for truth type
  correctAnswers: number[] | string; // single/multiselect: indices; short: string value
  explanation: string;
}

export interface PresetCell {
  id: string;
  name: string;
  description: string;
  metalLeft: MetalType;
  concentrationLeft: number;
  metalRight: MetalType;
  concentrationRight: number;
  saltBridge: SaltBridgeType;
}

export const PRESET_CELLS: PresetCell[] = [
  {
    id: 'daniell',
    name: 'Pin Galvanic Daniell經典 (Zn - Cu)',
    description: 'Pin điện hóa kinh điển gồm điện cực kẽm nhúng trong dung dịch muối kẽm và điện cực đồng nhúng trong dung dịch muối đồng(II). Suất điện động lý thuyết là 1.10V.',
    metalLeft: 'Zn',
    concentrationLeft: 1.0,
    metalRight: 'Cu',
    concentrationRight: 1.0,
    saltBridge: 'KNO3',
  },
  {
    id: 'mg_cu',
    name: 'Pin Hiệu Điện Thế Cao (Mg - Cu)',
    description: 'Cặp điện cực có chênh lệch thế oxi hóa - khử chuẩn lớn, sinh ra suất điện động lên tới 2.71V ở điều kiện tiêu chuẩn, dễ dàng làm sáng rực bóng đèn.',
    metalLeft: 'Mg',
    concentrationLeft: 1.0,
    metalRight: 'Cu',
    concentrationRight: 1.0,
    saltBridge: 'KNO3',
  },
  {
    id: 'zn_ag',
    name: 'Pin Kẽm - Bạc cực nhạy (Zn - Ag)',
    description: 'Pin gồm cực Zn và cực Ag. Phản ứng xảy ra mãnh liệt: tỷ lệ ion Ag+ bị khử rất nhanh. Suất điện động tiêu chuẩn là 1.56V.',
    metalLeft: 'Zn',
    concentrationLeft: 1.0,
    metalRight: 'Ag',
    concentrationRight: 1.0,
    saltBridge: 'KNO3',
  },
  {
    id: 'fe_cu',
    name: 'Pin Sắt - Đồng thực tế (Fe - Cu)',
    description: 'Ví dụ tiêu biểu cho hiện tượng ăn mòn điện hóa khi sắt tiếp xúc với đồng ngoài không khí ẩm. Điện cực sắt đóng vai trò cực âm (Anode) và bị ăn mòn trước.',
    metalLeft: 'Fe',
    concentrationLeft: 1.0,
    metalRight: 'Cu',
    concentrationRight: 1.0,
    saltBridge: 'KNO3',
  }
];
