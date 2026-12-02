import { RoadmapStage } from '../types';

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'stage-basic',
    level: 'basic',
    title: 'Chặng 1: Nền tảng Cơ bản (Mất gốc)',
    targetBand: '0 → 2.5',
    days: 'Ngày 1 – 24',
    description: 'Làm chủ bảng phiên âm IPA, từ loại cốt lõi, 5 thì cơ bản nhất và từ vựng đời sống hàng ngày.',
    milestones: [
      { id: 'm-1', dayRange: 'Ngày 1–4', title: 'Bảng IPA (Nguyên âm & Phụ âm) + Từ loại & Danh từ', tab: 'speaking' },
      { id: 'm-2', dayRange: 'Ngày 5–8', title: 'Động từ To Be, Đại từ, Tính từ & Trạng từ', tab: 'grammar', itemId: 'g-basic-pos' },
      { id: 'm-3', dayRange: 'Ngày 9–12', title: 'Thì Hiện tại đơn & Hiện tại tiếp diễn + Gia đình', tab: 'grammar', itemId: 'g-basic-present' },
      { id: 'm-4', dayRange: 'Ngày 13–16', title: 'Thì Quá khứ đơn & Tương lai đơn/gần + Du lịch', tab: 'grammar', itemId: 'g-basic-past-future' },
      { id: 'm-5', dayRange: 'Ngày 17–20', title: 'Trật tự từ, There/It, Danh động từ (V-ing) & To-V', tab: 'grammar', itemId: 'g-basic-sentence' },
      { id: 'm-6', dayRange: 'Ngày 21–24', title: 'Nghe chép chính tả Bài 1–5 + Mini Test Cơ bản', tab: 'listening' },
    ],
  },
  {
    id: 'stage-intermediate',
    level: 'intermediate',
    title: 'Chặng 2: Nền tảng Trung cấp',
    targetBand: '2.5 → 3.5',
    days: 'Ngày 25 – 52',
    description: 'Mở rộng câu phức (Bị động, Tường thuật, Mệnh đề quan hệ), luyện Chunking – Nối âm và đọc/viết đoạn ngắn.',
    milestones: [
      { id: 'm-7', dayRange: 'Ngày 25–30', title: 'Câu so sánh, Hiện tại hoàn thành & Quá khứ tiếp diễn', tab: 'grammar', itemId: 'g-int-comparison' },
      { id: 'm-8', dayRange: 'Ngày 31–36', title: 'Mạo từ a/an/the, Động từ khuyết thiếu & Giới từ', tab: 'grammar', itemId: 'g-int-articles-modals' },
      { id: 'm-9', dayRange: 'Ngày 37–42', title: 'Câu bị động & Câu tường thuật + Từ vựng Sức khỏe/Giáo dục', tab: 'grammar', itemId: 'g-int-passive-reported' },
      { id: 'm-10', dayRange: 'Ngày 43–48', title: 'Mệnh đề quan hệ, Từ nối & Câu điều kiện loại 1', tab: 'grammar', itemId: 'g-int-relative-cond1' },
      { id: 'm-11', dayRange: 'Ngày 49–52', title: 'Chunking, Nối âm, Trọng âm câu & Ngữ điệu', tab: 'speaking' },
    ],
  },
  {
    id: 'stage-advanced',
    level: 'advanced',
    title: 'Chặng 3: Nền tảng Nâng cao & Tổng ôn 4 Kỹ năng',
    targetBand: '3.5 → 4.0+',
    days: 'Ngày 53 – 100',
    description: 'Làm chủ các cấu trúc ăn điểm Writing/Speaking (Điều kiện 2-3, Mệnh đề danh từ, Hòa hợp S-V) và thực chiến 4 kỹ năng.',
    milestones: [
      { id: 'm-12', dayRange: 'Ngày 53–62', title: 'Thì hoàn thành tiếp diễn & Tương lai hoàn thành', tab: 'grammar', itemId: 'g-adv-perfect-cont' },
      { id: 'm-13', dayRange: 'Ngày 63–72', title: 'Câu điều kiện loại 2, 3 & Cấu trúc điều kiện nâng cao', tab: 'grammar', itemId: 'g-adv-conditionals' },
      { id: 'm-14', dayRange: 'Ngày 73–84', title: 'Mệnh đề danh từ, Trạng ngữ & Hòa hợp Chủ - Vị', tab: 'grammar', itemId: 'g-adv-clauses' },
      { id: 'm-15', dayRange: 'Ngày 85–92', title: 'Những lỗi phổ biến khi viết câu & Luyện Reading/Writing', tab: 'writing' },
      { id: 'm-16', dayRange: 'Ngày 93–100', title: 'Tổng ôn Nghe chép chính tả + Final Test 0–4.0', tab: 'tests' },
    ],
  },
];
