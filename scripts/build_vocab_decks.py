import json
import re
from pathlib import Path

CORPUS_PATH = Path(r"c:\Users\phg\Desktop\IELTS\public\data\full_corpus.json")
OUT_PATH = Path(r"c:\Users\phg\Desktop\IELTS\src\data\vocab_generated.json")

PAT_FULL = re.compile(r'^([A-Za-z][A-Za-z\s\-\']+?)\s*\(([^)]+)\)\s*(/[^/]+/)?\s*[:\-–]\s*(.+)$')
PAT_ARROW = re.compile(r'^(.+?)\s*=>\s*(?:\d+\s*)?(.+)$')
VI_CHARS = set('àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬĐÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴ')


def has_vi(s: str) -> bool:
    return any(c in VI_CHARS for c in s)


def is_clean_en(s: str) -> bool:
    return bool(re.match(r'^[A-Za-z][A-Za-z\s\-\'/,().]{0,45}$', s)) and not has_vi(s)

# Curated core word lists for lessons whose PDFs/DOCX only had matching tables or fill-in-blanks
CURATED_SUPPLEMENT = {
    "1. Lesson 1- Mở đầu": [
        ("nationality", "/ˌnæʃ.ənˈæl.ə.ti/", "n", "quốc tịch", "What is your nationality?"),
        ("popular", "/ˈpɒp.jə.lər/", "adj", "phổ biến, được ưa chuộng", "Football is very popular in Vietnam."),
        ("famous", "/ˈfeɪ.məs/", "adj", "nổi tiếng", "Hanoi is famous for its street food."),
        ("terrible", "/ˈter.ə.bəl/", "adj", "tồi tệ, kinh khủng", "The weather was terrible yesterday."),
        ("clever", "/ˈklev.ər/", "adj", "thông minh", "That is a clever idea."),
        ("unlucky", "/ʌnˈlʌk.i/", "adj", "không may mắn", "He was unlucky to lose the match."),
        ("lazy", "/ˈleɪ.zi/", "adj", "lười biếng", "Don’t be lazy if you want to pass IELTS."),
        ("special", "/ˈspeʃ.əl/", "adj", "đặc biệt", "Today is a special occasion."),
    ],
    "2. Lesson 2 - thế giới tự nhiên": [
        ("environment", "/ɪnˈvaɪ.rən.mənt/", "n", "môi trường", "We must protect the natural environment."),
        ("weather", "/ˈweð.ər/", "n", "thời tiết", "The weather is sunny and warm today."),
        ("mountain", "/ˈmaʊn.tɪn/", "n", "núi", "We climbed a high mountain last summer."),
        ("ocean", "/ˈəʊ.ʃən/", "n", "đại dương", "Plastic waste harms creatures in the ocean."),
        ("forest", "/ˈfɒr.ɪst/", "n", "rừng", "Tropical forests are home to many animals."),
        ("wildlife", "/ˈwaɪld.laɪf/", "n", "động vật hoang dã", "National parks help preserve wildlife."),
    ],
    "4. Lesson 3 - Hoạt động hàng ngày": [
        ("routine", "/ruːˈtiːn/", "n", "thói quen hàng ngày", "My morning routine starts at 6:30."),
        ("housework", "/ˈhaʊs.wɜːk/", "n", "việc nhà", "Everyone should share the housework."),
        ("go on a trip", "/ɡəʊ ɒn ə trɪp/", "vp", "đi du lịch / đi chơi xa", "We are going on a trip to Da Nang."),
        ("do the laundry", "/duː ðə ˈlɔːn.dri/", "vp", "giặt quần áo", "I usually do the laundry on Sundays."),
        ("commute", "/kəˈmjuːt/", "v", "đi lại (đi làm/đi học)", "He commutes to work by bus."),
        ("prepare", "/prɪˈpeər/", "v", "chuẩn bị", "She prepares breakfast every morning."),
    ],
    "5. Lesson 4 - Gia đình": [
        ("relative", "/ˈrel.ə.tɪv/", "n", "họ hàng, người thân", "We visit our relatives at Tet."),
        ("generation", "/ˌdʒen.əˈreɪ.ʃən/", "n", "thế hệ", "Three generations live in this house."),
        ("breakfast", "/ˈbrek.fəst/", "n", "bữa sáng", "Having breakfast gives you energy."),
        ("dinner", "/ˈdɪn.ər/", "n", "bữa tối", "Our family has dinner together at 7 p.m."),
        ("get on well with", "/ɡet ɒn wel wɪð/", "vp", "hòa thuận với", "I get on well with my younger sister."),
        ("supportive", "/səˈpɔː.tɪv/", "adj", "hay ủng hộ, giúp đỡ", "My parents are very supportive."),
    ],
    "7. Lesson 5 - Kiến trúc và nội thất": [
        ("furniture", "/ˈfɜː.nɪ.tʃər/", "n", "đồ nội thất (không đếm được)", "They bought new wooden furniture."),
        ("wardrobe", "/ˈwɔː.drəʊb/", "n", "tủ quần áo", "Hang your coat in the wardrobe."),
        ("balcony", "/ˈbæl.kə.ni/", "n", "ban công", "I grow flowers on the balcony."),
        ("spacious", "/ˈspeɪ.ʃəs/", "adj", "rộng rãi", "The living room is bright and spacious."),
        ("comfortable", "/ˈkʌm.fə.tə.bəl/", "adj", "thoải mái", "This sofa is very comfortable."),
        ("appliance", "/əˈplaɪ.əns/", "n", "thiết bị gia dụng", "Modern kitchen appliances save time."),
    ],
    "8. Lesson 6 - sức khỏe": [
        ("headache", "/ˈhed.eɪk/", "n", "đau đầu", "I have a terrible headache today."),
        ("symptom", "/ˈsɪmp.təm/", "n", "triệu chứng", "Fever is a common symptom of the flu."),
        ("exercise", "/ˈek.sə.saɪz/", "v/n", "tập thể dục", "Regular exercise keeps you fit."),
        ("healthy", "/ˈhel.θi/", "adj", "khỏe mạnh, lành mạnh", "Eat plenty of healthy vegetables."),
        ("recover", "/rɪˈkʌv.ər/", "v", "hồi phục", "She recovered quickly after resting."),
        ("appointment", "/əˈpɔɪnt.mənt/", "n", "cuộc hẹn (bác sĩ)", "I have a dental appointment at 3 p.m."),
    ],
    "10. Lesson 7 - Cuộc sống sinh viên": [
        ("subject", "/ˈsʌb.dʒekt/", "n", "môn học", "English is my favorite subject."),
        ("assignment", "/əˈsaɪn.mənt/", "n", "bài tập lớn", "I need to submit my assignment tonight."),
        ("library", "/ˈlaɪ.brər.i/", "n", "thư viện", "Students often study in the library."),
        ("scholarship", "/ˈskɒl.ə.ʃɪp/", "n", "học bổng", "She won a scholarship to study abroad."),
        ("graduate", "/ˈɡrædʒ.u.eɪt/", "v", "tốt nghiệp", "He will graduate from university next year."),
        ("dormitory", "/ˈdɔː.mɪ.tər.i/", "n", "ký túc xá", "Living in a dormitory helps make friends."),
    ],
    "11. Lesson 8 - Thời gian rảnh rỗi": [
        ("hobby", "/ˈhɒb.i/", "n", "sở thích", "Reading books is a relaxing hobby."),
        ("hang out", "/hæŋ aʊt/", "vp", "đi chơi cùng bạn bè", "We often hang out at a coffee shop."),
        ("comedy", "/ˈkɒm.ə.di/", "n", "phim hài", "Watching a comedy helps me relax."),
        ("outdoor", "/ˈaʊt.dɔːr/", "adj", "ngoài trời", "Cycling is a great outdoor activity."),
        ("musical instrument", "/ˈmjuː.zɪ.kəl ˈɪn.strə.mənt/", "np", "nhạc cụ", "Can you play any musical instrument?"),
        ("relax", "/rɪˈlæks/", "v", "thư giãn", "Listen to soft music to relax."),
    ],
    "13. Lesson 9- Công việc và đồng nghiệp": [
        ("colleague", "/ˈkɒl.iːɡ/", "n", "đồng nghiệp", "My colleagues are very helpful."),
        ("salary", "/ˈsæl.ər.i/", "n", "tiền lương", "He gets a good salary at his new job."),
        ("deadline", "/ˈded.laɪn/", "n", "hạn chót", "We must meet the project deadline."),
        ("experience", "/ɪkˈspɪə.ri.əns/", "n", "kinh nghiệm", "She has five years of teaching experience."),
        ("full-time", "/ˌfʊlˈtaɪm/", "adj", "toàn thời gian", "He works full-time at a bank."),
        ("interview", "/ˈɪn.tə.vjuː/", "n/v", "phỏng vấn", "I have a job interview tomorrow morning."),
    ],
    "14. Lesson 10 - Công nghệ": [
        ("device", "/dɪˈvaɪs/", "n", "thiết bị", "Smartphones are essential devices today."),
        ("convenient", "/kənˈviː.ni.ənt/", "adj", "tiện lợi", "Online shopping is fast and convenient."),
        ("connect", "/kəˈnekt/", "v", "kết nối", "Social media connects people worldwide."),
        ("software", "/ˈsɒft.weər/", "n", "phần mềm", "Update your software regularly."),
        ("password", "/ˈpɑːs.wɜːd/", "n", "mật khẩu", "Use a strong password for your account."),
        ("download", "/ˌdaʊnˈləʊd/", "v", "tải xuống", "You can download the study materials here."),
    ],
    "2. Lesson 2_ Tính cách và mối quan hệ xã hội": [
        ("generous", "/ˈdʒen.ər.əs/", "adj", "hào phóng", "She is generous with her time."),
        ("reliable", "/rɪˈlaɪ.ə.bəl/", "adj", "đáng tin cậy", "A reliable friend always keeps promises."),
        ("ambitious", "/æmˈbɪʃ.əs/", "adj", "có tham vọng", "He is ambitious and works very hard."),
        ("keep in touch", "/kiːp ɪn tʌtʃ/", "vp", "giữ liên lạc", "We still keep in touch after graduation."),
        ("sociable", "/ˈsəʊ.ʃə.bəl/", "adj", "hòa đồng", "She is sociable and makes friends easily."),
    ],
    "3. Lesson 3_  Sự kiện, lễ kỉ niệm": [
        ("celebrate", "/ˈsel.ə.breɪt/", "v", "tổ chức ăn mừng", "We celebrate Lunar New Year with family."),
        ("tradition", "/trəˈdɪʃ.ən/", "n", "truyền thống", "Giving lucky money is a Tet tradition."),
        ("festival", "/ˈfes.tɪ.vəl/", "n", "lễ hội", "The Mid-Autumn Festival is joyful."),
        ("anniversary", "/ˌæn.ɪˈvɜː.sər.i/", "n", "ngày kỷ niệm", "Today is their 10th wedding anniversary."),
        ("atmosphere", "/ˈæt.mə.sfɪər/", "n", "bầu không khí", "The party had a warm atmosphere."),
    ],
    "4. Lesson 4_  Nhà cửa": [
        ("accommodation", "/əˌkɒm.əˈdeɪ.ʃən/", "n", "chỗ ở", "Student accommodation near campus is costly."),
        ("neighborhood", "/ˈneɪ.bə.hʊd/", "n", "khu dân cư, hàng xóm", "I live in a quiet neighborhood."),
        ("renovate", "/ˈren.ə.veɪt/", "v", "cải tạo, sửa sang", "They plan to renovate their old house."),
        ("suburb", "/ˈsʌb.ɜːb/", "n", "vùng ngoại ô", "Many families prefer living in the suburbs."),
        ("convenience", "/kənˈviː.ni.əns/", "n", "sự tiện nghi", "City apartments offer great convenience."),
    ],
    "6. Lesson 5_ Thời tiết và khí hậu": [
        ("climate", "/ˈklaɪ.mət/", "n", "khí hậu", "Vietnam has a tropical monsoon climate."),
        ("humid", "/ˈhjuː.mɪd/", "adj", "ẩm ướt", "Summer days are often hot and humid."),
        ("forecast", "/ˈfɔː.kɑːst/", "n", "dự báo thời tiết", "Check the weather forecast before leaving."),
        ("drought", "/draʊt/", "n", "hạn hán", "Long droughts damage crops severely."),
        ("temperature", "/ˈtem.prə.tʃər/", "n", "nhiệt độ", "The temperature dropped below 15 degrees."),
    ],
    "7. Lesson 6_ Cảm xúc và quan điểm": [
        ("disappointed", "/ˌdɪs.əˈpɔɪn.tɪd/", "adj", "thất vọng", "He felt disappointed with the result."),
        ("confident", "/ˈkɒn.fɪ.dənt/", "adj", "tự tin", "Practice helps you feel more confident."),
        ("anxious", "/ˈæŋk.ʃəs/", "adj", "lo âu", "Many students feel anxious before exams."),
        ("perspective", "/pəˈspek.tɪv/", "n", "góc nhìn, quan điểm", "Reading widens your perspective on life."),
        ("agree", "/əˈɡriː/", "v", "đồng ý", "I completely agree with your opinion."),
    ],
    "12. Lesson 10_ Sức khoẻ": [
        ("balanced diet", "/ˈbæl.ənst ˈdaɪ.ət/", "np", "chế độ ăn cân bằng", "A balanced diet prevents many diseases."),
        ("mental health", "/ˈmen.təl helθ/", "np", "sức khỏe tinh thần", "Sleep is vital for mental health."),
        ("obesity", "/əʊˈbiː.sə.ti/", "n", "bệnh béo phì", "Fast food contributes to obesity."),
        ("nutrition", "/njuːˈtrɪʃ.ən/", "n", "dinh dưỡng", "Good nutrition supports child growth."),
        ("treatment", "/ˈtriːt.mənt/", "n", "sự điều trị", "Early treatment leads to faster recovery."),
    ],
    "16. Lesson 13_ Công việc": [
        ("promotion", "/prəˈməʊ.ʃən/", "n", "sự thăng chức", "She got a promotion after two years."),
        ("candidate", "/ˈkæn.dɪ.dət/", "n", "ứng viên", "Over 50 candidates applied for the role."),
        ("workload", "/ˈwɜːk.ləʊd/", "n", "khối lượng công việc", "Managers should balance staff workload."),
        ("resign", "/rɪˈzaɪn/", "v", "từ chức, nghỉ việc", "He decided to resign to start a business."),
        ("efficient", "/ɪˈfɪʃ.ənt/", "adj", "hiệu quả, năng suất", "Automation makes work more efficient."),
    ],
    "17. Lesson 14_ Môi trường và thế giới tự nhiên": [
        ("pollution", "/pəˈluː.ʃən/", "n", "sự ô nhiễm", "Air pollution threatens public health."),
        ("renewable", "/rɪˈnjuː.ə.bəl/", "adj", "có thể tái tạo", "Solar energy is a renewable resource."),
        ("deforestation", "/diːˌfɒr.ɪˈsteɪ.ʃən/", "n", "nạn phá rừng", "Deforestation destroys animal habitats."),
        ("recycle", "/ˌriːˈsaɪ.kəl/", "v", "tái chế", "Recycle paper and glass whenever possible."),
        ("ecosystem", "/ˈiː.kəʊˌsɪs.təm/", "n", "hệ sinh thái", "Oceans are fragile ecosystems."),
    ],
    "18. Lesson 15_ Phim và truyền thông": [
        ("documentary", "/ˌdɒk.jəˈmen.tər.i/", "n", "phim tài liệu", "I watched a documentary about wildlife."),
        ("broadcast", "/ˈbrɔːd.kɑːst/", "v", "phát sóng", "The final match was broadcast live."),
        ("audience", "/ˈɔː.di.əns/", "n", "khán giả", "The film attracted a huge audience."),
        ("journalist", "/ˈdʒɜː.nə.lɪst/", "n", "nhà báo", "Journalists must verify facts carefully."),
        ("entertaining", "/ˌen.təˈteɪ.nɪŋ/", "adj", "mang tính giải trí", "The show was both educational and entertaining."),
    ],
    "20. Lesson 16_ Địa điểm, nơi chốn": [
        ("destination", "/ˌdes.tɪˈneɪ.ʃən/", "n", "điểm đến", "Da Lat is a popular tourist destination."),
        ("landmark", "/ˈlænd.mɑːk/", "n", "địa danh nổi tiếng", "Hoan Kiem Lake is an iconic landmark."),
        ("rural", "/ˈrʊə.rəl/", "adj", "thuộc nông thôn", "Life in rural areas is peaceful."),
        ("urban", "/ˈɜː.bən/", "adj", "thuộc đô thị", "Urban areas often have better schools."),
        ("scenery", "/ˈsiː.nər.i/", "n", "phong cảnh", "The mountain scenery was breathtaking."),
    ],
    "21. Lesson 17_ Phương tiện giao thông": [
        ("public transport", "/ˌpʌb.lɪk ˈtræn.spɔːt/", "np", "giao thông công cộng", "Using public transport reduces emissions."),
        ("traffic congestion", "/ˈtræf.ɪk kənˈdʒes.tʃən/", "np", "tắc nghẽn giao thông", "Traffic congestion is worse at rush hour."),
        ("pedestrian", "/pəˈdes.tri.ən/", "n", "người đi bộ", "Cities need safer lanes for pedestrians."),
        ("punctual", "/ˈpʌŋk.tʃu.əl/", "adj", "đúng giờ", "Japanese trains are famously punctual."),
        ("fare", "/feər/", "n", "tiền vé", "Bus fares are affordable for students."),
    ],
    "3. Lesson 3_ Thời gian": [
        ("punctuality", "/ˌpʌŋk.tʃuˈæl.ə.ti/", "n", "sự đúng giờ", "Punctuality shows respect for others."),
        ("temporary", "/ˈtem.pər.ər.i/", "adj", "tạm thời", "This is only a temporary solution."),
        ("permanent", "/ˈpɜː.mə.nənt/", "adj", "lâu dài, vĩnh viễn", "She is looking for a permanent job."),
        ("simultaneously", "/ˌsɪm.əlˈteɪ.ni.əs.li/", "adv", "đồng thời, cùng lúc", "Two events happened simultaneously."),
        ("deadline", "/ˈded.laɪn/", "n", "hạn chót", "Always plan ahead to meet deadlines."),
    ],
    "13.Lesson 10_ Nhà cửa và xây dựng": [
        ("architecture", "/ˈɑː.kɪ.tek.tʃər/", "n", "kiến trúc", "Hoi An is known for its ancient architecture."),
        ("skyscraper", "/ˈskaɪˌskreɪ.pər/", "n", "tòa nhà chọc trời", "Glass skyscrapers dominate the city skyline."),
        ("residential", "/ˌrez.ɪˈden.ʃəl/", "adj", "thuộc khu dân cư", "Noise is restricted in residential areas."),
        ("construct", "/kənˈstrʌkt/", "v", "xây dựng", "They will construct a new bridge here."),
        ("maintenance", "/ˈmeɪn.tən.əns/", "n", "sự bảo trì", "Old buildings require regular maintenance."),
    ],
    "14.Lesson 11_ Truyền thông và xã hội": [
        ("influence", "/ˈɪn.flu.əns/", "n/v", "ảnh hưởng", "Social media has a huge influence on youth."),
        ("misinformation", "/ˌmɪs.ɪn.fəˈmeɪ.ʃən/", "n", "thông tin sai lệch", "Verify news sources to avoid misinformation."),
        ("privacy", "/ˈprɪv.ə.si/", "n", "quyền riêng tư", "Protect your online privacy carefully."),
        ("community", "/kəˈmjuː.nə.ti/", "n", "cộng đồng", "Volunteers help strengthen the local community."),
        ("inequality", "/ˌɪn.ɪˈkwɒl.ə.ti/", "n", "sự bất bình đẳng", "Education helps reduce social inequality."),
    ],
    "23.Lesson 18_ Cơ sở hạ tầng": [
        ("infrastructure", "/ˈɪn.frə.strʌk.tʃər/", "n", "cơ sở hạ tầng", "Invest in transport and digital infrastructure."),
        ("urbanization", "/ˌɜː.bə.naɪˈzeɪ.ʃən/", "n", "đô thị hóa", "Rapid urbanization strains water supplies."),
        ("sustainable", "/səˈsteɪ.nə.bəl/", "adj", "bền vững", "Cities aim for sustainable development."),
        ("facility", "/fəˈsɪl.ə.ti/", "n", "cơ sở vật chất", "The campus has modern sports facilities."),
        ("upgrade", "/ʌpˈɡreɪd/", "v", "nâng cấp", "The city plans to upgrade its power grid."),
    ],
}


def main():
    corpus = json.loads(CORPUS_PATH.read_text(encoding="utf-8"))
    vocab_lessons = [c for c in corpus if c["module"] == "vocabulary" and "test" not in c["lesson"].lower()]

    topics = []
    total_words = 0
    for idx, v in enumerate(vocab_lessons):
        words = []
        seen = set()

        # 1) Parse structured lines and arrow pairs from docs
        for d in v["docs"]:
            for line in d["text"].splitlines():
                s = line.strip().replace('\xa0', ' ')
                if s.lower().startswith('ví dụ'):
                    continue
                m = PAT_FULL.match(s)
                if m:
                    w = m.group(1).strip()
                    pos = m.group(2).strip()
                    ipa = (m.group(3) or "").strip()
                    meaning = m.group(4).strip()
                    key = w.lower()
                    if key not in seen and len(w) <= 45:
                        seen.add(key)
                        words.append({
                            "id": f"vg-{idx}-{len(words)}",
                            "word": w,
                            "ipa": ipa or "/.../",
                            "pos": pos,
                            "meaning": meaning,
                            "example": f"Practice using '{w}' in an IELTS sentence.",
                        })
                    continue

                ma = PAT_ARROW.match(s)
                if ma:
                    left = re.sub(r'^\d+[\.\)]\s*', '', ma.group(1).strip())
                    right = re.sub(r'^\d+[\.\)]\s*', '', ma.group(2).strip())
                    if '___' in left or '___' in right or len(left) > 65 or len(right) > 65:
                        continue
                    w, meaning = None, None
                    if is_clean_en(right) and has_vi(left):
                        w, meaning = right, left
                    elif is_clean_en(left) and has_vi(right):
                        w, meaning = left, right
                    if w and meaning:
                        w = re.sub(r'\s+', ' ', w).strip(' .,;:')
                        key = w.lower()
                        if key not in seen and len(w) >= 2:
                            seen.add(key)
                            words.append({
                                "id": f"vg-{idx}-{len(words)}",
                                "word": w,
                                "ipa": "/.../",
                                "pos": "vocab",
                                "meaning": meaning,
                                "example": f"Practice using '{w}' in an IELTS sentence.",
                            })

        # 2) Supplement from curated list if needed
        if v["lesson"] in CURATED_SUPPLEMENT:
            for (w, ipa, pos, meaning, ex) in CURATED_SUPPLEMENT[v["lesson"]]:
                if w.lower() not in seen:
                    seen.add(w.lower())
                    words.append({
                        "id": f"vg-{idx}-{len(words)}",
                        "word": w,
                        "ipa": ipa,
                        "pos": pos,
                        "meaning": meaning,
                        "example": ex,
                    })

        if words:
            lvl_vi = "Cơ bản" if v["level"] == "basic" else ("Trung cấp" if v["level"] == "intermediate" else "Nâng cao")
            topics.append({
                "id": v["id"],
                "level": v["level"],
                "title": v["lesson"],
                "description": f"Từ vựng {lvl_vi} • {len(words)} từ cốt lõi",
                "words": words,
            })
            total_words += len(words)

    OUT_PATH.write_text(json.dumps(topics, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Generated {len(topics)} vocabulary topics with {total_words} flashcards!")


if __name__ == "__main__":
    main()
