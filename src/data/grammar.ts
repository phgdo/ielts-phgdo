import { GrammarLesson } from '../types';

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: 'g-basic-pos',
    level: 'basic',
    title: 'Từ loại, Danh từ & Lượng từ',
    subtitle: 'Ngữ pháp Cơ bản • Bài 1–4',
    summary: 'Nhận diện nhanh vị trí Danh từ (N), Động từ (V), Tính từ (Adj), Trạng từ (Adv) và cách dùng lượng từ đếm được / không đếm được.',
    formulas: [
      { label: 'Cụm danh từ chuẩn', formula: 'Determiner + (Adv) + (Adj) + Noun', note: 'VD: a very beautiful house' },
      { label: 'Danh từ đếm được số nhiều', formula: 'many / a few / several + N(s/es)', note: 'many books, a few students' },
      { label: 'Danh từ không đếm được', formula: 'much / a little / a great deal of + N(không đếm được)', note: 'much water, a little advice' },
      { label: 'Dùng chung cả hai', formula: 'a lot of / lots of / some / any + N', note: 'some water / some apples' },
    ],
    usages: [
      'Tính từ đứng trước Danh từ hoặc sau động từ nối (be, look, seem, feel, become).',
      'Trạng từ bổ nghĩa cho Động từ thường, Tính từ, hoặc cả câu (thường có đuôi -ly).',
      'Danh từ không đếm được (information, advice, furniture, equipment, money) KHÔNG bao giờ thêm s/es và luôn đi với động từ số ít.',
    ],
    examples: [
      { en: 'She gave me some useful advice.', vi: 'Cô ấy đã cho tôi vài lời khuyên hữu ích. (advice không đếm được)' },
      { en: 'He speaks English very fluently.', vi: 'Anh ấy nói tiếng Anh rất trôi chảy. (fluently bổ nghĩa cho speaks)' },
    ],
    commonMistakes: [
      { wrong: 'many informations / an advice', right: 'much information / a piece of advice', why: 'Information và advice là danh từ không đếm được.' },
      { wrong: 'She is a beauty girl.', right: 'She is a beautiful girl.', why: 'Trước danh từ girl phải dùng tính từ beautiful, không dùng danh từ beauty.' },
    ],
    quiz: [
      {
        id: 'q-pos-1',
        question: 'We don’t have ______ time left before the exam starts.',
        options: ['many', 'much', 'a few', 'several'],
        correctIndex: 1,
        explanation: '"time" (thời gian) là danh từ không đếm được nên dùng "much" trong câu phủ định.',
      },
      {
        id: 'q-pos-2',
        question: 'The teacher explained the lesson very ______.',
        options: ['clear', 'clarity', 'clearly', 'clearness'],
        correctIndex: 2,
        explanation: 'Cần trạng từ "clearly" để bổ nghĩa cho động từ thường "explained".',
      },
      {
        id: 'q-pos-3',
        question: 'Can you give me ______ about the IELTS course?',
        options: ['some informations', 'an information', 'some information', 'many information'],
        correctIndex: 2,
        explanation: '"information" là danh từ không đếm được, không có dạng số nhiều và không đi với "an".',
      },
    ],
  },
  {
    id: 'g-basic-present',
    level: 'basic',
    title: 'Thì Hiện tại đơn & Hiện tại tiếp diễn',
    subtitle: 'Ngữ pháp Cơ bản • Bài 5–7',
    summary: 'Phân biệt hành động lặp lại/sự thật hiển nhiên (Present Simple) với hành động đang diễn ra tại thời điểm nói (Present Continuous).',
    formulas: [
      { label: 'Hiện tại đơn (To be)', formula: 'S + am/is/are + N/Adj', note: 'Phủ định: am/is/are + not' },
      { label: 'Hiện tại đơn (V thường)', formula: 'S + V(s/es) | S + do/does + not + V0', note: 'He/She/It thêm s/es' },
      { label: 'Hiện tại tiếp diễn', formula: 'S + am/is/are + V-ing', note: 'Dấu hiệu: now, at the moment, look!' },
    ],
    usages: [
      'Hiện tại đơn: Thói quen (always, usually, often, every day), lịch trình cố định, sự thật hiển nhiên.',
      'Hiện tại tiếp diễn: Việc đang xảy ra ngay lúc nói, hoặc kế hoạch chắc chắn trong tương lai gần.',
      'Lưu ý nhóm Stative Verbs (know, like, want, believe, understand, need) thường KHÔNG chia tiếp diễn.',
    ],
    examples: [
      { en: 'Water boils at 100 degrees Celsius.', vi: 'Nước sôi ở 100 độ C. (Sự thật hiển nhiên)' },
      { en: 'Look! The bus is coming.', vi: 'Nhìn kìa! Xe buýt đang tới. (Ngay lúc nói)' },
    ],
    commonMistakes: [
      { wrong: 'I am knowing the answer now.', right: 'I know the answer now.', why: '"know" là động từ chỉ trạng thái (stative verb), không dùng V-ing.' },
      { wrong: 'She don’t like coffee.', right: 'She doesn’t like coffee.', why: 'Chủ ngữ ngôi 3 số ít (She) dùng trợ động từ does.' },
    ],
    mindmapLessonMatch: 'Lesson 2 - Thì hiện tại',
    quiz: [
      {
        id: 'q-pres-1',
        question: 'My brother ______ to work by bus every morning.',
        options: ['go', 'goes', 'is going', 'going'],
        correctIndex: 1,
        explanation: '"every morning" chỉ thói quen ở hiện tại đơn; chủ ngữ "My brother" số ít nên dùng "goes".',
      },
      {
        id: 'q-pres-2',
        question: 'Be quiet! The baby ______ in the bedroom.',
        options: ['sleeps', 'sleep', 'is sleeping', 'slept'],
        correctIndex: 2,
        explanation: '"Be quiet!" cho thấy hành động đang diễn ra ngay lúc nói → Hiện tại tiếp diễn.',
      },
    ],
  },
  {
    id: 'g-basic-past-future',
    level: 'basic',
    title: 'Thì Quá khứ đơn & Tương lai (Will / Be going to)',
    subtitle: 'Ngữ pháp Cơ bản • Bài 8–9',
    summary: 'Diễn tả sự việc đã kết thúc hoàn toàn trong quá khứ và phân biệt dự định có kế hoạch (be going to) với quyết định tức thời/dự đoán (will).',
    formulas: [
      { label: 'Quá khứ đơn', formula: 'S + V2/ed | S + did + not + V0', note: 'To be: was / were' },
      { label: 'Tương lai đơn', formula: 'S + will + V0', note: 'Quyết định tại lúc nói, lời hứa, dự đoán' },
      { label: 'Tương lai gần', formula: 'S + am/is/are + going to + V0', note: 'Kế hoạch từ trước, dự đoán có căn cứ' },
    ],
    usages: [
      'Quá khứ đơn đi với mốc thời gian đã qua: yesterday, last week, 2 years ago, in 2020.',
      'Dùng "be going to" khi có dấu hiệu rõ ràng ở hiện tại (Look at those dark clouds! It is going to rain.).',
    ],
    examples: [
      { en: 'I visited Ha Long Bay last summer.', vi: 'Tôi đã đi Vịnh Hạ Long mùa hè năm ngoái.' },
      { en: 'I forgot my wallet. Wait, I will go back and get it.', vi: 'Tôi quên ví rồi. Đợi chút tôi quay lại lấy ngay.' },
    ],
    commonMistakes: [
      { wrong: 'Did you went to school yesterday?', right: 'Did you go to school yesterday?', why: 'Sau trợ động từ Did, động từ luôn trở về nguyên mẫu (V0).' },
    ],
    mindmapLessonMatch: 'Lesson 3 - Thì quá khứ',
    quiz: [
      {
        id: 'q-pf-1',
        question: 'Where ______ you ______ your last holiday?',
        options: ['did / spend', 'did / spent', 'were / spend', 'do / spent'],
        correctIndex: 0,
        explanation: 'Câu hỏi quá khứ đơn với động từ thường: Did + S + V0.',
      },
      {
        id: 'q-pf-2',
        question: 'Look at the black clouds! It ______ rain soon.',
        options: ['will', 'is going to', 'rains', 'rained'],
        correctIndex: 1,
        explanation: 'Có bằng chứng rõ ràng ở hiện tại (mây đen) → dùng "is going to".',
      },
    ],
  },
  {
    id: 'g-basic-sentence',
    level: 'basic',
    title: 'Các mẫu câu cơ bản, V-ing & To-V',
    subtitle: 'Ngữ pháp Cơ bản • Bài 10–11',
    summary: 'Nắm vững 5 cấu trúc câu nền tảng tiếng Anh (S-V, S-V-O, S-V-C...) và cách chọn Gerund (V-ing) hay To-Infinitive (to V).',
    formulas: [
      { label: 'Theo sau bởi V-ing', formula: 'enjoy / avoid / finish / suggest / mind + V-ing', note: 'Sau giới từ (in, on, at, about, for...) luôn + V-ing' },
      { label: 'Theo sau bởi To-V', formula: 'want / decide / hope / plan / promise / agree + to V0', note: 'Chỉ mục đích: to + V0' },
      { label: 'Cấu trúc There is/are', formula: 'There + is/are + N + (place)', note: 'Giới thiệu sự tồn tại' },
    ],
    usages: [
      'Cẩn thận động từ thay đổi nghĩa: remember/forget + to V (nhớ/quên phải làm) vs + V-ing (nhớ/quên đã làm).',
      'stop + V-ing (dừng hẳn việc đang làm) vs stop + to V (dừng lại để làm việc khác).',
    ],
    examples: [
      { en: 'She enjoys listening to English podcasts.', vi: 'Cô ấy thích nghe podcast tiếng Anh.' },
      { en: 'They decided to study abroad next year.', vi: 'Họ quyết định đi du học vào năm tới.' },
    ],
    commonMistakes: [
      { wrong: 'I look forward to hear from you.', right: 'I look forward to hearing from you.', why: '"to" trong "look forward to" là giới từ nên theo sau là V-ing.' },
    ],
    quiz: [
      {
        id: 'q-sent-1',
        question: 'She is interested in ______ new languages.',
        options: ['learn', 'to learn', 'learning', 'learned'],
        correctIndex: 2,
        explanation: 'Sau giới từ "in" luôn dùng danh động từ (V-ing).',
      },
      {
        id: 'q-sent-2',
        question: 'We have decided ______ to Da Nang this weekend.',
        options: ['travel', 'traveling', 'to travel', 'traveled'],
        correctIndex: 2,
        explanation: 'Cấu trúc "decide + to V0" (quyết định làm gì).',
      },
    ],
  },
  {
    id: 'g-int-comparison',
    level: 'intermediate',
    title: 'Câu So sánh & Thì Hiện tại hoàn thành',
    subtitle: 'Ngữ pháp Trung cấp • Bài 1–4',
    summary: 'So sánh bằng, so sánh hơn/nhất (tính từ & trạng từ), so sánh kép và cách dùng Hiện tại hoàn thành (Present Perfect) cho trải nghiệm/kết quả.',
    formulas: [
      { label: 'So sánh hơn', formula: 'Adj/Adv ngắn + -er + than | more + Adj/Adv dài + than', note: 'Bất quy tắc: good→better, bad→worse' },
      { label: 'So sánh nhất', formula: 'the + Adj/Adv ngắn + -est | the most + Adj/Adv dài', note: 'VD: the most important' },
      { label: 'Hiện tại hoàn thành', formula: 'S + have/has + V3/ed', note: 'for + khoảng thời gian; since + mốc thời gian' },
    ],
    usages: [
      'Hiện tại hoàn thành diễn tả hành động bắt đầu trong quá khứ và còn tiếp tục đến hiện tại, hoặc trải nghiệm không rõ thời điểm (already, yet, ever, never, recently).',
      'Nhấn mạnh mức độ so sánh hơn bằng: much / far / a lot + more Adj / Adj-er.',
    ],
    examples: [
      { en: 'This exercise is much easier than the previous one.', vi: 'Bài tập này dễ hơn nhiều so với bài trước.' },
      { en: 'I have lived in Hanoi since 2018.', vi: 'Tôi đã sống ở Hà Nội từ năm 2018.' },
    ],
    commonMistakes: [
      { wrong: 'I have seen that movie yesterday.', right: 'I saw that movie yesterday.', why: 'Có mốc thời gian cụ thể đã qua (yesterday) → bắt buộc dùng Quá khứ đơn.' },
    ],
    mindmapLessonMatch: 'Lesson 4 - Mind map 1',
    quiz: [
      {
        id: 'q-int-1',
        question: 'She has worked at this company ______ five years.',
        options: ['since', 'for', 'during', 'ago'],
        correctIndex: 1,
        explanation: '"five years" là khoảng thời gian → dùng "for".',
      },
      {
        id: 'q-int-2',
        question: 'Health is ______ than money.',
        options: ['more important', 'importantest', 'the most important', 'as important'],
        correctIndex: 0,
        explanation: 'Có "than" và tính từ dài "important" → dùng so sánh hơn "more important".',
      },
    ],
  },
  {
    id: 'g-int-articles-modals',
    level: 'intermediate',
    title: 'Mạo từ (a/an/the), Động từ khuyết thiếu & Giới từ',
    subtitle: 'Ngữ pháp Trung cấp • Bài 5–8',
    summary: 'Quy tắc dùng a/an/the/zero article, các Modal Verbs (can, could, should, must, have to, might) và giới từ thời gian/nơi chốn (in/on/at).',
    formulas: [
      { label: 'Mạo từ xác định (the)', formula: 'the + Danh từ đã xác định / duy nhất / so sánh nhất', note: 'Không dùng the trước bữa ăn, môn học, ngôn ngữ nói chung' },
      { label: 'Modal Verbs', formula: 'S + modal + V0', note: 'must (bắt buộc chủ quan) vs have to (khách quan)' },
      { label: 'Giới từ thời gian', formula: 'at (giờ) • on (ngày/thứ) • in (tháng/năm/mùa)', note: 'at 7am, on Monday, in 2026' },
    ],
    usages: [
      'Dùng "an" trước âm nguyên âm (an hour, an umbrella), dùng "a" trước âm phụ âm (a university).',
      'should / ought to + V0 dùng để đưa lời khuyên; mustn’t (cấm đoán) khác hoàn toàn với don’t have to (không cần thiết).',
    ],
    examples: [
      { en: 'You don’t have to wear a uniform on Fridays.', vi: 'Bạn không cần mặc đồng phục vào thứ Sáu.' },
      { en: 'She bought an umbrella because it was raining.', vi: 'Cô ấy đã mua một chiếc ô vì trời đang mưa.' },
    ],
    commonMistakes: [
      { wrong: 'He is a honest man.', right: 'He is an honest man.', why: '"honest" có âm "h" câm, phát âm bắt đầu bằng nguyên âm /ɒ/ nên dùng "an".' },
    ],
    mindmapLessonMatch: 'Lesson 8 - Mind map 2',
    quiz: [
      {
        id: 'q-am-1',
        question: 'Our flight leaves ______ 6:30 a.m. ______ Sunday morning.',
        options: ['in / on', 'at / on', 'at / in', 'on / at'],
        correctIndex: 1,
        explanation: 'Dùng "at" cho giờ cụ thể (6:30 a.m.) và "on" cho ngày/buổi của ngày cụ thể (Sunday morning).',
      },
      {
        id: 'q-am-2',
        question: 'You ______ touch that wire; it is extremely dangerous!',
        options: ['don’t have to', 'mustn’t', 'needn’t', 'should'],
        correctIndex: 1,
        explanation: 'Cấm đoán vì nguy hiểm → dùng "mustn’t".',
      },
    ],
  },
  {
    id: 'g-int-passive-reported',
    level: 'intermediate',
    title: 'Câu Bị động (Passive) & Câu Tường thuật (Reported Speech)',
    subtitle: 'Ngữ pháp Trung cấp • Bài 9–10',
    summary: 'Chuyển đổi câu chủ động sang bị động qua các thì và quy tắc lùi thì, đổi đại từ/trạng từ trong câu tường thuật.',
    formulas: [
      { label: 'Cấu trúc Bị động chuẩn', formula: 'S + be (chia theo thì) + V3/ed (+ by O)', note: 'Hiện tại: am/is/are + V3 | Quá khứ: was/were + V3' },
      { label: 'Bị động với Modal', formula: 'S + modal + be + V3/ed', note: 'can be solved, should be protected' },
      { label: 'Câu tường thuật', formula: 'S + said (that) / told O + S + V (lùi 1 thì)', note: 'now→then, today→that day, tomorrow→the next day' },
    ],
    usages: [
      'Câu bị động rất quan trọng trong IELTS Writing Task 1 (mô tả quy trình) và Writing Task 2 (văn phong khách quan).',
      'Khi tường thuật chân lý hoặc động từ dẫn ở hiện tại (says), KHÔNG lùi thì.',
    ],
    examples: [
      { en: 'Air pollution can be reduced by using public transport.', vi: 'Ô nhiễm không khí có thể được giảm bằng cách dùng phương tiện công cộng.' },
      { en: 'Tom said that he was studying for the IELTS test.', vi: 'Tom nói rằng cậu ấy đang ôn thi IELTS.' },
    ],
    commonMistakes: [
      { wrong: 'The letter was wrote yesterday.', right: 'The letter was written yesterday.', why: 'Bị động dùng phân từ 2 (V3: written), không dùng V2 (wrote).' },
    ],
    mindmapLessonMatch: 'Lesson 12 - Mind map 3',
    quiz: [
      {
        id: 'q-pr-1',
        question: 'A new bridge ______ in this area next year.',
        options: ['will build', 'will be built', 'is building', 'built'],
        correctIndex: 1,
        explanation: 'Chủ ngữ "A new bridge" là vật chịu tác động → Bị động thì tương lai: "will be built".',
      },
      {
        id: 'q-pr-2',
        question: 'She told me that she ______ to Paris the previous year.',
        options: ['goes', 'went', 'had gone', 'will go'],
        correctIndex: 2,
        explanation: 'Tường thuật câu quá khứ đơn ("the previous year" = last year) lùi về Quá khứ hoàn thành (had gone).',
      },
    ],
  },
  {
    id: 'g-int-relative-cond1',
    level: 'intermediate',
    title: 'Mệnh đề quan hệ, Từ nối & Điều kiện loại 1',
    subtitle: 'Ngữ pháp Trung cấp • Bài 11–15',
    summary: 'Nối câu mượt mà bằng who/which/that/where, dùng từ nối (however, therefore, although) và câu điều kiện có thật ở hiện tại/tương lai.',
    formulas: [
      { label: 'Đại từ quan hệ', formula: 'who (người) • which (vật) • that (cả 2) • whose (sở hữu)', note: 'Không dùng "that" sau dấu phẩy (,)' },
      { label: 'Từ nối tương phản', formula: 'Although + S + V, S + V  |  Despite / In spite of + N/V-ing', note: 'Không dùng "Although ... but ..."' },
      { label: 'Điều kiện loại 1', formula: 'If + S + V(hiện tại đơn), S + will/can/may + V0', note: 'Sự việc có thể xảy ra' },
    ],
    usages: [
      'Mệnh đề quan hệ giúp nâng điểm Grammatical Range trong Speaking & Writing.',
      'Phân biệt: Because + S + V  vs  Because of + N/V-ing.',
    ],
    examples: [
      { en: 'The book which I bought yesterday is very useful.', vi: 'Cuốn sách mà tôi mua hôm qua rất hữu ích.' },
      { en: 'If we protect the environment, our future will be brighter.', vi: 'Nếu chúng ta bảo vệ môi trường, tương lai sẽ tươi sáng hơn.' },
    ],
    commonMistakes: [
      { wrong: 'Although it rained heavily, but we went out.', right: 'Although it rained heavily, we went out.', why: 'Trong một câu chỉ dùng Although HOẶC but, không dùng cả hai.' },
    ],
    mindmapLessonMatch: 'Lesson 15 - Mind map 4',
    quiz: [
      {
        id: 'q-rc-1',
        question: '______ the heavy traffic, he arrived at the meeting on time.',
        options: ['Although', 'Even though', 'Despite', 'Because'],
        correctIndex: 2,
        explanation: '"the heavy traffic" là cụm danh từ nên dùng "Despite" (hoặc In spite of).',
      },
      {
        id: 'q-rc-2',
        question: 'The woman ______ lives next door is an English teacher.',
        options: ['which', 'who', 'whom', 'whose'],
        correctIndex: 1,
        explanation: 'Thay thế cho danh từ chỉ người đóng vai trò chủ ngữ → dùng "who".',
      },
    ],
  },
  {
    id: 'g-adv-perfect-cont',
    level: 'advanced',
    title: 'Các thì Hoàn thành tiếp diễn & Tương lai hoàn thành',
    subtitle: 'Ngữ pháp Nâng cao • Bài 1–4',
    summary: 'Nhấn mạnh tính liên tục của hành động (HTHT Tiếp diễn, QKHT Tiếp diễn) và hành động hoàn tất trước một mốc tương lai.',
    formulas: [
      { label: 'HTHT Tiếp diễn', formula: 'S + have/has + been + V-ing', note: 'Nhấn mạnh quá trình kéo dài đến hiện tại' },
      { label: 'QKHT Tiếp diễn', formula: 'S + had + been + V-ing', note: 'Xảy ra liên tục trước 1 mốc quá khứ' },
      { label: 'Tương lai hoàn thành', formula: 'S + will + have + V3/ed', note: 'Dấu hiệu: by + mốc tương lai (by 2030, by next week)' },
    ],
    usages: [
      'HTHT đơn nhấn mạnh KẾT QUẢ (I have read 3 books); HTHT tiếp diễn nhấn mạnh THỜI LƯỢNG/QUÁ TRÌNH (I have been reading for 2 hours).',
      'Tương lai hoàn thành thường dùng trong IELTS Writing Task 1 khi có biểu đồ dự báo tương lai (By 2030, the population will have reached...).',
    ],
    examples: [
      { en: 'By the end of this year, I will have completed the foundation course.', vi: 'Đến cuối năm nay, tôi sẽ hoàn thành xong khóa nền tảng.' },
      { en: 'She is tired because she has been studying all morning.', vi: 'Cô ấy mệt vì đã học liên tục suốt cả buổi sáng.' },
    ],
    commonMistakes: [
      { wrong: 'By 2030, the city will build 5 new bridges.', right: 'By 2030, the city will have built 5 new bridges.', why: 'Có "By + mốc thời gian tương lai" nhấn mạnh hoàn tất trước mốc đó → dùng Tương lai hoàn thành.' },
    ],
    mindmapLessonMatch: 'Lesson 4_ Mind maps 1',
    quiz: [
      {
        id: 'q-apc-1',
        question: 'By next month, they ______ in this house for ten years.',
        options: ['will live', 'will be living', 'will have lived', 'have lived'],
        correctIndex: 2,
        explanation: 'Dấu hiệu "By next month" → Tương lai hoàn thành "will have lived".',
      },
    ],
  },
  {
    id: 'g-adv-conditionals',
    level: 'advanced',
    title: 'Câu Điều kiện Loại 2, 3 & Biến thể nâng cao',
    subtitle: 'Ngữ pháp Nâng cao • Bài 5–8',
    summary: 'Diễn tả giả định trái thực tế hiện tại (Loại 2), trái thực tế quá khứ (Loại 3), Unless và đảo ngữ điều kiện.',
    formulas: [
      { label: 'Điều kiện loại 2', formula: 'If + S + V2/ed (were), S + would/could + V0', note: 'Trái với hiện tại' },
      { label: 'Điều kiện loại 3', formula: 'If + S + had + V3/ed, S + would/could + have + V3/ed', note: 'Trái với quá khứ' },
      { label: 'Unless = If ... not', formula: 'Unless + S + V (khẳng định), ...', note: 'Trừ phi / Nếu không' },
    ],
    usages: [
      'Trong văn viết trang trọng (Writing Task 2), dùng "were" cho tất cả các ngôi ở điều kiện loại 2 (If I were...).',
      'Đảo ngữ loại 2: Were + S + to V0, ...; Đảo ngữ loại 3: Had + S + V3/ed, ...',
    ],
    examples: [
      { en: 'If governments invested more in public transport, traffic congestion would decrease.', vi: 'Nếu chính phủ đầu tư nhiều hơn vào giao thông công cộng, tắc nghẽn sẽ giảm.' },
      { en: 'If I had known about the traffic jam, I would have left earlier.', vi: 'Nếu tôi biết trước có tắc đường, tôi đã đi sớm hơn rồi.' },
    ],
    commonMistakes: [
      { wrong: 'If I would have time, I would help you.', right: 'If I had time, I would help you.', why: 'Mệnh đề If KHÔNG bao giờ chứa "would".' },
    ],
    mindmapLessonMatch: 'Lesson 8_ Mind maps 2',
    quiz: [
      {
        id: 'q-ac-1',
        question: 'If she ______ harder last semester, she would have passed the test.',
        options: ['studied', 'had studied', 'studies', 'would study'],
        correctIndex: 1,
        explanation: 'Vế chính là "would have passed" (loại 3) → vế If dùng Quá khứ hoàn thành "had studied".',
      },
    ],
  },
  {
    id: 'g-adv-clauses',
    level: 'advanced',
    title: 'Mệnh đề Danh từ, Hòa hợp Chủ - Vị & Lỗi viết câu',
    subtitle: 'Ngữ pháp Nâng cao • Bài 10–18',
    summary: 'Tránh các lỗi mất điểm nặng nhất trong IELTS Writing: sai hòa hợp Chủ - Vị, lỗi câu cụt (Fragment), lỗi nối câu sai (Run-on/Comma Splice).',
    formulas: [
      { label: 'Mệnh đề danh từ', formula: 'What / That / Whether + S + V + V(số ít)', note: 'What you say is true.' },
      { label: 'Hòa hợp Chủ - Vị', formula: 'The number of + N(nhiều) + V(ít)  |  A number of + N(nhiều) + V(nhiều)', note: 'Each/Every + N + V(ít)' },
      { label: 'Sửa lỗi Comma Splice', formula: 'S1 + V1, S2 + V2 (SAI) → Dùng dấu chấm (.) hoặc "; however," hoặc liên từ', note: 'Lỗi phổ biến nhất của người mới viết' },
    ],
    usages: [
      'Khi chủ ngữ có cụm giới từ ở giữa (The quality of these products IS high), động từ chia theo danh từ chính phía trước (quality).',
      'Tránh viết câu thiếu động từ chính (Fragment) khi dùng Because/Although ở đầu câu.',
    ],
    examples: [
      { en: 'The number of students learning IELTS has increased.', vi: 'Số lượng học viên học IELTS đã tăng lên. (has chia theo The number)' },
      { en: 'That regular exercise improves mental health is undeniable.', vi: 'Việc tập thể dục đều đặn cải thiện sức khỏe tinh thần là không thể phủ nhận.' },
    ],
    commonMistakes: [
      { wrong: 'I like learning English, it helps my career.', right: 'I like learning English because it helps my career.', why: 'Hai mệnh đề độc lập không thể chỉ nối bằng dấu phẩy (Comma Splice).' },
    ],
    mindmapLessonMatch: 'Lesson 18_ Mind maps 5',
    quiz: [
      {
        id: 'q-acl-1',
        question: 'The percentage of people using smartphones ______ risen sharply.',
        options: ['have', 'has', 'are', 'were'],
        correctIndex: 1,
        explanation: 'Chủ ngữ chính là "The percentage" (số ít) → động từ chia "has".',
      },
      {
        id: 'q-acl-2',
        question: 'Chọn câu KHÔNG mắc lỗi ngữ pháp:',
        options: [
          'Although he was tired. He finished his homework.',
          'He was tired, he finished his homework.',
          'Although he was tired, he finished his homework.',
          'Because he was tired, so he went to bed early.',
        ],
        correctIndex: 2,
        explanation: 'Câu A bị lỗi câu cụt (Fragment), B bị lỗi Comma Splice, D thừa "so" khi đã có "Because".',
      },
    ],
  },
];
