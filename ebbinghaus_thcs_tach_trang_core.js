// Tác giả: HUỲNH HẢI YẾN
const STORAGE_KEY = "ebbinghaus_thcs_yhh_v3";
const INTERVALS = [1, 3, 7, 14, 30];

const SUBJECTS = [
  {
    "id": "toan",
    "name": "Toán học",
    "icon": "📐",
    "group": "Công cụ & Tư duy",
    "summary": "Số học, đại số, hàm số, hình học phẳng – không gian và thống kê – xác suất.",
    "sampleLink": "https://vietjack.com/toan-9-kn/",
    "grades": {
      "Lớp 6": "Số tự nhiên, số nguyên, phân số, số thập phân; hình học trực quan (tam giác đều, lục giác đều, tính đối xứng); thống kê & xác suất bước đầu.",
      "Lớp 7": "Số hữu tỉ, số thực; biểu thức đại số cơ bản; góc và hai đường thẳng song song, các trường hợp bằng nhau của tam giác.",
      "Lớp 8": "Đa thức, hằng đẳng thức đáng nhớ, phân thức đại số, phương trình bậc nhất một ẩn, hàm số bậc nhất; định lí Thales, tam giác đồng dạng, hình chóp đều.",
      "Lớp 9": "Phương trình & hệ phương trình bậc nhất hai ẩn, bất phương trình, phương trình bậc hai một ẩn, hàm số y = ax²; tỉ số lượng giác góc nhọn, đường tròn, tứ giác nội tiếp, hình trụ – nón – cầu."
    }
  },
  {
    "id": "van",
    "name": "Ngữ văn",
    "icon": "📖",
    "group": "Ngôn ngữ & Nhân văn",
    "summary": "Đọc hiểu văn bản, tiếng Việt và viết bài kể chuyện, biểu cảm, nghị luận.",
    "sampleLink": "https://vietjack.com/ngu-van-9-kn/",
    "grades": {
      "Lớp 6": "Truyện cổ tích, truyền thuyết, thơ lục bát/bốn chữ/năm chữ, ký; từ đơn – từ phức, biện pháp tu từ cơ bản; kể chuyện, tả cảnh, phát biểu cảm nghĩ.",
      "Lớp 7": "Truyện ngụ ngôn, khoa học viễn tưởng, tùy bút/tản văn; mở rộng thành phần câu, trạng ngữ, liên kết đoạn; viết văn biểu cảm & nghị luận đơn giản.",
      "Lớp 8": "Truyện lịch sử, hài kịch, thơ thất ngôn/song thất lục bát, văn bản thông tin/nghị luận; trợ từ, thán từ, câu ghép; nghị luận xã hội & phân tích tác phẩm.",
      "Lớp 9": "Thơ & truyện ngắn hiện đại, kịch, văn bản nghị luận; phép tu từ nâng cao, nghĩa tường minh – hàm ý; rèn nghị luận văn học & xã hội chuyển cấp."
    }
  },
  {
    "id": "anh",
    "name": "Tiếng Anh",
    "icon": "🌐",
    "group": "Ngôn ngữ & Nhân văn",
    "summary": "Từ vựng theo chủ đề, cấu trúc ngữ pháp cốt lõi và 4 kỹ năng nghe – nói – đọc – viết.",
    "sampleLink": "https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000",
    "grades": {
      "Lớp 6": "Ngữ âm cơ bản, từ vựng trường học/gia đình/thói quen; thì hiện tại đơn, hiện tại tiếp diễn, quá khứ đơn, tương lai đơn; giao tiếp nền tảng.",
      "Lớp 7": "Từ vựng sức khỏe, cộng đồng, môi trường, phương tiện; câu so sánh, câu mệnh lệnh, giới từ & liên từ; đọc – viết đoạn ngắn.",
      "Lớp 8": "Từ vựng lối sống, văn hóa, khoa học – công nghệ, thiên tai; câu điều kiện loại 1–2, câu bị động, câu gián tiếp, mệnh đề quan hệ cơ bản.",
      "Lớp 9": "Hệ thống các thì, bị động, điều kiện, gián tiếp, mệnh đề quan hệ & từ nối; mở rộng từ vựng và kỹ năng làm bài thi chuyển cấp."
    }
  },
  {
    "id": "khtn",
    "name": "Khoa học tự nhiên",
    "icon": "🔬",
    "group": "Khoa học & Công nghệ",
    "summary": "Tích hợp kiến thức Vật lý, Hóa học và Sinh học qua thực hành và thí nghiệm.",
    "sampleLink": "https://vietjack.com/khoa-hoc-tu-nhien-9-kn/",
    "grades": {
      "Lớp 6": "Đo đạc, an toàn phòng thực hành; các thể của chất, hỗn hợp & tách chất; cấu tạo tế bào, vi khuẩn, nguyên sinh, nấm, thực vật & động vật.",
      "Lớp 7": "Tốc độ, âm thanh, ánh sáng, nam châm; nguyên tử, nguyên tố, bảng tuần hoàn cơ bản, phân tử, liên kết hóa học; trao đổi chất & sinh trưởng ở sinh vật.",
      "Lớp 8": "Khối lượng riêng, áp suất, lực đẩy Archimedes, nhiệt học; phản ứng hóa học, định luật bảo toàn khối lượng, mol, acid – base – oxide – muối; sinh lý người & sinh thái.",
      "Lớp 9": "Năng lượng cơ học, công & công suất, khúc xạ & thấu kính, cảm ứng điện từ & dòng xoay chiều; kim loại, hợp chất hữu cơ cơ bản; di truyền (Mendel, ADN) & tiến hóa."
    }
  },
  {
    "id": "su-dia",
    "name": "Lịch sử và Địa lí",
    "icon": "🗺️",
    "group": "Khoa học & Nhân văn",
    "summary": "Tiến trình lịch sử thế giới – Việt Nam và đặc điểm tự nhiên, dân cư, kinh tế.",
    "sampleLink": "https://vietjack.com/lich-su-va-dia-li-9-kn/",
    "grades": {
      "Lớp 6": "Lịch sử cổ đại & dựng nước đến thế kỷ X; Trái Đất & bản đồ, cấu tạo Trái Đất, khí hậu, thủy quyển, đất – sinh vật & dân cư.",
      "Lớp 7": "Lịch sử trung đại & các triều đại Việt Nam (thế kỷ X – đầu XVI); thiên nhiên và con người ở các châu lục.",
      "Lớp 8": "Cách mạng tư sản, chống Pháp & Việt Nam thế kỷ XVI – cuối XIX; địa hình, khí hậu, thủy văn, khoáng sản & tài nguyên Việt Nam.",
      "Lớp 9": "Lịch sử thế giới & Việt Nam hiện đại (từ đầu thế kỷ XX đến nay); dân cư, các ngành kinh tế, các vùng kinh tế & biển đảo Việt Nam."
    }
  },
  {
    "id": "gdcd",
    "name": "Giáo dục công dân",
    "icon": "⚖️",
    "group": "Khoa học & Nhân văn",
    "summary": "Phẩm chất đạo đức, kỹ năng quản lý tài chính cá nhân và pháp luật cơ bản.",
    "sampleLink": "https://vietjack.com/",
    "grades": {
      "Lớp 6": "Truyền thống gia đình/dòng họ, yêu thương con người, siêng năng – kiên trì, tôn trọng sự thật, tự lập, phòng tránh tai nạn & bạo lực.",
      "Lớp 7": "Truyền thống quê hương, di sản văn hóa, cảm thông – chia sẻ, giữ chữ tín, lập kế hoạch chi tiêu, phòng chống tệ nạn xã hội.",
      "Lớp 8": "Truyền thống đánh giặc giữ nước, tôn trọng sự đa dạng dân tộc, lao động sáng tạo, bảo vệ lẽ phải, tài chính cá nhân & phòng ngừa tai nạn nguy hiểm.",
      "Lớp 9": "Sống có lý tưởng, khoan dung, hoạt động cộng đồng, khách quan – công bằng, sử dụng tiền hợp lý, quyền & nghĩa vụ công dân và pháp luật."
    }
  },
  {
    "id": "tin-hoc",
    "name": "Tin học",
    "icon": "💻",
    "group": "Khoa học & Công nghệ",
    "summary": "An toàn số, ứng dụng văn phòng – bảng tính và tư duy thuật toán, lập trình.",
    "sampleLink": "https://vietjack.com/",
    "grades": {
      "Lớp 6": "Thông tin & dữ liệu, thiết bị số, mạng máy tính & Internet, an toàn thông tin; soạn thảo & trình chiếu; thuật toán & lập trình trực quan cơ bản.",
      "Lớp 7": "Lưu trữ & trao đổi thông tin, đạo đức & pháp luật số; bảng tính điện tử (công thức, hàm cơ bản); giải quyết vấn đề với máy tính.",
      "Lớp 8": "Lịch sử phát triển máy tính, lưu trữ dữ liệu; xử lý dữ liệu bảng tính, trình chiếu nâng cao; ngôn ngữ lập trình & thuật toán tìm kiếm, sắp xếp cơ bản.",
      "Lớp 9": "Ngành nghề & ứng dụng tin học; khai thác thông tin & giải quyết vấn đề có dữ liệu/bảng tính; hoàn thiện tư duy thuật toán & lập trình."
    }
  },
  {
    "id": "cong-nghe",
    "name": "Công nghệ",
    "icon": "🛠️",
    "group": "Khoa học & Công nghệ",
    "summary": "Kỹ thuật đời sống, nông – lâm – ngư nghiệp, vẽ kỹ thuật, điện và định hướng nghề.",
    "sampleLink": "https://vietjack.com/",
    "grades": {
      "Lớp 6": "Giới thiệu công nghệ, nhà ở thông minh, bảo quản & chế biến thực phẩm, trang phục & thời trang.",
      "Lớp 7": "Trồng trọt, lâm nghiệp, chăn nuôi và thủy sản theo hướng an toàn, bền vững.",
      "Lớp 8": "Vẽ kỹ thuật, cơ khí, kỹ thuật điện và an toàn điện trong gia đình.",
      "Lớp 9": "Định hướng nghề nghiệp kỹ thuật – công nghệ; thiết kế kỹ thuật, lắp đặt/sử dụng thiết bị điện hoặc chọn nghề phù hợp."
    }
  },
  {
    "id": "the-chat",
    "name": "Giáo dục thể chất",
    "icon": "🏃",
    "group": "Thể chất & Nghệ thuật",
    "summary": "Vệ sinh luyện tập, phòng chấn thương, đội hình đội ngũ và các môn thể thao.",
    "sampleLink": "https://vietjack.com/",
    "grades": {
      "Lớp 6": "Vệ sinh luyện tập, đội hình đội ngũ, bài thể dục phát triển chung và làm quen các môn thể thao cơ bản.",
      "Lớp 7": "Tăng thể lực, kỹ thuật động tác cơ bản và luật chơi các môn thể thao theo điều kiện nhà trường.",
      "Lớp 8": "Phối hợp vận động, rèn sức bền – sức nhanh – khéo léo và phòng tránh chấn thương khi tập luyện.",
      "Lớp 9": "Hoàn thiện kỹ năng vận động, nâng cao thể lực tổng hợp và duy trì thói quen rèn luyện sức khỏe lâu dài."
    }
  },
  {
    "id": "nghe-thuat",
    "name": "Nghệ thuật (Âm nhạc & Mĩ thuật)",
    "icon": "🎨",
    "group": "Thể chất & Nghệ thuật",
    "summary": "Ca hát, nhạc cụ, cảm thụ âm nhạc, tạo hình 2D/3D và mĩ thuật ứng dụng.",
    "sampleLink": "https://vietjack.com/",
    "grades": {
      "Lớp 6": "Hát, tiết tấu/giai điệu cơ bản, đọc nhạc, nghe nhạc; tạo hình 2D/3D đơn giản và cảm nhận tác phẩm mĩ thuật.",
      "Lớp 7": "Mở rộng kỹ thuật hát/nhạc cụ, thường thức âm nhạc; mĩ thuật ứng dụng trong đời sống và trang trí.",
      "Lớp 8": "Biểu diễn & cảm thụ âm nhạc sâu hơn; thiết kế, tạo hình và phân tích tác phẩm mĩ thuật.",
      "Lớp 9": "Cảm thụ & sáng tạo nghệ thuật tổng hợp, định hướng sở thích và mĩ thuật ứng dụng thực tiễn."
    }
  },
  {
    "id": "hdtn-hn",
    "name": "HĐ trải nghiệm, hướng nghiệp",
    "icon": "🧭",
    "group": "Hoạt động giáo dục",
    "summary": "Khám phá bản thân, gắn kết gia đình – cộng đồng và định hướng nghề nghiệp.",
    "sampleLink": "https://vietjack.com/",
    "grades": {
      "Lớp 6": "Thích nghi môi trường THCS, khám phá bản thân, chăm sóc gia đình và tham gia hoạt động tập thể.",
      "Lớp 7": "Rèn nề nếp, giao tiếp – hợp tác, giữ gìn cảnh quan môi trường và bước đầu tìm hiểu nghề nghiệp.",
      "Lớp 8": "Quản lý cảm xúc & thời gian, trách nhiệm cộng đồng, tìm hiểu đặc trưng các nhóm nghề.",
      "Lớp 9": "Hoàn thiện bản thân, thích ứng áp lực học tập, xây dựng kế hoạch học tập & hướng nghiệp sau THCS."
    }
  },
  {
    "id": "dia-phuong",
    "name": "Nội dung giáo dục địa phương",
    "icon": "🏛️",
    "group": "Hoạt động giáo dục",
    "summary": "Lịch sử, văn hóa, địa lý, kinh tế – xã hội và môi trường đặc thù của địa phương.",
    "sampleLink": "https://vietjack.com/",
    "grades": {
      "Lớp 6": "Di tích lịch sử – văn hóa, danh lam thắng cảnh và nét sinh hoạt truyền thống nơi sinh sống.",
      "Lớp 7": "Nhân vật lịch sử, lễ hội, làng nghề và đặc điểm tự nhiên nổi bật của địa phương.",
      "Lớp 8": "Biến đổi lịch sử – địa lý địa phương qua các giai đoạn và vấn đề bảo vệ môi trường tại chỗ.",
      "Lớp 9": "Định hướng phát triển kinh tế – xã hội, văn hóa và cơ hội nghề nghiệp tại địa phương."
    }
  }
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lessons: [] };
    const parsed = JSON.parse(raw);
    return { lessons: Array.isArray(parsed.lessons) ? parsed.lessons : [] };
  } catch {
    return { lessons: [] };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayISO() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now.toISOString().slice(0, 10);
}

function addDaysISO(days) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function escapeHTML(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function createLesson({ title, subjectName, grade, link, note }) {
  const state = loadState();
  state.lessons.unshift({
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: title.trim(),
    subjectName: subjectName.trim(),
    grade,
    link: link.trim(),
    note: note.trim(),
    step: 0,
    nextDate: addDaysISO(INTERVALS[0]),
    done: false
  });
  saveState(state);
}

function markReviewed(id) {
  const state = loadState();
  const item = state.lessons.find((l) => l.id === id);
  if (!item || item.done) return;
  if (item.step < INTERVALS.length - 1) {
    item.step += 1;
    item.nextDate = addDaysISO(INTERVALS[item.step]);
  } else {
    item.done = true;
    item.nextDate = "Hoàn tất 5 mốc (30 ngày)";
  }
  saveState(state);
}

function removeLesson(id) {
  const state = loadState();
  state.lessons = state.lessons.filter((l) => l.id !== id);
  saveState(state);
}
