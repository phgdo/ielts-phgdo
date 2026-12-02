import { ReadingPassage, WritingTask, SpeakingCueCard } from '../types';

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'r-basic-routine',
    level: 'basic',
    title: 'A Productive Morning Routine',
    topic: 'Hoạt động hàng ngày',
    passage: [
      'Many successful people believe that a good day starts with a healthy morning routine. Instead of checking their smartphones immediately after waking up, they prefer to drink a glass of warm water and do light exercise for fifteen minutes.',
      'After exercising, having a balanced breakfast is very important. Foods like eggs, fruit, and whole-grain bread give the brain enough energy to concentrate on work or study. Finally, writing down three main goals for the day helps reduce stress and save time.',
    ],
    highlights: [
      { word: 'routine', meaning: 'thói quen hàng ngày' },
      { word: 'immediately', meaning: 'ngay lập tức' },
      { word: 'concentrate on', meaning: 'tập trung vào' },
      { word: 'reduce stress', meaning: 'giảm căng thẳng' },
    ],
    questions: [
      {
        id: 'rq-1',
        question: 'What do successful people avoid doing right after waking up?',
        options: ['Drinking warm water', 'Checking smartphones', 'Doing light exercise', 'Writing goals'],
        correctIndex: 1,
        explanation: 'Đoạn 1 ghi: "Instead of checking their smartphones immediately after waking up..."',
      },
      {
        id: 'rq-2',
        question: 'Why is a balanced breakfast important according to the passage?',
        options: [
          'It helps people sleep longer.',
          'It replaces morning exercise.',
          'It provides energy for the brain to focus.',
          'It saves money.',
        ],
        correctIndex: 2,
        explanation: 'Đoạn 2: "...give the brain enough energy to concentrate on work or study."',
      },
    ],
  },
  {
    id: 'r-int-transport',
    level: 'intermediate',
    title: 'Public Transport and Urban Life',
    topic: 'Giao thông & Môi trường',
    passage: [
      'In rapidly growing cities, traffic congestion has become one of the most serious daily problems. Millions of commuters spend hours stuck in traffic jams, which wastes both time and fuel while increasing air pollution.',
      'To solve this issue, many governments are investing heavily in public transport such as metro lines and electric buses. Although building a modern metro system is expensive at first, it offers a sustainable long-term solution. When public transport is clean, punctual, and affordable, more citizens are willing to leave their private motorbikes and cars at home.',
    ],
    highlights: [
      { word: 'traffic congestion', meaning: 'tắc nghẽn giao thông' },
      { word: 'commuters', meaning: 'người đi làm hàng ngày' },
      { word: 'sustainable', meaning: 'bền vững' },
      { word: 'punctual', meaning: 'đúng giờ' },
    ],
    questions: [
      {
        id: 'rq-3',
        question: 'According to the passage, what are TWO negative effects of traffic jams?',
        options: [
          'Higher ticket prices and noise',
          'Wasting time/fuel and increasing air pollution',
          'Fewer electric buses and bad roads',
          'Expensive metro systems',
        ],
        correctIndex: 1,
        explanation: 'Đoạn 1: "...which wastes both time and fuel while increasing air pollution."',
      },
      {
        id: 'rq-4',
        question: 'TRUE or FALSE: Building a modern metro system is cheap at the beginning.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctIndex: 1,
        explanation: 'Bài đọc nói: "Although building a modern metro system is expensive at first..." → FALSE.',
      },
    ],
  },
  {
    id: 'r-adv-remote',
    level: 'advanced',
    title: 'The Rise of Remote Work',
    topic: 'Công việc & Công nghệ',
    passage: [
      'Over the past decade, advancements in digital technology have transformed how companies operate. Remote work, once considered a rare privilege, has now become a standard option across many industries.',
      'Employees who work from home often report higher job satisfaction because they eliminate daily commuting and enjoy flexible schedules. However, managers point out that prolonged remote work may weaken team cohesion and make it harder to mentor new staff. As a result, many organizations are adopting a hybrid model that combines in-office collaboration with the freedom of working remotely.',
    ],
    highlights: [
      { word: 'privilege', meaning: 'đặc quyền' },
      { word: 'eliminate', meaning: 'loại bỏ' },
      { word: 'team cohesion', meaning: 'sự gắn kết nhóm' },
      { word: 'hybrid model', meaning: 'mô hình kết hợp (online + offline)' },
    ],
    questions: [
      {
        id: 'rq-5',
        question: 'Why do remote employees often feel more satisfied with their jobs?',
        options: [
          'They receive higher salaries automatically.',
          'They avoid commuting and have flexible schedules.',
          'They never have to talk to managers.',
          'They work fewer hours every week.',
        ],
        correctIndex: 1,
        explanation: 'Đoạn 2: "...because they eliminate daily commuting and enjoy flexible schedules."',
      },
      {
        id: 'rq-6',
        question: 'What challenge of remote work is mentioned by managers?',
        options: [
          'Higher electricity bills for the office',
          'Weaker team cohesion and difficulty mentoring new staff',
          'Lack of internet access',
          'Employees changing jobs too often',
        ],
        correctIndex: 1,
        explanation: 'Đoạn 2: "...may weaken team cohesion and make it harder to mentor new staff."',
      },
    ],
  },
];

export const WRITING_TASKS: WritingTask[] = [
  {
    id: 'w-basic-daily',
    level: 'basic',
    title: 'Viết đoạn văn ngắn: Thói quen buổi sáng (Hiện tại đơn)',
    type: 'paragraph',
    grammarFocus: 'Thì Hiện tại đơn + Trạng từ chỉ tần suất (always, usually, often)',
    prompt: 'Viết 4–5 câu mô tả thói quen buổi sáng của bạn để bắt đầu một ngày học tập hiệu quả.',
    usefulStructures: [
      'I usually wake up at ... a.m.',
      'First, I ... and then I ...',
      'After breakfast, I spend ... minutes + V-ing.',
      'This routine helps me feel ...',
    ],
    modelAnswer:
      'I usually wake up at 6:30 a.m. on weekdays. First, I drink a glass of water and do light stretching for ten minutes. After that, I have a healthy breakfast with eggs and fruit. Before going to work, I spend twenty minutes reviewing English vocabulary. This simple routine helps me feel energetic and focused all day.',
    rubric: [
      'Chia đúng thì Hiện tại đơn (chú ý ngôi thứ 3 nếu kể về người khác).',
      'Có dùng ít nhất 2 từ nối trình tự (First, After that, Finally).',
      'Không mắc lỗi thiếu chủ ngữ hoặc lỗi dấu phẩy nối 2 câu (Comma Splice).',
    ],
  },
  {
    id: 'w-int-compare',
    level: 'intermediate',
    title: 'Ghép câu & Viết đoạn: Giao thông công cộng vs Xe cá nhân',
    type: 'paragraph',
    grammarFocus: 'Câu So sánh + Từ nối tương phản (Although / Despite) + Điều kiện loại 1',
    prompt: 'Viết 5–6 câu nêu lợi ích của việc dùng phương tiện công cộng thay cho xe máy/ô tô cá nhân.',
    usefulStructures: [
      'Although private vehicles are convenient, ...',
      'Public transport is much + Adj-er / more Adj + than ...',
      'If more citizens use buses and trains, ... will ...',
    ],
    modelAnswer:
      'Although private motorbikes are convenient for short trips, they cause serious air pollution in big cities. Using public transport is much more environmentally friendly than driving alone. For example, one bus can carry dozens of passengers and reduce traffic congestion significantly. If the government improves the quality of buses and metro lines, more people will choose them every day.',
    rubric: [
      'Sử dụng đúng cấu trúc Although + S + V (không thêm "but").',
      'Có ít nhất 1 câu so sánh hơn chính xác.',
      'Có 1 câu điều kiện loại 1 (If + HTĐ, S + will + V0).',
    ],
  },
  {
    id: 'w-adv-opinion',
    level: 'advanced',
    title: 'IELTS Writing Task 2 Mini-Body: Công nghệ & Giáo dục',
    type: 'task2',
    grammarFocus: 'Mệnh đề quan hệ + Bị động + Tránh lỗi Comma Splice',
    prompt: 'Viết 1 đoạn thân bài (6–8 câu) đồng ý rằng công nghệ giúp việc tự học tiếng Anh hiệu quả hơn.',
    usefulStructures: [
      'There is no doubt that ...',
      'Learners who + V ... can easily ...',
      'Furthermore, complex grammar rules can be summarized into ...',
    ],
    modelAnswer:
      'There is no doubt that digital technology has made self-studying English much more effective. Learners who have busy schedules can access condensed lessons and audio drills anytime on their devices. Furthermore, complex grammar rules can be summarized into visual mind maps, which helps students remember information faster. As a result, technology not only saves valuable time but also encourages independent learning.',
    rubric: [
      'Có câu chủ đề (Topic sentence) rõ ràng ngay đầu đoạn.',
      'Dùng đúng Mệnh đề quan hệ (who / which) và ít nhất 1 câu Bị động.',
      'Từ vựng học thuật chính xác (condensed, visual, independent learning).',
    ],
  },
];

export const SPEAKING_CARDS: SpeakingCueCard[] = [
  {
    id: 's-p1-hometown',
    level: 'basic',
    part: 'Part 1',
    topic: 'Hometown & Daily Life (Quê hương & Đời sống)',
    questions: [
      'Where are you from?',
      'What do you like most about your hometown?',
      'Is it a good place for young people to live?',
    ],
    usefulVocab: ['famous for', 'friendly people', 'convenient', 'street food', 'crowded'],
    sampleAnswer:
      'I come from a lively city in Vietnam. What I like most about my hometown is the delicious street food and the friendly local people. Even though the streets can be a bit crowded during rush hour, it is very convenient for young people because there are many cafes, parks, and study spaces.',
  },
  {
    id: 's-p1-study',
    level: 'intermediate',
    part: 'Part 1',
    topic: 'Learning English & Technology',
    questions: [
      'How long have you been learning English?',
      'Do you prefer studying alone or with friends?',
      'How does technology help you learn English?',
    ],
    usefulVocab: ['concentrate on', 'flashcards', 'flexible schedule', 'pronunciation', 'listening skills'],
    sampleAnswer:
      'I have been learning English seriously for a few months to prepare for IELTS. Personally, I prefer studying alone because I can concentrate better and follow my own pace. Technology helps me a lot—for instance, I use web flashcards and dictation audio every evening to improve my vocabulary and listening skills.',
  },
  {
    id: 's-p2-routine',
    level: 'advanced',
    part: 'Part 2',
    topic: 'Describe a healthy habit you have developed',
    questions: [
      'What the habit is',
      'When you started it',
      'How you maintain it every day',
      'And explain why it is important to you',
    ],
    usefulVocab: ['balanced diet', 'mental health', 'stay motivated', 'reduce stress', 'sustainable'],
    sampleAnswer:
      'I would like to talk about my habit of jogging for twenty minutes every morning. I started this habit about six months ago when I realized I was sitting in front of my computer for too long. To stay motivated, I prepare my running shoes the night before and listen to English podcasts while jogging. This habit is extremely important to me because it not only boosts my physical health but also clears my mind and reduces stress before a busy day.',
  },
];
