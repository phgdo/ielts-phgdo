import { PronunciationLesson } from '../types';

export const PRONUNCIATION_LESSONS: PronunciationLesson[] = [
  {
    id: 'p-basic-ipa',
    level: 'basic',
    title: 'Bảng phiên âm IPA: Nguyên âm & Phụ âm cốt lõi',
    summary: 'Phân biệt các cặp âm dễ nhầm của người Việt: /iː/ vs /ɪ/, /uː/ vs /ʊ/, /θ/ vs /ð/, và âm cuối /s/, /z/, /ed/.',
    rules: [
      {
        title: 'Nguyên âm dài vs ngắn (/iː/ vs /ɪ/)',
        detail: 'Âm /iː/ kéo dài và căng miệng (sheep, seat); âm /ɪ/ ngắn, thả lỏng (ship, sit).',
        examples: ['sheep /ʃiːp/ vs ship /ʃɪp/', 'leave /liːv/ vs live /lɪv/'],
      },
      {
        title: 'Phát âm đuôi -s / -es',
        detail: '/s/ sau âm vô thanh (p, k, t, f); /ɪz/ sau s, z, sh, ch, x, ge; /z/ sau các âm hữu thanh còn lại.',
        examples: ['books /bʊks/', 'watches /ˈwɒtʃɪz/', 'pens /penz/'],
      },
      {
        title: 'Phát âm đuôi -ed',
        detail: '/ɪd/ sau t, d; /t/ sau p, k, f, s, sh, ch; /d/ sau các âm hữu thanh còn lại.',
        examples: ['wanted /ˈwɒntɪd/', 'worked /wɜːkt/', 'played /pleɪd/'],
      },
    ],
    drills: [
      { text: 'She sells seashells by the seashore.', tip: 'Phân biệt rõ /ʃ/ (she) và /s/ (sells).' },
      { text: 'I live in a big city and leave early every morning.', tip: 'Kéo dài âm /iː/ ở "leave", đọc ngắn âm /ɪ/ ở "live, big, city".' },
      { text: 'He watched three movies and visited his friends.', tip: 'Chú ý đuôi -ed: watched /t/, visited /ɪd/.' },
    ],
    audioFolderMatch: '1. PHÁT ÂM CƠ BẢN',
  },
  {
    id: 'p-int-chunking-linking',
    level: 'intermediate',
    title: 'Chunking (Ngắt cụm) & Linking (Nối âm)',
    summary: 'Bí quyết nói tiếng Anh tự nhiên như người bản xứ bằng cách ngắt nghỉ theo cụm nghĩa và nối phụ âm cuối với nguyên âm đầu.',
    rules: [
      {
        title: 'Chunking — Ngắt nghỉ theo cụm nghĩa',
        detail: 'Không đọc từng từ rời rạc. Hãy chia câu thành các cụm ngắn (chủ ngữ / động từ / cụm giới từ) và nhấn vào từ khóa.',
        examples: ['In my opinion, / learning English / is very important / for my future career.'],
      },
      {
        title: 'Nối âm (Consonant + Vowel)',
        detail: 'Khi từ trước kết thúc bằng phụ âm và từ sau bắt đầu bằng nguyên âm, nối chúng lại mượt mà.',
        examples: ['turn_off → tur-noff', 'an_apple → a-napple', 'look_at_it → loo-ka-tit'],
      },
    ],
    drills: [
      { text: 'Turn off the light and get up early.', tip: 'Nối âm: turn_off, and_get, get_up_early.' },
      { text: 'First of all, I would like to talk about my hometown.', tip: 'Nối: First_of_all, talk_about.' },
    ],
    audioFolderMatch: '4. PHÁT ÂM TRUNG CẤP',
  },
  {
    id: 'p-adv-stress-intonation',
    level: 'advanced',
    title: 'Trọng âm câu & Ngữ điệu nâng cao',
    summary: 'Nhấn mạnh Content Words (danh, động, tính, trạng từ) và dùng ngữ điệu lên/xuống đúng chỗ để tăng điểm Pronunciation trong IELTS Speaking.',
    rules: [
      {
        title: 'Sentence Stress (Trọng âm câu)',
        detail: 'Nhấn mạnh từ mang nội dung (Content words) và đọc lướt, nhẹ các từ chức năng (Function words: a, the, in, of, to, is).',
        examples: ['I WANT to STUDY ABROAD next YEAR.'],
      },
      {
        title: 'Intonation (Ngữ điệu)',
        detail: 'Xuống giọng cuối câu trần thuật và câu hỏi Wh-. Lên giọng ở câu hỏi Yes/No hoặc khi liệt kê chưa hết.',
        examples: ['I like reading (↗), swimming (↗), and cooking (↘).', 'Where do you live? (↘)'],
      },
    ],
    drills: [
      { text: 'Although it was raining heavily, we decided to go out.', tip: 'Lên nhẹ ở cuối mệnh đề đầu (heavily ↗), xuống giọng cuối câu (out ↘).' },
      { text: 'Do you prefer studying alone or in a group?', tip: 'Lên giọng ở "alone ↗", xuống giọng ở "group ↘".' },
    ],
    audioFolderMatch: '7. PHÁT ÂM NÂNG CAO',
  },
];
