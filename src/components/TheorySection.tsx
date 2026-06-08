/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Sparkles, Award, Zap, HelpCircle } from 'lucide-react';

interface TheoryTab {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export const TheorySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('electrode');

  const tabs: TheoryTab[] = [
    {
      id: 'electrode',
      title: 'Thế Điện Cực Chuẩn',
      icon: <Award className="w-4 h-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800">1. Thế điện cực chuẩn của kim loại là gì?</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Thế điện cực chuẩn của một cặp oxi hóa – khử ký hiệu là <code className="bg-slate-100 text-rose-600 font-bold px-1 py-0.2 rounded">Eº(Mⁿ⁺/M)</code> là hiệu điện thế tiêu chuẩn giữa điện cực kim loại M nhúng trong dung dịch muối của nó có nồng độ cation <strong className="text-slate-800 font-semibold">1 M</strong> ở nhiệt độ <strong className="text-slate-800 font-semibold">25ºC (298 K)</strong> và áp suất hiđrô chuẩn <strong className="text-slate-800 font-semibold">1 bar</strong>.
          </p>
          <div className="bg-indigo-50 border border-indigo-100 p-3.5 rounded-xl text-xs space-y-2">
            <p className="font-bold text-indigo-900 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              Quy luật Thế điện cực chuẩn quan trọng học sinh cần ghi nhớ:
            </p>
            <ul className="list-disc pl-4 space-y-1.5 text-indigo-950 font-medium text-[11px]">
              <li><b>Eº càng âm:</b> Kim loại đó có tính khử càng mạnh (dễ bị oxi hóa nhất, ví dụ: Li, Na, Mg) và ion tương ứng của nó có tính oxi hóa càng yếu.</li>
              <li><b>Eº càng dương:</b> Ion kim loại đó có tính oxi hóa càng mạnh (dễ bị khử nhất, ví dụ: Ag⁺, Au³⁺) và kim loại tương ứng của nó có tính khử càng yếu.</li>
            </ul>
          </div>

          <h3 className="text-base font-bold text-slate-800 mt-4">2. Ý nghĩa & Quy tắc Alpha (α) kinh điển</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Quy tắc α xác định chiều của phản ứng oxi hóa – khử giữa hại cặp oxi hóa – khử tương ứng:
            <strong> Dạng oxi hóa cô đặc của cặp có thế điện cực lớn hơn sẽ tác dụng được với dạng khử của cặp có thế điện cực nhỏ hơn.</strong>
          </p>
          <div className="bg-slate-900 text-teal-300 font-mono p-3 rounded-lg text-xs leading-relaxed text-center">
            Cặp thế âm (Fe²⁺/Fe): Eº = -0.44 V&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Cặp thế dương (Cu²⁺/Cu): Eº = +0.34 V<br />
            <span className="text-red-400 font-bold">Fe + Cu²⁺  →  Fe²⁺ + Cu</span> (Tạo thành chữ Alpha ngược)
          </div>
        </div>
      )
    },
    {
      id: 'cell',
      title: 'Pin Điện Hóa & Hoạt Động',
      icon: <Zap className="w-4 h-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800">1. Cấu tạo của Pin Galvanic (Ví dụ Daniell)</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Một pin điện hóa Daniell tiêu chuẩn được ghép lại bởi:
          </p>
          <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1.5">
            <li>Nửa pin âm (Anode): Bản kẽm <strong className="text-slate-800">Zn</strong> nhúng trong dung dịch muối <strong className="text-slate-800">ZnSO₄</strong>. xảy ra sự oxi hóa kẽm phá hủy điện cực: <code className="bg-slate-100 text-slate-800 px-1 py-0.2 rounded font-mono">Zn → Zn²⁺ + 2e⁻</code>.</li>
            <li>Nửa pin dương (Cathode): Bản đồng <strong className="text-slate-800">Cu</strong> nhúng trong dung dịch muối <strong className="text-slate-800">CuSO₄</strong>. xảy ra sự khử ion Cu²⁺ tạo hạt đồng bám vào điện cực: <code className="bg-slate-100 text-slate-800 px-1 py-0.2 rounded font-mono">Cu²⁺ + 2e⁻ → Cu</code>.</li>
            <li>Cầu muối (Salt Bridge): Chứa dung dịch chất điện li trơ như KCl, KNO₃ giúp duy trì tính trung hòa điện ở 2 cốc và tạo liên kết ion đóng mạch.</li>
          </ul>

          <div className="bg-emerald-50 border border-emerald-150 p-3.5 rounded-xl text-xs">
            <h4 className="font-extrabold text-emerald-900 mb-1.5 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              Cách tính Suất điện động của Pin (EMF):
            </h4>
            <div className="bg-white border border-emerald-200 p-2 text-center rounded-lg font-mono text-base font-black text-emerald-800 mb-2">
              Eº_pin = Eº_Cathode(+) − Eº_Anode(−)
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Suất điện động của pin điện hóa đo ngoài mạch luôn luôn có giá trị <strong>DƯƠNG ({'>'} 0)</strong> đối với phản ứng tự phát tạo pin.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'corrosion',
      title: 'Ăn Mòn Điện Hóa Học',
      icon: <HelpCircle className="w-4 h-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800">1. Định nghĩa ăn mòn điện hóa học</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Ăn mòn điện hóa là quá trình phá hủy kim loại hoặc hợp kim do tác dụng tương hỗ điện hóa giữa vật liệu kim loại với môi trường chất điện li xung quanh, sinh ra dòng electron chuyển dịch từ Anode sang Cathode.
          </p>

          <div className="bg-amber-50 border border-amber-100 p-3.5 rounded-xl text-xs space-y-2">
            <p className="font-bold text-amber-900 flex items-center gap-1">
              <AlertTriangleIcon className="w-4 h-4 text-amber-600 shrink-0" />
              3 Điều kiện cần và đủ để xảy ra ăn mòn điện hóa:
            </p>
            <ol className="list-decimal pl-4 space-y-1 text-slate-700 text-[11px] font-medium font-sans">
              <li>Có hai điện cực khác nhau về bản chất (vật liệu điện cực: kim loại - kim loại, hoặc kim loại - phi kim như sắt và graphite trong gang/thép).</li>
              <li>Hai điện cực tiếp xúc trực tiếp hoặc gián tiếp qua dây dẫn ngoài.</li>
              <li>Cả hai điện cực đều cùng nhúng ngập trong dung dịch chất điện li (không khí ẩm, nước mưa, mồ hôi).</li>
            </ol>
          </div>

          <h3 className="text-base font-bold text-slate-800 mt-4">2. Phương pháp chống ăn mòn bằng Điện hóa (Điện cực hy sinh)</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Để bảo vệ những cấu trúc lớn bằng kim loại như vỏ tàu thủy (bằng thép) hay đường ống dẫn dầu ngầm dưới đất, người ta hàn lên vỏ thép những khối kim loại có tính khử mạnh hơn hẳn sắt như <strong className="text-indigo-600 font-bold">Kẽm (Zn) hoặc Magiê (Mg)</strong>. Các lá kẽm sẽ đóng vai trò là <strong>Anode hy sinh</strong> bị ăn mòn trước và bị phá hủy hoàn toàn, che chở cho cấu trúc thép an toàn tuyệt đối.
          </p>
        </div>
      )
    }
  ];

  const activeTabContent = tabs.find(t => t.id === activeTab)?.content;

  return (
    <div id="theory-container" className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4 border-b border-gray-105 pb-3">
        <BookOpen className="w-5 h-5 text-indigo-600" />
        <h2 className="text-lg font-extrabold text-slate-800">
          Sổ tay Kiến Thức Điện Hóa Học 12 Chuyên Sâu
        </h2>
      </div>

      {/* Tabs navigation */}
      <div className="flex gap-2 mb-4 border-b border-slate-150 pb-2 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
              }`}
            >
              {tab.icon}
              {tab.title}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div id="tab-content" className="bg-slate-50/50 rounded-xl p-4 border border-slate-100 min-h-[220px]">
        {activeTabContent}
      </div>
    </div>
  );
};

// Quick mini helper for warnings
function AlertTriangleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
