// Tác giả: HUỲNH HẢI YẾN
// Kho liên kết bài giảng chi tiết theo từng bài học của từng môn THCS
// (Không áp dụng cho HĐ trải nghiệm, hướng nghiệp và Giáo dục thể chất)
const LECTURES_BY_SUBJECT = {
  "toan": {
    "Lớp 6": [
      {
        "lesson": "Bài 1–5: Tập hợp, các phép tính với số tự nhiên & lũy thừa",
        "summary": "Ký hiệu tập hợp, thứ tự thực hiện phép tính, lũy thừa với số mũ tự nhiên.",
        "url": "https://vietjack.com/toan-6-kn/chuong-1-tap-hop-cac-so-tu-nhien.jsp"
      },
      {
        "lesson": "Bài 13–17: Tập hợp các số nguyên & quy tắc dấu ngoặc",
        "summary": "Số nguyên âm, cộng trừ nhân chia số nguyên, bội và ước của số nguyên.",
        "url": "https://vietjack.com/toan-6-kn/chuong-3-so-nguyen.jsp"
      },
      {
        "lesson": "Bài 23–27: Mở rộng phân số, so sánh & các phép tính phân số",
        "summary": "Phân số bằng nhau, quy đồng mẫu số, cộng trừ nhân chia phân số.",
        "url": "https://vietjack.com/toan-6-kn/chuong-6-phan-so.jsp"
      },
      {
        "lesson": "Bài 32–37: Điểm, đường thẳng, tia, đoạn thẳng & góc",
        "summary": "Ba điểm thẳng hàng, trung điểm đoạn thẳng, số đo góc và các góc đặc biệt.",
        "url": "https://vietjack.com/toan-6-kn/chuong-8-nhung-hinh-hinh-hoc-co-ban.jsp"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Bài 1–4: Tập hợp các số hữu tỉ & lũy thừa của số hữu tỉ",
        "summary": "Biểu diễn số hữu tỉ trên trục số, quy tắc chuyển vế và tính chất lũy thừa.",
        "url": "https://vietjack.com/toan-7-kn/chuong-1-so-huu-ti.jsp"
      },
      {
        "lesson": "Bài 8–11: Góc ở vị trí đặc biệt, tia phân giác & hai đường thẳng song song",
        "summary": "Góc kề bù, đối đỉnh, dấu hiệu nhận biết và tính chất hai đường thẳng song song.",
        "url": "https://vietjack.com/toan-7-kn/chuong-3-goc-va-duong-thang-song-song.jsp"
      },
      {
        "lesson": "Bài 12–16: Tổng ba góc trong tam giác & các trường hợp bằng nhau của tam giác",
        "summary": "Ba trường hợp bằng nhau (c.c.c, c.g.c, g.c.g) và tam giác cân.",
        "url": "https://vietjack.com/toan-7-kn/chuong-4-tam-giac-bang-nhau.jsp"
      },
      {
        "lesson": "Bài 24–28: Biểu thức đại số, đa thức một biến & phép tính đa thức",
        "summary": "Nghiệm của đa thức một biến, cộng trừ nhân chia đa thức một biến.",
        "url": "https://vietjack.com/toan-7-kn/chuong-7-bieu-thuc-dai-so-va-da-thuc-mot-bien.jsp"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Bài 6–9: Hiệu hai bình phương, bình phương/lập phương của một tổng hoặc hiệu",
        "summary": "Bảy hằng đẳng thức đáng nhớ và phân tích đa thức thành nhân tử.",
        "url": "https://vietjack.com/toan-8-kn/chuong-2-hang-dang-thuc-dang-nho-va-ung-dung.jsp"
      },
      {
        "lesson": "Bài 10–14: Tứ giác, hình thang cân, hình bình hành, hình chữ nhật, hình thoi, hình vuông",
        "summary": "Tính chất và dấu hiệu nhận biết các loại tứ giác đặc biệt.",
        "url": "https://vietjack.com/toan-8-kn/chuong-3-tu-giac.jsp"
      },
      {
        "lesson": "Bài 15–17: Định lí Thales trong tam giác & tính chất đường phân giác",
        "summary": "Đoạn thẳng tỉ lệ, định lí Thales đảo và đường trung bình của tam giác.",
        "url": "https://vietjack.com/toan-8-kn/chuong-4-dinh-li-thales.jsp"
      },
      {
        "lesson": "Bài 25–29: Phương trình bậc nhất một ẩn & hàm số bậc nhất y = ax + b",
        "summary": "Cách giải phương trình bậc nhất, đồ thị hàm số bậc nhất và hệ số góc.",
        "url": "https://vietjack.com/toan-8-kn/chuong-7-phuong-trinh-bac-nhat-va-ham-so-bac-nhat.jsp"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Bài 1–3: Khái niệm & giải hệ hai phương trình bậc nhất hai ẩn",
        "summary": "Phương pháp thế, phương pháp cộng đại số và giải bài toán bằng cách lập hệ phương trình.",
        "url": "https://vietjack.com/toan-9-kn/chuong-1-phuong-trinh-va-he-hai-phuong-trinh-bac-nhat-hai-an.jsp"
      },
      {
        "lesson": "Bài 11–12: Tỉ số lượng giác của góc nhọn & hệ thức trong tam giác vuông",
        "summary": "Sin, cos, tan, cot của góc nhọn và ứng dụng đo chiều cao, khoảng cách.",
        "url": "https://vietjack.com/toan-9-kn/chuong-4-he-thuc-luong-trong-tam-giac-vuong.jsp"
      },
      {
        "lesson": "Bài 13–17: Đường tròn, tiếp tuyến, góc ở tâm & góc nội tiếp",
        "summary": "Tính chất hai tiếp tuyến cắt nhau, độ dài cung tròn và diện tích hình quạt tròn.",
        "url": "https://vietjack.com/toan-9-kn/chuong-5-duong-tron.jsp"
      },
      {
        "lesson": "Bài 18–21: Hàm số y = ax² (a ≠ 0), phương trình bậc hai & định lí Viète",
        "summary": "Đồ thị parabol, công thức nghiệm phương trình bậc hai và ứng dụng định lí Viète.",
        "url": "https://vietjack.com/toan-9-kn/chuong-6-ham-so-y-ax2-phuong-trinh-bac-hai-mot-an.jsp"
      }
    ]
  },
  "van": {
    "Lớp 6": [
      {
        "lesson": "Bài 1–2: Tôi và các bạn – Gõ cửa trái tim (Truyện & Thơ lục bát)",
        "summary": "Cốt truyện, nhân vật, từ đơn và từ phức, biện pháp tu từ so sánh và ẩn dụ.",
        "url": "https://vietjack.com/ngu-van-6-kn/bai-1-toi-va-cac-ban.jsp"
      },
      {
        "lesson": "Bài 6–7: Chuyện kể về những người anh hùng & Thế giới cổ tích",
        "summary": "Đặc điểm truyền thuyết, truyện cổ tích; viết bài văn kể lại một truyền thuyết hoặc cổ tích.",
        "url": "https://vietjack.com/ngu-van-6-kn/bai-6-chuyen-ke-ve-nhung-nguoi-anh-hung.jsp"
      },
      {
        "lesson": "Bài 8–9: Khác biệt và gần gũi – Trái Đất ngôi nhà chung",
        "summary": "Văn bản nghị luận và văn bản thông tin; viết đoạn văn trình bày ý kiến về một hiện tượng.",
        "url": "https://vietjack.com/ngu-van-6-kn/bai-8-khac-biet-va-gan-gui.jsp"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Bài 1–2: Bầu trời tuổi thơ & Khúc nhạc tâm hồn (Thơ bốn chữ, năm chữ)",
        "summary": "Mở rộng trạng ngữ của câu, từ láy, biện pháp tu từ; viết đoạn văn ghi lại cảm xúc.",
        "url": "https://vietjack.com/ngu-van-7-kn/bai-1-bau-troi-tuoi-tho.jsp"
      },
      {
        "lesson": "Bài 4–5: Giai điệu đất nước & Màu sắc trăm miền (Tùy bút, tản văn)",
        "summary": "Chất trữ tình, cái tôi tác giả trong tùy bút/tản văn; liên kết và mạch lạc trong văn bản.",
        "url": "https://vietjack.com/ngu-van-7-kn/bai-5-mau-sac-tram-mien.jsp"
      },
      {
        "lesson": "Bài 6–7: Bài học cuộc sống (Truyện ngụ ngôn) & Thế giới viễn tưởng",
        "summary": "Đề tài, chi tiết tưởng tượng, thành ngữ, tục ngữ; viết bài văn nghị luận về một vấn đề đời sống.",
        "url": "https://vietjack.com/ngu-van-7-kn/bai-6-bai-hoc-cuoc-song.jsp"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Bài 1–2: Câu chuyện của lịch sử & Vẻ đẹp cổ điển (Thơ Đường luật)",
        "summary": "Đặc điểm truyện lịch sử, luật bằng trắc – niêm – đối của thơ thất ngôn bát cú và tứ tuyệt.",
        "url": "https://vietjack.com/ngu-van-8-kn/bai-1-cau-chuyen-cua-lich-su.jsp"
      },
      {
        "lesson": "Bài 4–5: Tiếng cười trào phúng trong thơ & Những câu chuyện hài",
        "summary": "Nghệ thuật trào phúng, xung đột hài kịch, trợ từ và thán từ; viết bài nghị luận xã hội.",
        "url": "https://vietjack.com/ngu-van-8-kn/bai-5-nhung-cau-chuyen-hai.jsp"
      },
      {
        "lesson": "Bài 6–8: Chân dung cuộc sống & Nhà văn và trang viết",
        "summary": "Câu ghép, biện pháp tu từ đảo ngữ, câu hỏi tu từ; viết bài phân tích một tác phẩm truyện/thơ.",
        "url": "https://vietjack.com/ngu-van-8-kn/bai-6-chan-dung-cuoc-song.jsp"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Bài 1–2: Thế giới kì ảo (Truyền kì) & Những cung bậc tâm trạng (Song thất lục bát)",
        "summary": "Yếu tố kì ảo trong truyện truyền kì, thể thơ song thất lục bát, điển tích và điển cố.",
        "url": "https://vietjack.com/ngu-van-9-kn/bai-1-the-gioi-ki-ao.jsp"
      },
      {
        "lesson": "Bài 3–5: Hồn nước nằm trong tiếng mẹ cha & Khám phá vẻ đẹp văn chương",
        "summary": "Truyện thơ Nôm (Truyện Kiều), văn bản nghị luận văn học; nghĩa tường minh và hàm ý.",
        "url": "https://vietjack.com/ngu-van-9-kn/bai-3-hon-nuoc-nam-trong-tieng-me-cha.jsp"
      },
      {
        "lesson": "Bài 6–8: Giải mã những bí mật – Hồn thơ muôn điệu – Tiếng nói của lương tri",
        "summary": "Truyện trinh thám, thơ hiện đại, bi kịch; rèn viết bài nghị luận văn học và nghị luận xã hội.",
        "url": "https://vietjack.com/ngu-van-9-kn/bai-7-hon-tho-muon-dieu.jsp"
      }
    ]
  },
  "anh": {
    "Lớp 6": [
      {
        "lesson": "Unit 1–3: My New School, My House & My Friends",
        "summary": "Thì hiện tại đơn (Present Simple), thì hiện tại tiếp diễn (Present Continuous) và giới từ chỉ nơi chốn.",
        "url": "https://vietjack.com/tieng-anh-6-global-success/unit-1-my-new-school.jsp"
      },
      {
        "lesson": "Unit 7–9: Television, Sports and Games & Cities of the World",
        "summary": "Từ để hỏi (Wh-questions), liên từ (and, but, so), thì quá khứ đơn (Past Simple) và tính từ sở hữu.",
        "url": "https://vietjack.com/tieng-anh-6-global-success/unit-8-sports-and-games.jsp"
      },
      {
        "lesson": "Unit 10–12: Our Houses in the Future, Our Greener World & Robots",
        "summary": "Thì tương lai đơn (will), câu điều kiện loại 1 cơ bản và so sánh nhất của tính từ ngắn.",
        "url": "https://vietjack.com/tieng-anh-6-global-success/unit-11-our-greener-world.jsp"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Unit 1–3: Hobbies, Healthy Living & Community Service",
        "summary": "Động từ chỉ sự yêu thích + V-ing, câu đơn và thì quá khứ đơn nâng cao.",
        "url": "https://vietjack.com/tieng-anh-7-global-success/unit-1-hobbies.jsp"
      },
      {
        "lesson": "Unit 4–6: Music and Arts, Food and Drink & A Visit to a School",
        "summary": "So sánh bằng (as...as, like, different from), danh từ đếm được/không đếm được (some, any, much, many).",
        "url": "https://vietjack.com/tieng-anh-7-global-success/unit-4-music-and-arts.jsp"
      },
      {
        "lesson": "Unit 7–12: Traffic, Films, Festivals, Energy Sources & Travelling",
        "summary": "Cấu trúc chỉ khoảng cách (It is... from... to...), should/shouldn't, although/however và đại từ sở hữu.",
        "url": "https://vietjack.com/tieng-anh-7-global-success/unit-7-traffic.jsp"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Unit 1–3: Leisure Time, Life in the Countryside & Teenagers",
        "summary": "So sánh hơn của trạng từ, câu ghép với liên từ kết hợp và trạng từ liên kết.",
        "url": "https://vietjack.com/tieng-anh-8-global-success/unit-1-leisure-time.jsp"
      },
      {
        "lesson": "Unit 4–6: Ethnic Groups of Viet Nam, Our Customs and Traditions & Lifestyles",
        "summary": "Mạo từ (a, an, the, zero article), thì tương lai đơn và câu điều kiện loại 1 với unless.",
        "url": "https://vietjack.com/tieng-anh-8-global-success/unit-5-our-customs-and-traditions.jsp"
      },
      {
        "lesson": "Unit 7–12: Environmental Protection, Natural Disasters, Science & Technology",
        "summary": "Thì quá khứ tiếp diễn, mệnh đề trạng ngữ chỉ thời gian và câu tường thuật (Reported Speech).",
        "url": "https://vietjack.com/tieng-anh-8-global-success/unit-11-science-and-technology.jsp"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Unit 1–3: Local Community, City Life & Healthy Living for Teens",
        "summary": "Từ để hỏi + to-infinitive, cụm động từ (Phrasal verbs), so sánh kép (The + comparative...) và động từ khuyết thiếu.",
        "url": "https://vietjack.com/tieng-anh-9-global-success/unit-1-local-community.jsp"
      },
      {
        "lesson": "Unit 4–6: Remembering the Past, Our Experiences & Vietnamese Lifestyle",
        "summary": "Cấu trúc wish + quá khứ đơn, thì hiện tại hoàn thành (Present Perfect) và động từ theo sau bởi V-ing / to-V.",
        "url": "https://vietjack.com/tieng-anh-9-global-success/unit-5-our-experiences.jsp"
      },
      {
        "lesson": "Unit 7–12: Natural Wonders, Tourism, World Englishes & Planet Earth",
        "summary": "Câu tường thuật câu hỏi Yes/No, mệnh đề quan hệ xác định và không xác định (Relative Clauses).",
        "url": "https://vietjack.com/tieng-anh-9-global-success/unit-9-world-englishes.jsp"
      }
    ]
  },
  "khtn": {
    "Lớp 6": [
      {
        "lesson": "Bài 4–8: Đo chiều dài, khối lượng, thời gian & nhiệt độ",
        "summary": "Đơn vị đo chuẩn (SI), cách sử dụng thước, cân, đồng hồ bấm giây và nhiệt kế.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-6-kn/chuong-1-mo-dau-ve-khoa-hoc-tu-nhien.jsp"
      },
      {
        "lesson": "Bài 9–17: Sự đa dạng của chất, oxygen, không khí, hỗn hợp & tách chất",
        "summary": "Ba thể của chất, sự chuyển thể, dung dịch – huyền phù – nhũ tương và phương pháp tách chất.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-6-kn/chuong-2-chat-quanh-ta.jsp"
      },
      {
        "lesson": "Bài 18–34: Tế bào & Đa dạng thế giới sống (Vi khuẩn, Nấm, Thực vật, Động vật)",
        "summary": "Cấu tạo tế bào nhân sơ/nhân thực, sự lớn lên và sinh sản của tế bào, khóa lưỡng phân.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-6-kn/chuong-6-te-bao-don-vi-co-so-cua-su-song.jsp"
      },
      {
        "lesson": "Bài 35–42: Lực và chuyển động (Lực hấp dẫn, trọng lượng, lực ma sát)",
        "summary": "Biểu diễn lực, biến dạng lò xo, lực ma sát trượt/nghỉ và bảo toàn năng lượng.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-6-kn/chuong-9-luc.jsp"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Bài 2–7: Nguyên tử, nguyên tố hóa học, bảng tuần hoàn, phân tử & liên kết hóa học",
        "summary": "Cấu tạo nguyên tử, hóa trị, công thức hóa học, liên kết ion và liên kết cộng hóa trị.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-7-kn/chuong-1-nguyen-tu-so-luoc-ve-bang-tuan-hoan-cac-nguyen-to-hoa-hoc.jsp"
      },
      {
        "lesson": "Bài 8–17: Tốc độ, âm thanh & ánh sáng",
        "summary": "Công thức v = s/t, đồ thị quãng đường – thời gian, phản xạ âm, định luật phản xạ ánh sáng.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-7-kn/chuong-3-toc-do.jsp"
      },
      {
        "lesson": "Bài 18–20: Nam châm & từ trường Trái Đất",
        "summary": "Tính chất từ của nam châm, từ phổ, đường sức từ và nam châm điện.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-7-kn/chuong-6-tu.jsp"
      },
      {
        "lesson": "Bài 21–41: Trao đổi chất, quang hợp, hô hấp, cảm ứng & sinh sản ở sinh vật",
        "summary": "Phương trình quang hợp – hô hấp tế bào, vận chuyển nước ở cây và tập tính động vật.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-7-kn/chuong-7-trao-doi-chat-va-chuyen-hoa-nang-luong-o-sinh-vat.jsp"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Bài 1–7: Phản ứng hóa học, định luật bảo toàn khối lượng, mol & nồng độ dung dịch",
        "summary": "Cân bằng phương trình hóa học, tính theo phương trình, tỉ khối khí, nồng độ mol và phần trăm.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-8-kn/chuong-1-phan-ung-hoa-hoc.jsp"
      },
      {
        "lesson": "Bài 8–12: Acid, Base, Thang pH, Oxide, Muối & Phân bón hóa học",
        "summary": "Tính chất hóa học đặc trưng của acid, base, oxide và muối; nhận biết dung dịch bằng giấy pH.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-8-kn/chuong-2-mot-so-hop-chat-thong-dung.jsp"
      },
      {
        "lesson": "Bài 13–29: Khối lượng riêng, áp suất, lực đẩy Archimedes, moment lực, điện & nhiệt",
        "summary": "Công thức D = m/V, p = F/S, FA = d.V, quy tắc đòn bẩy, mạch điện cơ bản và truyền nhiệt.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-8-kn/chuong-3-khoi-luong-rieng-va-ap-suat.jsp"
      },
      {
        "lesson": "Bài 30–47: Sinh học cơ thể người & Sinh thái học",
        "summary": "Hệ vận động, tiêu hóa, tuần hoàn, hô hấp, bài tiết, thần kinh – nội tiết; quần thể và hệ sinh thái.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-8-kn/chuong-7-sinh-hoc-co-the-nguoi.jsp"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Bài 1–13: Năng lượng cơ học, khúc xạ ánh sáng, thấu kính & điện từ",
        "summary": "Động năng, thế năng, công và công suất; định luật khúc xạ, tiêu cự thấu kính hội tụ/phân kì; định luật Ohm và dòng xoay chiều.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-9-kn/chuong-1-nang-luong-co-hoc.jsp"
      },
      {
        "lesson": "Bài 14–29: Kim loại, phi kim & Hợp chất hữu cơ (Hydrocarbon, Ethylic acid, Lipid, Protein)",
        "summary": "Dãy hoạt động hóa học của kim loại, alkane, alkene, ethylic alcohol, acetic acid, glucose và tinh bột.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-9-kn/chuong-5-kim-loai-su-khac-nhau-co-ban-giua-phi-kim-va-kim-loai.jsp"
      },
      {
        "lesson": "Bài 30–45: Di truyền học Mendel, ADN – Gene – Nhiễm sắc thể & Tiến hóa",
        "summary": "Quy luật phân li và phân li độc lập, cấu trúc ADN/ARN, nguyên phân – giảm phân, đột biến và chọn lọc tự nhiên.",
        "url": "https://vietjack.com/khoa-hoc-tu-nhien-9-kn/chuong-9-di-truyen-bien-di.jsp"
      }
    ]
  },
  "su-dia": {
    "Lớp 6": [
      {
        "lesson": "Lịch sử Bài 6–13: Các quốc gia cổ đại (Ai Cập, Lưỡng Hà, Ấn Độ, Trung Quốc, Hy Lạp, La Mã)",
        "summary": "Điều kiện tự nhiên, tổ chức nhà nước và thành tựu văn hóa tiêu biểu của phương Đông & phương Tây cổ đại.",
        "url": "https://vietjack.com/lich-su-va-dia-li-6-kn/chuong-3-xa-hoi-co-dai.jsp"
      },
      {
        "lesson": "Lịch sử Bài 14–21: Nước Văn Lang – Âu Lạc & hơn 1000 năm đấu tranh giành độc lập",
        "summary": "Đời sống vật chất – tinh thần người Việt cổ và các cuộc khởi nghĩa tiêu biểu (Hai Bà Trưng, Lý Bí, Ngô Quyền).",
        "url": "https://vietjack.com/lich-su-va-dia-li-6-kn/chuong-5-viet-nam-tu-khoang-the-ki-vii-tcn-den-dau-the-ki-x.jsp"
      },
      {
        "lesson": "Địa lí Bài 1–18: Bản đồ, Trái Đất, khí hậu, thủy quyển, đất & sinh vật",
        "summary": "Kinh tuyến, vĩ tuyến, tỉ lệ bản đồ, chuyển động của Trái Đất, các đới khí hậu và dòng biển.",
        "url": "https://vietjack.com/lich-su-va-dia-li-6-kn/chuong-1-ban-do-phuong-tien-the-hien-be-mat-trai-dat.jsp"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Lịch sử Bài 1–9: Tây Âu, Trung Quốc, Ấn Độ & Đông Nam Á thời trung đại",
        "summary": "Lãnh địa phong kiến, các cuộc phát kiến địa lí, văn hóa Phục hưng và các vương triều phong kiến châu Á.",
        "url": "https://vietjack.com/lich-su-va-dia-li-7-kn/chuong-1-tay-au-tu-the-ki-v-den-nua-dau-the-ki-xvi.jsp"
      },
      {
        "lesson": "Lịch sử Bài 10–19: Việt Nam từ thế kỷ X đến đầu thế kỷ XVI (Ngô – Lý – Trần – Hồ – Lê sơ)",
        "summary": "Ba lần kháng chiến chống Mông – Nguyên, khởi nghĩa Lam Sơn và bộ luật Hồng Đức.",
        "url": "https://vietjack.com/lich-su-va-dia-li-7-kn/chuong-4-viet-nam-tu-the-ki-x-den-dau-the-ki-xvi.jsp"
      },
      {
        "lesson": "Địa lí Bài 1–23: Thiên nhiên và con người ở các châu lục (Âu, Á, Phi, Mỹ, Đại Dương, Nam Cực)",
        "summary": "Vị trí địa lí, đặc điểm địa hình, khí hậu, dân cư và kinh tế đặc trưng từng châu lục.",
        "url": "https://vietjack.com/lich-su-va-dia-li-7-kn/chuong-1-chau-au.jsp"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Lịch sử Bài 1–8: Các cuộc cách mạng tư sản, chủ nghĩa đế quốc & phong trào công nhân",
        "summary": "Cách mạng tư sản Anh, Mỹ, Pháp; cách mạng công nghiệp và Công xã Paris.",
        "url": "https://vietjack.com/lich-su-va-dia-li-8-kn/chuong-1-chau-au-va-bac-mi-tu-nua-sau-the-ki-xvi-den-the-ki-xviii.jsp"
      },
      {
        "lesson": "Lịch sử Bài 9–20: Việt Nam từ thế kỷ XVI đến cuối thế kỷ XIX",
        "summary": "Đàng Trong – Đàng Ngoài, phong trào Tây Sơn, triều Nguyễn và cuộc kháng chiến chống Pháp xâm lược.",
        "url": "https://vietjack.com/lich-su-va-dia-li-8-kn/chuong-4-viet-nam-tu-the-ki-xvi-den-the-ki-xviii.jsp"
      },
      {
        "lesson": "Địa lí Bài 1–12: Địa lí tự nhiên Việt Nam & Biển đảo Việt Nam",
        "summary": "Vị trí địa lí, địa hình, khoáng sản, khí hậu nhiệt đới ẩm gió mùa, sông ngòi và chủ quyền biển đảo.",
        "url": "https://vietjack.com/lich-su-va-dia-li-8-kn/chuong-1-vi-tri-dia-li-va-pham-vi-lanh-tho-dia-hinh-va-khoang-san-viet-nam.jsp"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Lịch sử Bài 1–10: Thế giới từ 1918 đến nay (Chiến tranh thế giới thứ hai & Chiến tranh lạnh)",
        "summary": "Khủng hoảng 1929–1933, Thế chiến II, trật tự hai cực Ianta và xu thế toàn cầu hóa.",
        "url": "https://vietjack.com/lich-su-va-dia-li-9-kn/chuong-1-the-gioi-tu-nam-1918-den-nam-1945.jsp"
      },
      {
        "lesson": "Lịch sử Bài 11–22: Việt Nam từ 1918 đến nay (Cách mạng tháng Tám, hai cuộc kháng chiến & Đổi mới)",
        "summary": "Đảng Cộng sản Việt Nam ra đời, chiến thắng Điện Biên Phủ, Đại thắng mùa Xuân 1975 và công cuộc Đổi mới.",
        "url": "https://vietjack.com/lich-su-va-dia-li-9-kn/chuong-4-viet-nam-tu-nam-1918-den-nam-1945.jsp"
      },
      {
        "lesson": "Địa lí Bài 1–20: Địa lí dân cư, các ngành kinh tế & 7 vùng kinh tế Việt Nam",
        "summary": "Cơ cấu dân số, nông – lâm – thủy sản, công nghiệp, dịch vụ và thế mạnh từng vùng kinh tế.",
        "url": "https://vietjack.com/lich-su-va-dia-li-9-kn/chuong-1-dia-li-dan-cu-viet-nam.jsp"
      }
    ]
  },
  "gdcd": {
    "Lớp 6": [
      {
        "lesson": "Bài 1–5: Tự hào về truyền thống gia đình, yêu thương con người, siêng năng – kiên trì & tôn trọng sự thật",
        "summary": "Biểu hiện, ý nghĩa và cách rèn luyện các phẩm chất đạo đức nền tảng.",
        "url": "https://vietjack.com/giao-duc-cong-dan-6-kn/bai-1-tu-hao-ve-truyen-thong-gia-dinh-dong-ho.jsp"
      },
      {
        "lesson": "Bài 6–10: Tự lập, nhận diện tình huống nguy hiểm & thực hiện quyền trẻ em",
        "summary": "Kỹ năng ứng phó thiên tai/bạo lực học đường và các nhóm quyền cơ bản của trẻ em.",
        "url": "https://vietjack.com/giao-duc-cong-dan-6-kn/bai-6-tu-lap.jsp"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Bài 1–5: Tự hào về truyền thống quê hương, bảo tồn di sản văn hóa & giữ chữ tín",
        "summary": "Trách nhiệm giữ gìn di sản văn hóa và xây dựng lòng tin trong giao tiếp.",
        "url": "https://vietjack.com/giao-duc-cong-dan-7-kn/bai-1-tu-hao-ve-truyen-thong-que-huong.jsp"
      },
      {
        "lesson": "Bài 6–10: Quản lí tiền hiệu quả, ứng phó tâm lí căng thẳng & phòng chống bạo lực học đường",
        "summary": "Nguyên tắc chi tiêu hợp lý và kỹ năng tìm kiếm sự hỗ trợ khi gặp bạo lực/tệ nạn.",
        "url": "https://vietjack.com/giao-duc-cong-dan-7-kn/bai-6-quan-li-tien-hieu-qua.jsp"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Bài 1–5: Truyền thống dân tộc, tôn trọng sự đa dạng văn hóa, lao động cần cù & bảo vệ lẽ phải",
        "summary": "Thái độ tôn trọng sự khác biệt và dũng cảm bảo vệ điều đúng đắn.",
        "url": "https://vietjack.com/giao-duc-cong-dan-8-kn/bai-1-tu-hao-ve-truyen-thong-dan-toc-viet-nam.jsp"
      },
      {
        "lesson": "Bài 6–10: Xác định mục tiêu cá nhân, phòng ngừa tai nạn vũ khí/cháy nổ & quyền lao động",
        "summary": "Lập kế hoạch ngắn hạn/dài hạn và quy định pháp luật về phòng chống cháy nổ, chất độc hại.",
        "url": "https://vietjack.com/giao-duc-cong-dan-8-kn/bai-6-xac-dinh-muc-tieu-ca-nhan.jsp"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Bài 1–5: Sống có lí tưởng, khoan dung, tích cực hoạt động cộng đồng & khách quan, công bằng",
        "summary": "Xác định lí tưởng sống của thanh niên và rèn luyện tư duy khách quan.",
        "url": "https://vietjack.com/giao-duc-cong-dan-9-kn/bai-1-song-co-li-tuong.jsp"
      },
      {
        "lesson": "Bài 6–10: Quản lí thời gian, thích ứng với thay đổi, tiêu dùng thông minh & quyền tự do kinh doanh, nộp thuế",
        "summary": "Ma trận quản lí thời gian và nghĩa vụ công dân trong kinh doanh, đóng thuế.",
        "url": "https://vietjack.com/giao-duc-cong-dan-9-kn/bai-6-quan-li-thoi-gian-hieu-qua.jsp"
      }
    ]
  },
  "tin-hoc": {
    "Lớp 6": [
      {
        "lesson": "Chủ đề 1–3: Thông tin – dữ liệu, mạng máy tính & tìm kiếm thông tin trên Internet",
        "summary": "Đơn vị đo dữ liệu (Bit, Byte, KB, MB, GB), máy tìm kiếm và quy tắc an toàn thông tin.",
        "url": "https://vietjack.com/tin-hoc-6-kn/chu-de-1-may-tinh-va-cong-dong.jsp"
      },
      {
        "lesson": "Chủ đề 4–6: Soạn thảo văn bản, sơ đồ tư duy & thuật toán tuần tự – rẽ nhánh – lặp",
        "summary": "Định dạng văn bản, tạo bảng và biểu diễn thuật toán bằng sơ đồ khối / Scratch.",
        "url": "https://vietjack.com/tin-hoc-6-kn/chu-de-5-ung-dung-tin-hoc.jsp"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Chủ đề 1–3: Thiết bị vào – ra, hệ điều hành & ứng xử văn minh trên mạng xã hội",
        "summary": "Chức năng của hệ điều hành, phần mềm ứng dụng và phòng tránh bắt nạt qua mạng.",
        "url": "https://vietjack.com/tin-hoc-7-kn/chu-de-1-may-tinh-va-cong-dong.jsp"
      },
      {
        "lesson": "Chủ đề 4–5: Phần mềm bảng tính (SUM, AVERAGE, MAX, MIN, COUNT) & thuật toán tìm kiếm, sắp xếp",
        "summary": "Địa chỉ ô tính, công thức tự động cập nhật và thuật toán tìm kiếm tuần tự/nhị phân.",
        "url": "https://vietjack.com/tin-hoc-7-kn/chu-de-4-ung-dung-tin-hoc.jsp"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Chủ đề 1–3: Lịch sử máy tính, thông tin trong môi trường số & đạo đức, bản quyền số",
        "summary": "Đánh giá độ tin cậy của nguồn tin và tôn trọng bản quyền nội dung số.",
        "url": "https://vietjack.com/tin-hoc-8-kn/chu-de-1-may-tinh-va-cong-dong.jsp"
      },
      {
        "lesson": "Chủ đề 4–5: Lọc – sắp xếp dữ liệu bảng tính, địa chỉ tuyệt đối & lập trình có cấu trúc",
        "summary": "Ký hiệu địa chỉ tuyệt đối ($A$1), biểu đồ và sử dụng biến, biểu thức, cấu trúc lặp trong lập trình.",
        "url": "https://vietjack.com/tin-hoc-8-kn/chu-de-4-ung-dung-tin-hoc.jsp"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Chủ đề 1–3: Vai trò của máy tính trong đời sống, đánh giá chất lượng thông tin & tác động pháp lí",
        "summary": "Ứng dụng tin học trong khoa học – kỹ thuật và tuân thủ pháp luật trên không gian mạng.",
        "url": "https://vietjack.com/tin-hoc-9-kn/chu-de-1-may-tinh-va-cong-dong.jsp"
      },
      {
        "lesson": "Chủ đề 4–6: Phần mềm mô phỏng, hàm điều kiện COUNTIF/SUMIF/IF & định hướng nghề tin học",
        "summary": "Xử lý bài toán quản lí tài chính bằng hàm điều kiện và khám phá nhóm nghề phát triển phần mềm.",
        "url": "https://vietjack.com/tin-hoc-9-kn/chu-de-4-ung-dung-tin-hoc.jsp"
      }
    ]
  },
  "cong-nghe": {
    "Lớp 6": [
      {
        "lesson": "Chương 1–2: Nhà ở đối với con người, sử dụng năng lượng tiết kiệm & bảo quản, chế biến thực phẩm",
        "summary": "Kiến trúc nhà ở đặc trưng Việt Nam, nhà ở thông minh và các phương pháp bảo quản thực phẩm.",
        "url": "https://vietjack.com/cong-nghe-6-kn/chuong-1-nha-o.jsp"
      },
      {
        "lesson": "Chương 3–4: Trang phục, thời trang & Đồ dùng điện trong gia đình",
        "summary": "Lựa chọn trang phục phù hợp vóc dáng – hoàn cảnh và sử dụng an toàn các thiết bị điện gia dụng.",
        "url": "https://vietjack.com/cong-nghe-6-kn/chuong-3-trang-phuc-va-thoi-trang.jsp"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Chương 1–2: Trồng trọt & Lâm nghiệp (Làm đất, gieo trồng, chăm sóc, bảo vệ rừng)",
        "summary": "Quy trình trồng trọt hữu cơ, nhân giống cây trồng và vai trò của rừng.",
        "url": "https://vietjack.com/cong-nghe-7-kn/chuong-1-trong-trot.jsp"
      },
      {
        "lesson": "Chương 3–4: Chăn nuôi & Thủy sản bền vững",
        "summary": "Nuôi dưỡng – chăm sóc vật nuôi, phòng trị bệnh và quy trình nuôi thủy sản an toàn.",
        "url": "https://vietjack.com/cong-nghe-7-kn/chuong-3-chan-nuoi.jsp"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Chương 1–2: Bản vẽ kỹ thuật (Hình chiếu vuông góc, bản vẽ chi tiết, lắp, nhà) & Cơ khí",
        "summary": "Quy ước nét vẽ, đọc bản vẽ kỹ thuật, vật liệu cơ khí và truyền – biến đổi chuyển động.",
        "url": "https://vietjack.com/cong-nghe-8-kn/chuong-1-ve-ki-thuat.jsp"
      },
      {
        "lesson": "Chương 3–4: An toàn điện, mạch điện điều khiển & Thiết kế kỹ thuật",
        "summary": "Biện pháp phòng tránh tai nạn điện, sơ cứu người bị điện giật và các bước thiết kế kỹ thuật.",
        "url": "https://vietjack.com/cong-nghe-8-kn/chuong-3-ki-thuat-dien.jsp"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Phần 1: Định hướng nghề nghiệp lĩnh vực kỹ thuật, công nghệ",
        "summary": "Hệ thống giáo dục nghề nghiệp, thị trường lao động và lựa chọn nghề phù hợp năng lực.",
        "url": "https://vietjack.com/cong-nghe-9-kn/phan-1-dinh-huong-nghe-nghiep.jsp"
      },
      {
        "lesson": "Phần 2 (Mô đun tự chọn): Lắp đặt mạng điện trong nhà / Trồng cây ăn quả / Chế biến thực phẩm",
        "summary": "Thiết bị đóng cắt – bảo vệ, thực hành lắp mạch điện bảng điện hoặc kỹ thuật trồng cây ăn quả.",
        "url": "https://vietjack.com/cong-nghe-9-kn/index.jsp"
      }
    ]
  },
  "nghe-thuat": {
    "Lớp 6": [
      {
        "lesson": "Âm nhạc 6: Hát, đọc nhạc giọng Đô trưởng & nhạc cụ tiết tấu – giai điệu",
        "summary": "Kỹ thuật lấy hơi, hát rõ lời, đọc gam Đô trưởng và giữ nhịp đệm cho bài hát.",
        "url": "https://vietjack.com/am-nhac-6-kn/index.jsp"
      },
      {
        "lesson": "Mĩ thuật 6: Yếu tố tạo hình cơ bản, màu sắc & mĩ thuật thời tiền sử – cổ đại",
        "summary": "Chấm, nét, hình, khối, hòa sắc nóng – lạnh và trang trí ứng dụng đơn giản.",
        "url": "https://vietjack.com/mi-thuat-6-kn/index.jsp"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Âm nhạc 7: Nhịp 3/4, 4/4, giọng La thứ & thường thức âm nhạc dân gian Việt Nam",
        "summary": "Phân biệt nhịp 2/4, 3/4, 4/4 và tìm hiểu dân ca các vùng miền.",
        "url": "https://vietjack.com/am-nhac-7-kn/index.jsp"
      },
      {
        "lesson": "Mĩ thuật 7: Tạo hình 2D/3D, thiết kế đồ họa & mĩ thuật thời Lý – Trần – Lê",
        "summary": "Bố cục cân đối, tạo hình sản phẩm từ vật liệu tái chế và hoa văn truyền thống.",
        "url": "https://vietjack.com/mi-thuat-7-kn/index.jsp"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Âm nhạc 8: Hát bè đơn giản, đọc nhạc có dấu hóa & nhạc sĩ tiêu biểu Việt Nam – thế giới",
        "summary": "Dấu thăng, dấu giáng, dấu bình và cảm thụ tác phẩm khí nhạc tiêu biểu.",
        "url": "https://vietjack.com/am-nhac-8-kn/index.jsp"
      },
      {
        "lesson": "Mĩ thuật 8: Thiết kế thời trang, mĩ thuật ứng dụng & nghệ thuật hiện đại",
        "summary": "Tỉ lệ cơ thể người trong tạo hình và thiết kế sản phẩm phục vụ đời sống.",
        "url": "https://vietjack.com/mi-thuat-8-kn/index.jsp"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Âm nhạc 9: Biểu diễn tổng hợp, sáng tạo tiết tấu & âm nhạc trong đời sống đương đại",
        "summary": "Kỹ năng biểu diễn nhóm và phân tích giá trị thẩm mỹ của tác phẩm âm nhạc.",
        "url": "https://vietjack.com/am-nhac-9-kn/index.jsp"
      },
      {
        "lesson": "Mĩ thuật 9: Thiết kế đồ họa truyền thông, kiến trúc & định hướng ngành nghề nghệ thuật",
        "summary": "Thiết kế áp phích, bìa sách và tìm hiểu các ngành nghề mĩ thuật ứng dụng.",
        "url": "https://vietjack.com/mi-thuat-9-kn/index.jsp"
      }
    ]
  },
  "dia-phuong": {
    "Lớp 6": [
      {
        "lesson": "Chủ đề 1–2: Lịch sử, danh lam thắng cảnh & nét đẹp văn hóa truyền thống địa phương",
        "summary": "Tìm hiểu di tích lịch sử cấp tỉnh/quốc gia và phong tục tập quán tại nơi sinh sống.",
        "url": "https://vietjack.com/"
      }
    ],
    "Lớp 7": [
      {
        "lesson": "Chủ đề 1–2: Nhân vật lịch sử tiêu biểu, lễ hội & làng nghề truyền thống địa phương",
        "summary": "Đóng góp của danh nhân địa phương và giá trị kinh tế – văn hóa của các làng nghề.",
        "url": "https://vietjack.com/"
      }
    ],
    "Lớp 8": [
      {
        "lesson": "Chủ đề 1–2: Đặc điểm tự nhiên, tài nguyên & bảo vệ môi trường tại địa phương",
        "summary": "Địa hình, khí hậu, sông ngòi địa phương và giải pháp ứng phó biến đổi khí hậu.",
        "url": "https://vietjack.com/"
      }
    ],
    "Lớp 9": [
      {
        "lesson": "Chủ đề 1–2: Phát triển kinh tế – xã hội & định hướng nghề nghiệp tại địa phương",
        "summary": "Các ngành kinh tế mũi nhọn và nhu cầu nhân lực của tỉnh/thành phố.",
        "url": "https://vietjack.com/"
      }
    ]
  }
};

function getLecturesForSubject(subjectId) {
  return LECTURES_BY_SUBJECT[subjectId] || null;
}
