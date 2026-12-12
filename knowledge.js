// Cơ sở tri thức THCS & Ngân hàng câu hỏi luyện tập - Tác giả: HUỲNH HẢI YẾN
const THCS_KB = {
  "Toán học": {
    summary: {
      "Lớp 6": "Số tự nhiên, số nguyên, phân số, số thập phân; hình học trực quan (tam giác đều, lục giác đều, trục đối xứng, tâm đối xứng); thống kê & xác suất thực nghiệm.",
      "Lớp 7": "Số hữu tỉ, số thực, căn bậc hai số học; biểu thức đại số & đa thức một biến; góc ở vị trí đặc biệt, hai đường thẳng song song, các trường hợp bằng nhau của tam giác.",
      "Lớp 8": "7 hằng đẳng thức đáng nhớ, phân tích đa thức thành nhân tử, phân thức đại số; phương trình bậc nhất một ẩn, hàm số bậc nhất y = ax + b; định lí Thales và tam giác đồng dạng.",
      "Lớp 9": "Hệ phương trình bậc nhất hai ẩn, phương trình bậc hai một ẩn & định lí Viète, hàm số y = ax²; tỉ số lượng giác góc nhọn (sin, cos, tan, cot), đường tròn, góc nội tiếp & tứ giác nội tiếp."
    },
    formulas: [
      "1. Bảy hằng đẳng thức đáng nhớ: (A ± B)² = A² ± 2AB + B²; A² - B² = (A - B)(A + B); (A ± B)³ = A³ ± 3A²B + 3AB² ± B³.",
      "2. Định lí Viète (Lớp 9): Với phương trình ax² + bx + c = 0 (a ≠ 0) có nghiệm x₁, x₂ thì x₁ + x₂ = -b/a và x₁·x₂ = c/a.",
      "3. Tỉ số lượng giác góc nhọn α: sin α = Đối/Huyền; cos α = Kề/Huyền; tan α = Đối/Kề; cot α = Kề/Đối; sin²α + cos²α = 1.",
      "4. Định lí Thales: Một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.",
      "5. Diện tích hình quạt tròn bán kính R, cung n°: S = (π·R²·n)/360."
    ],
    quizzes: [
      { q: "Cho phương trình x² - 5x + 6 = 0. Tổng hai nghiệm x₁ + x₂ bằng bao nhiêu?", opts: ["5", "-5", "6", "-6"], ans: 0, exp: "Theo định lí Viète: x₁ + x₂ = -b/a = -(-5)/1 = 5." },
      { q: "Khai triển biểu thức (2x - 3)² ta được kết quả nào?", opts: ["4x² - 6x + 9", "4x² - 12x + 9", "2x² - 12x + 9", "4x² + 12x + 9"], ans: 1, exp: "Áp dụng hằng đẳng thức (A - B)² = A² - 2AB + B² = (2x)² - 2·2x·3 + 3² = 4x² - 12x + 9." },
      { q: "Trong tam giác vuông, tỉ số giữa cạnh đối và cạnh huyền của góc nhọn α gọi là gì?", opts: ["cos α", "tan α", "sin α", "cot α"], ans: 2, exp: "sin α = Cạnh đối / Cạnh huyền (Xin đi học)." }
    ]
  },
  "Tiếng Anh": {
    summary: {
      "Lớp 6": "Present Simple, Present Continuous, Past Simple, Future Simple (will); giới từ chỉ nơi chốn/thời gian, câu điều kiện loại 1 cơ bản.",
      "Lớp 7": "Động từ chỉ sở thích + V-ing; so sánh bằng (as...as), danh từ đếm được/không đếm được (some, any, much, many), đại từ sở hữu.",
      "Lớp 8": "So sánh hơn của trạng từ, câu ghép, mạo từ (a/an/the), câu điều kiện loại 1 với unless, quá khứ tiếp diễn & câu tường thuật cơ bản.",
      "Lớp 9": "Cấu trúc Wish + Past Simple, Present Perfect, Phrasal Verbs, câu tường thuật câu hỏi Yes/No & Wh-, mệnh đề quan hệ xác định/không xác định, câu điều kiện loại 2."
    },
    formulas: [
      "1. Câu ước ở hiện tại (Wish): S + wish(es) + S + V2/ed (to be dùng 'were' cho mọi ngôi).",
      "2. Câu điều kiện loại 1 (có thể xảy ra): If + S + V(s/es), S + will/can + V-inf.",
      "3. Câu điều kiện loại 2 (trái với hiện tại): If + S + V2/ed (were), S + would/could + V-inf.",
      "4. Thì Hiện tại hoàn thành: S + have/has + V3/ed (dấu hiệu: since, for, just, already, yet, ever, never).",
      "5. Câu bị động (Passive Voice): S + be (chia theo thì) + V3/ed (+ by O)."
    ],
    quizzes: [
      { q: "Chọn đáp án đúng: I wish I _____ taller so I could play basketball better.", opts: ["am", "was being", "were", "will be"], ans: 2, exp: "Câu ước trái với thực tế ở hiện tại dùng thì quá khứ giả định (were cho tất cả các ngôi)." },
      { q: "Chọn đáp án đúng: She _____ in this city since 2018.", opts: ["lived", "has lived", "lives", "is living"], ans: 1, exp: "Có 'since + mốc thời gian' nên chia thì Hiện tại hoàn thành (has lived)." },
      { q: "Từ nào đồng nghĩa với 'look after'?", opts: ["take care of", "give up", "turn down", "find out"], ans: 0, exp: "'look after' = 'take care of' (chăm sóc)." }
    ]
  },
  "Ngữ văn": {
    summary: {
      "Lớp 6": "Truyền thuyết, truyện cổ tích, thơ lục bát; từ đơn và từ phức (từ ghép, từ láy); biện pháp tu từ so sánh, ẩn dụ, hoán dụ.",
      "Lớp 7": "Thơ bốn chữ, năm chữ, truyện ngụ ngôn, tùy bút/tản văn; mở rộng trạng ngữ của câu, liên kết và mạch lạc trong văn bản.",
      "Lớp 8": "Truyện lịch sử, thơ Đường luật (thất ngôn bát cú, tứ tuyệt), văn bản trào phúng; trợ từ, thán từ, câu ghép, đảo ngữ.",
      "Lớp 9": "Truyện truyền kì, thơ song thất lục bát, truyện thơ Nôm (Truyện Kiều), thơ và truyện ngắn hiện đại; nghĩa tường minh và hàm ý, nghị luận văn học & nghị luận xã hội."
    },
    formulas: [
      "1. Phân biệt Ẩn dụ & Hoán dụ: Ẩn dụ dựa trên nét TƯƠNG ĐỒNG (giống nhau); Hoán dụ dựa trên quan hệ GẦN GŨI (bộ phận - toàn thể, vật chứa - vật bị chứa...).",
      "2. Dàn ý đoạn văn Nghị luận xã hội (200 chữ): Mở đoạn (nêu vấn đề) -> Giải thích -> Phân tích, chứng minh (dẫn chứng thực tế) -> Bàn luận mở rộng -> Bài học nhận thức & hành động.",
      "3. Dàn ý phân tích tác phẩm thơ: Giới thiệu tác giả, tác phẩm -> Phân tích mạch cảm xúc, hình ảnh, biện pháp tu từ -> Đánh giá nghệ thuật & nội dung.",
      "4. Nghĩa tường minh & Hàm ý: Nghĩa tường minh là phần thông báo trực tiếp bằng từ ngữ; hàm ý là phần thông báo gián tiếp người đọc tự suy ra.",
      "5. Liên kết câu trong đoạn văn: Phép lặp, phép thế, phép nối, phép đồng nghĩa/trái nghĩa/liên tưởng."
    ],
    quizzes: [
      { q: "Biện pháp tu từ nào gọi tên sự vật, hiện tượng này bằng tên sự vật, hiện tượng khác có nét tương đồng với nó?", opts: ["Hoán dụ", "Ẩn dụ", "Nói quá", "Điệp ngữ"], ans: 1, exp: "Ẩn dụ là gọi tên sự vật hiện tượng này bằng tên sự vật hiện tượng khác có nét tương đồng." },
      { q: "Thể thơ nào gồm hai câu 7 tiếng xen kẽ với một cặp lục bát (6 - 8)?", opts: ["Thất ngôn tứ tuyệt", "Lục bát biến thể", "Song thất lục bát", "Thơ tự do"], ans: 2, exp: "Song thất lục bát có cấu trúc 7 - 7 - 6 - 8 tiếng mỗi khổ." }
    ]
  },
  "Khoa học tự nhiên": {
    summary: {
      "Lớp 6": "Đo chiều dài/khối lượng/thời gian/nhiệt độ; các thể của chất, oxygen & không khí, hỗn hợp & tách chất; tế bào và đa dạng thế giới sống; lực và chuyển động.",
      "Lớp 7": "Nguyên tử, nguyên tố hóa học, bảng tuần hoàn, liên kết hóa học; tốc độ v = s/t, âm thanh, ánh sáng, nam châm; trao đổi chất, quang hợp và hô hấp ở sinh vật.",
      "Lớp 8": "Phản ứng hóa học, định luật bảo toàn khối lượng, mol, nồng độ dung dịch, acid – base – oxide – muối; khối lượng riêng, áp suất, lực đẩy Archimedes; sinh học cơ thể người.",
      "Lớp 9": "Năng lượng cơ học, khúc xạ ánh sáng, thấu kính, cảm ứng điện từ; dãy hoạt động hóa học kim loại, hợp chất hữu cơ (alkane, alkene, ethylic alcohol, acetic acid); di truyền học Mendel, ADN – Gene – NST."
    },
    formulas: [
      "1. Vật lý: Công thức tốc độ v = s/t; Khối lượng riêng D = m/V; Áp suất p = F/S; Lực đẩy Archimedes F_A = d·V.",
      "2. Vật lý (Lớp 9): Động năng W_đ = ½mv²; Thế năng trọng trường W_t = P·h; Định luật Ohm I = U/R; Công suất điện P = U·I.",
      "3. Hóa học: Số mol n = m/M = V(khí đkc)/24,79; Nồng độ mol C_M = n/V(dd); Nồng độ phần trăm C% = (m_ct / m_dd)·100%.",
      "4. Hóa học (Lớp 9): Dãy hoạt động hóa học kim loại: K, Na, Ca, Mg, Al, Zn, Fe, Ni, Sn, Pb, (H), Cu, Hg, Ag, Pt, Au.",
      "5. Sinh học (Lớp 9): Nguyên tắc bổ sung trong ADN: A liên kết với T (2 liên kết hidro), G liên kết với X/C (3 liên kết hidro)."
    ],
    quizzes: [
      { q: "Trong phân tử ADN, nucleotide loại A (Adenine) luôn liên kết bổ sung với loại nào?", opts: ["G (Guanine)", "C (Cytosine)", "T (Thymine)", "U (Uracil)"], ans: 2, exp: "Theo nguyên tắc bổ sung trong ADN: A liên kết với T, G liên kết với C." },
      { q: "Ở điều kiện chuẩn (25°C, 1 bar), 1 mol chất khí bất kì chiếm thể tích bằng bao nhiêu?", opts: ["22,4 lít", "24,79 lít", "18 lít", "24 lít"], ans: 1, exp: "Theo chương trình GDPT 2018 (điều kiện chuẩn 25°C, 1 bar), V = n × 24,79 lít." },
      { q: "Thấu kính hội tụ cho ảnh thật ngược chiều, lớn hơn vật khi vật đặt ở vị trí nào?", opts: ["d > 2f", "f < d < 2f", "d < f", "d = 2f"], ans: 1, exp: "Khi vật đặt trong khoảng từ tiêu điểm F đến 2F (f < d < 2f), thấu kính hội tụ cho ảnh thật ngược chiều và lớn hơn vật." }
    ]
  }
};
