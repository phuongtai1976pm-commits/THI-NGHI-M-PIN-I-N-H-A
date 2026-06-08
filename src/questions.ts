/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuizQuestion } from './types';

export const DRILL_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    type: 'single',
    question: 'Trong pin điện hóa Daniell (Zn - Cu), phát biểu nào sau đây về vai trò của các điện cực là CHÍNH XÁC?',
    options: [
      'Điện cực Zn là cathode, xảy ra quá trình oxi hóa Zn.',
      'Điện cực Zn là anode, xảy ra quá trình oxi hóa Zn.',
      'Điện cực Cu là anode, xảy ra quá trình khử Cu2+.',
      'Điện cực Cu là cathode, xảy ra quá trình oxi hóa Cu.'
    ],
    correctAnswers: [1],
    explanation: 'Trong pin điện hóa, Anode là cực âm, nơi xảy ra quá trình oxi hóa (Zn -> Zn2+ + 2e). Cathode là cực dương, nơi xảy ra quá trình khử (Cu2+ + 2e -> Cu).'
  },
  {
    id: 2,
    type: 'single',
    question: 'Suất điện động chuẩn (Eº_pin) của pin điện hóa tạo bởi hai cặp oxi hóa - khử Zn2+/Zn (Eº = -0.76 V) và Ag+/Ag (Eº = +0.80 V) bằng bao nhiêu?',
    options: [
      '0.04 V',
      '1.56 V',
      '-1.56 V',
      '1.10 V'
    ],
    correctAnswers: [1],
    explanation: 'Suất điện động chuẩn của pin: Eº_pin = Eº_Khử_mạnh (Cathode) - Eº_Khử_yếu (Anode) = Eº(Ag+/Ag) - Eº(Zn2+/Zn) = 0.80 - (-0.76) = 1.56 V.'
  },
  {
    id: 3,
    type: 'single',
    question: 'Vai trò chủ yếu của "Cầu muối" (Salt Bridge) trong pin điện hóa galvanic là gì?',
    options: [
      'Cho phép các electron di chuyển trực tiếp từ cốc này sang cốc kia qua dung dịch.',
      'Dẫn dòng điện xoay chiều giữa hai cốc điện cực.',
      'Duy trì tính trung hòa điện cho các dung dịch ở hai nửa tế bào và khép kín mạch điện bằng cách cho phép các ion dịch chuyển.',
      'Ngăn không cho kim loại hòa tan và tăng tốc phản ứng hóa học.'
    ],
    correctAnswers: [2],
    explanation: 'Cầu muối chứa dung dịch chất điện li trơ (như KNO3). Khi pin hoạt động, ion dương của cầu muối di chuyển sang nửa pin dương và ion âm di chuyển sang nửa pin âm để trung hòa điện tích sinh ra do phản ứng điện hóa, đồng thời tạo vòng kín khép dòng điện bằng dòng ion.'
  },
  {
    id: 4,
    type: 'truth',
    question: 'Xét một pin điện hóa được cấu tạo bởi hai cặp oxi hóa - khử chuẩn là Fe2+/Fe (Eº = -0.44 V) và Cu2+/Cu (Eº = +0.34 V). Hãy đánh giá tính Đúng / Sai của các phát biểu sau:',
    truthStatements: [
      { statement: 'Kim loại Sắt (Fe) có tính khử mạnh hơn kim loại Đồng (Cu), nên Fe đóng vai trò là cực âm (Anode) của pin.', isCorrect: true },
      { statement: 'Suất điện động chuẩn của pin Fe - Cu này đo được bằng 0.10 V.', isCorrect: false }, // Should be 0.34 - (-0.44) = 0.78 V
      { statement: 'Khi pin hoạt động, khối lượng của điện cực Sắt (Fe) sẽ giảm dần, trong khi khối lượng điện cực Đồng (Cu) tăng lên.', isCorrect: true },
      { statement: 'Electron dịch chuyển qua dây dẫn ngoài theo chiều từ điện cực Đồng sang điện cực Sắt.', isCorrect: false } // electron travels from anode (Fe) to cathode (Cu)
    ],
    correctAnswers: '',
    explanation: 'Suất điện động chuẩn của pin Fe - Cu là: 0.34 - (-0.44) = 0.78 V (Phát biểu 2 sai). Fe khử mạnh hơn Cu nên đóng vai trò là Anode cực âm bị oxi hóa/ăn mòn làm giảm khối lượng, Cu là cathode nơi Cu2+ nhận electron thành Cu bám vào tăng khối lượng (Phát biểu 1 & 3 đúng). Electron di chuyển từ cực âm Anode (Fe) sang cực dương Cathode (Cu) qua ngoài mạch (Phát biểu 4 sai).'
  },
  {
    id: 5,
    type: 'truth',
    question: 'Khi nói về cặp thế điện cực chuẩn và quy luật biến đổi tính chất học phần Điện hóa học 12 chuẩn GDPT 2018, hãy đánh giá Đúng hay Sai:',
    truthStatements: [
      { statement: 'Thế điện cực chuẩn Eº của cặp oxi hóa - khử càng lớn thì dạng khử của cặp đó có tính khử càng mạnh.', isCorrect: false }, // E0 high means strong OXIDIZING power (oxidized form), weak reducing power (reduced form).
      { statement: 'Thế điện cực chuẩn Eº của Ag+/Ag lớn hơn thế điện cực chuẩn của Cu2+/Cu.', isCorrect: true }, // 0.80 > 0.34
      { statement: 'Ở điều kiện chuẩn, bột sắt có thể phản ứng tự phát với dung dịch đồng(II) sunfat để tạo thành Cu kim loại.', isCorrect: true }, // Fe + Cu2+ -> Fe2+ + Cu because E0(Fe2+/Fe) < E0(Cu2+/Cu) (alpha rule)
      { statement: 'Khi một vật làm bằng tôn (sắt tráng kẽm) bị xây xát lộ sắt ra ngoài không khí ẩm, sắt sẽ bị ăn mòn trước kẽm.', isCorrect: false } // kẽm bảo vệ sắt do Zn hoạt động hơn (ăn mòn điện hóa, Zn đóng vai trò Anode bị ăn mòn trước)
    ],
    correctAnswers: '',
    explanation: 'Thế điện cực chuẩn Eº càng lớn thì tính oxi hóa của dạng oxi hóa càng mạnh, còn tính khử của dạng khử càng yếu (Cơm nát - thế điện cực lớn thì khử yếu). Ag+/Ag (0.80V) > Cu2+/Cu (0.34V). Sắt tác dụng được với dung dịch Cu2+ tự phát nhờ quy tắc α. Với tôn xát lộ sắt, Zn (Eº = -0.76V) nhạy hơn Fe (Eº = -0.44V) nên kẽm là cực âm Anode bị ăn mòn điện hóa trước, bảo vệ sắt (Anode hy sinh).'
  },
  {
    id: 6,
    type: 'short',
    question: 'Nhập giá trị SUẤT ĐIỆN ĐỘNG CHUẨN (V) của cặp pin điện hóa tạo bởi điện cực Magnesium (Mg, Eº = -2.37 V) và Đồng (Cu, Eº = +0.34 V). (Nhập số thập phân, dùng dấu chấm để ngăn cách, ví dụ: 2.71)',
    correctAnswers: '2.71',
    explanation: 'Eº_pin = Eº_cathode - Eº_anode = 0.34 V - (-2.37 V) = 2.71 V.'
  },
  {
    id: 7,
    type: 'short',
    question: 'Cho dãy hoạt động hóa học/thế điện cực: Mg2+/Mg (-2.37V), Zn2+/Zn (-0.76V), Fe2+/Fe (-0.44V), Cu2+/Cu (+0.34V), Ag+/Ag (+0.80V). Điện cực kim loại nào có tính khử mạnh nhất trong số các kim loại trên? (Điền kí hiệu hóa học gồm 2 chữ cái)',
    correctAnswers: 'Mg',
    explanation: 'Thế điện cực chuẩn Eº càng nhỏ (càng âm) thì tính khử của kim loại đó càng mạnh. Trong danh sách trên, Mg có thế điện âm nhất (-2.37V) nên kim loại Mg có tính khử mạnh nhất.'
  },
  {
    id: 8,
    type: 'single',
    question: 'Trong một thí nghiệm, học sinh nhúng thanh kẽm và thanh đồng vào cốc dung dịch axit sunfuric loãng H2SO4 rồi nối hai thanh bằng dây dẫn qua một điện kế. Phát biểu nào sau đây đúng về cơ chế?',
    options: [
      'Đây là một pin điện hóa có sự tham gia của cầu muối để khép kín dòng điện.',
      'Học sinh đang mô phỏng sự ĂN MÒN ĐIỆN HÓA học, trong đó thanh kẽm bị ăn mòn nhanh hơn nhiều do tạo thành các cặp pin Zn-Cu siêu nhỏ tại mặt ngoài.',
      'Sự giải phóng khí hydro (H2) chỉ xảy ra duy nhất trên bề mặt của thanh kẽm.',
      'Dòng electron sẽ di chuyển từ thanh Đồng sang thanh Kẽm qua điện kế.'
    ],
    correctAnswers: [1],
    explanation: 'Đây là hiện tượng ăn mòn điện hóa kinh điển. Khi nối Zn và Cu bằng dây dẫn trong dung dịch axit H2SO4, tạo thành pin Zn-H2SO4-Cu. Zn là Anode (cực âm) bị oxi hóa cực mạnh hòa tan (Zn -> Zn2+ + 2e), electron chạy qua dây dẫn tới thanh Cu (Cathode, cực dương). Tại điện cực Cu, ion H+ trong dung dịch nhận electron tạo bọt khí H2 bay lên (khí H2 thoát ra chủ yếu ở thanh đồng Cu). Thanh kẽm bị ăn mòn điện hóa rất nhanh.'
  }
];
