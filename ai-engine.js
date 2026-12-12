// Bộ xử lý AI Gia Sư (Hỗ trợ cả Offline THCS + Kết nối Gemini/OpenAI API thật)
// Tác giả: HUỲNH HẢI YẾN

const CHAT_KEY = "ai_thcs_chat_yhh_v1";
const EB_KEY = "ai_thcs_eb_yhh_v1";
const API_CFG_KEY = "ai_thcs_cfg_yhh_v1";

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Điều hướng Tabs
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Cập nhật badge trạng thái AI
function updateModeBadge() {
  const cfg = loadJSON(API_CFG_KEY, { provider: "offline", key: "" });
  const badge = document.getElementById("ai-mode-badge");
  if (cfg.provider === "gemini" && cfg.key) {
    badge.textContent = "✨ Đang kết nối Google Gemini API";
  } else if (cfg.provider === "openai" && cfg.key) {
    badge.textContent = "✨ Đang kết nối OpenAI API";
  } else {
    badge.textContent = "🟢 Chế độ AI Offline tích hợp sẵn";
  }
}

// Bộ trả lời AI Offline thông minh theo ngữ cảnh Môn + Lớp + Từ khoá
function generateOfflineAIReply(userText, grade, subject) {
  const q = userText.toLowerCase();
  const subData = THCS_KB[subject];

  if (q.includes("ebbinghaus") || q.includes("nhớ lâu") || q.includes("chu kỳ")) {
    return (
      `🧠 **Phương pháp Đường cong quên lãng Ebbinghaus:**\n` +
      `Sau khi học, não bộ quên nhanh nhất trong 24 giờ đầu. Để giữ kiến thức vào trí nhớ dài hạn, bạn ôn lại đúng 5 mốc vàng:\n` +
      `• **Mốc 1 (+1 ngày):** Gợi nhớ lại ý chính ngay hôm sau.\n` +
      `• **Mốc 2 (+3 ngày):** Củng cố công thức & ví dụ mẫu.\n` +
      `• **Mốc 3 (+7 ngày):** Làm bài tập vận dụng không nhìn vở.\n` +
      `• **Mốc 4 (+14 ngày):** Kiểm tra chéo các dạng bài dễ nhầm.\n` +
      `• **Mốc 5 (+30 ngày):** Hệ thống hóa thành sơ đồ tư duy.\n\n` +
      `👉 Bạn có thể chuyển sang tab **📅 Lịch ôn Ebbinghaus** để lưu bài vừa học và hẹn tự động!`
    );
  }

  if (q.includes("tóm tắt") || q.includes("trọng tâm")) {
    const sum = subData?.summary?.[grade] || `Chương trình ${subject} ${grade} gồm các chuyên đề lý thuyết nền tảng, bài tập vận dụng và thực hành kiểm tra định kỳ.`;
    return `📌 **Trọng tâm ${subject} (${grade}):**\n${sum}\n\n💡 Bạn muốn mình liệt kê công thức/quy tắc quan trọng hay tạo câu hỏi trắc nghiệm cho môn này?`;
  }

  if (q.includes("công thức") || q.includes("quy tắc") || q.includes("vàng")) {
    const list = subData?.formulas;
    if (list && list.length) {
      return `📐 **5 Công thức / Quy tắc vàng môn ${subject}:**\n` + list.join("\n");
    }
    return `📘 Với môn **${subject} (${grade})**, bạn nên chia kiến thức thành 3 cột: (1) Khái niệm cốt lõi – (2) Dấu hiệu nhận biết – (3) Ví dụ minh họa thực tế.`;
  }

  if (q.includes("đố") || q.includes("thử sức") || q.includes("câu hỏi")) {
    const pool = subData?.quizzes || THCS_KB["Toán học"].quizzes;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    return (
      `⚡ **Câu hỏi thử sức nhanh (${subject}):**\n${pick.q}\n` +
      pick.opts.map((o, i) => `   ${String.fromCharCode(65 + i)}. ${o}`).join("\n") +
      `\n\n✅ **Đáp án đúng:** ${String.fromCharCode(65 + pick.ans)} (${pick.opts[pick.ans]})\n📖 **Giải thích:** ${pick.exp}`
    );
  }

  if (q.includes("viète") || q.includes("viet")) {
    return `📐 **Định lí Viète (Toán 9):**\nNếu phương trình bậc hai $ax^2 + bx + c = 0$ ($a \neq 0$) có hai nghiệm $x_1, x_2$ thì:\n• Tổng hai nghiệm: $x_1 + x_2 = -b/a$\n• Tích hai nghiệm: $x_1 \cdot x_2 = c/a$\n• Nhẩm nghiệm nhanh: Nếu $a + b + c = 0 \Rightarrow x_1 = 1, x_2 = c/a$. Nếu $a - b + c = 0 \Rightarrow x_1 = -1, x_2 = -c/a$.`;
  }

  if (q.includes("điều kiện") || q.includes("if")) {
    return `🌐 **Câu điều kiện Tiếng Anh (Conditional Sentences):**\n• **Loại 1 (Có thật ở hiện tại/tương lai):** If + S + V(s/es), S + will/can + V-inf.\n• **Loại 2 (Không có thật ở hiện tại):** If + S + V2/ed (were), S + would/could + V-inf.\n• **Mẹo:** Unless = If ... not (Trừ khi).`;
  }

  return (
    `🤖 **AI Gia Sư (${subject} - ${grade}) đã nhận câu hỏi:** "${userText}"\n\n` +
    `Gợi ý cách giải quyết nhanh:\n` +
    `1. Xác định từ khóa và dữ kiện đề bài thuộc chuyên đề nào trong **${subject} ${grade}**.\n` +
    `2. Đối chiếu với công thức/quy tắc chuẩn (bấm nút **"📐 Công thức / Quy tắc vàng"** phía trên để xem nhanh).\n` +
    `3. Nếu bạn muốn AI giải chi tiết từng bước mọi bài toán/văn/anh tự luận phức tạp, hãy vào tab **🔑 Kết nối API AI thật** và dán Gemini API Key miễn phí của bạn!`
  );
}

// Gọi API AI thật nếu người dùng đã cấu hình Key
async function askAI(userText, grade, subject) {
  const cfg = loadJSON(API_CFG_KEY, { provider: "offline", key: "" });
  const systemPrompt = `Bạn là AI Gia Sư THCS thân thiện, thông minh do Huỳnh Hải Yến phát triển. Học sinh đang học ${subject} ${grade} tại Việt Nam (chương trình GDPT 2018). Hãy giải thích ngắn gọn, rõ ràng, dễ hiểu, từng bước.`;

  if (cfg.provider === "gemini" && cfg.key) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(cfg.key)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${systemPrompt}\n\nCâu hỏi của học sinh: ${userText}` }] }]
        })
      }
    );
    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (reply) return reply;
    throw new Error(data?.error?.message || "Không nhận được phản hồi từ Gemini API.");
  }

  if (cfg.provider === "openai" && cfg.key) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cfg.key}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userText }
        ]
      })
    });
    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content;
    if (reply) return reply;
    throw new Error(data?.error?.message || "Không nhận được phản hồi từ OpenAI API.");
  }

  return generateOfflineAIReply(userText, grade, subject);
}

// Render lịch sử Chat
function renderChat() {
  const box = document.getElementById("chat-box");
  const history = loadJSON(CHAT_KEY, [
    {
      role: "ai",
      text: "Xin chào! Mình là AI Gia Sư THCS (tác giả: HUỲNH HẢI YẾN) 🤖\nHãy chọn Khối lớp và Môn học ở cột bên trái, sau đó đặt câu hỏi hoặc chọn nhanh gợi ý phía trên nhé!"
    }
  ]);

  box.innerHTML = history
    .map(
      (m) => `
      <div class="msg ${m.role}">
        <div class="msg-meta">${m.role === "ai" ? "🤖 AI Gia Sư THCS" : "🎓 Bạn"}</div>
        <div>${m.text.replace(/</g, "&lt;")}</div>
      </div>
    `
    )
    .join("");
  box.scrollTop = box.scrollHeight;
}

async function handleSendPrompt(text) {
  const grade = document.getElementById("sel-grade").value;
  const subject = document.getElementById("sel-subject").value;
  const history = loadJSON(CHAT_KEY, []);
  history.push({ role: "user", text });
  saveJSON(CHAT_KEY, history);
  renderChat();

  try {
    const reply = await askAI(text, grade, subject);
    history.push({ role: "ai", text: reply });
  } catch (err) {
    history.push({
      role: "ai",
      text: `⚠️ Lỗi kết nối API (${err.message}). Đang chuyển sang trả lời bằng chế độ Offline:\n\n${generateOfflineAIReply(text, grade, subject)}`
    });
  }
  saveJSON(CHAT_KEY, history);
  renderChat();
}

document.getElementById("chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  handleSendPrompt(text);
});

document.querySelectorAll(".prompt-chip").forEach((chip) => {
  chip.addEventListener("click", () => handleSendPrompt(chip.dataset.prompt));
});

document.getElementById("btn-clear-chat").addEventListener("click", () => {
  localStorage.removeItem(CHAT_KEY);
  renderChat();
});

// Tab 2: Luyện đề trắc nghiệm nhanh
function renderQuiz() {
  const subject = document.getElementById("sel-subject").value;
  const container = document.getElementById("quiz-container");
  const pool = THCS_KB[subject]?.quizzes || [
    ...THCS_KB["Toán học"].quizzes,
    ...THCS_KB["Tiếng Anh"].quizzes,
    ...THCS_KB["Khoa học tự nhiên"].quizzes
  ];

  container.innerHTML = pool
    .map(
      (item, qIdx) => `
      <div class="quiz-card" data-qidx="${qIdx}">
        <strong>Câu ${qIdx + 1}: ${item.q}</strong>
        <div class="quiz-options">
          ${item.opts
            .map(
              (opt, oIdx) =>
                `<button type="button" class="opt-btn" data-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${opt}</button>`
            )
            .join("")}
        </div>
        <div class="quiz-explain" style="display:none;">💡 <strong>Giải thích:</strong> ${item.exp}</div>
      </div>
    `
    )
    .join("");

  container.querySelectorAll(".quiz-card").forEach((card) => {
    const qIdx = Number(card.dataset.qidx);
    const item = pool[qIdx];
    const buttons = card.querySelectorAll(".opt-btn");
    const explainEl = card.querySelector(".quiz-explain");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.opt);
        buttons.forEach((b, i) => {
          b.disabled = true;
          if (i === item.ans) b.classList.add("correct");
          else if (i === chosen) b.classList.add("wrong");
        });
        explainEl.style.display = "block";
      });
    });
  });
}

document.getElementById("btn-gen-quiz").addEventListener("click", renderQuiz);
document.getElementById("sel-subject").addEventListener("change", renderQuiz);

// Tab 3: Lịch ôn Ebbinghaus
const INTERVALS = [1, 3, 7, 14, 30];

function addDaysISO(days) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function renderEbbinghaus() {
  const list = loadJSON(EB_KEY, []);
  const box = document.getElementById("eb-list");
  if (!list.length) {
    box.innerHTML = `<div class="card-box muted-note">Chưa có bài ôn nào. Hãy nhập bài vừa học ở khung phía trên để AI hẹn nhắc theo chu kỳ 1 - 3 - 7 - 14 - 30 ngày!</div>`;
    return;
  }

  box.innerHTML = list
    .map(
      (item, idx) => `
      <div class="eb-item">
        <div>
          <span class="badge">${item.subject} · ${item.grade}</span>
          <span class="badge">${item.done ? "Hoàn tất 5 mốc" : `Mốc ${item.step + 1}/5 (sau ${INTERVALS[item.step]} ngày)`}</span>
          <div style="margin-top:6px;"><strong>${item.title}</strong></div>
          ${item.note ? `<div class="muted-note">${item.note}</div>` : ""}
          <div class="muted-note">Ngày ôn tiếp theo: <strong>${item.nextDate}</strong></div>
        </div>
        <div style="display:flex; gap:8px;">
          ${!item.done ? `<button type="button" class="btn-ok" data-eb-ok="${idx}">✓ Đã ôn</button>` : ""}
          <button type="button" class="btn-del" data-eb-del="${idx}">Xoá</button>
        </div>
      </div>
    `
    )
    .join("");

  box.querySelectorAll("[data-eb-ok]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.ebOk);
      const arr = loadJSON(EB_KEY, []);
      const it = arr[idx];
      if (it.step < INTERVALS.length - 1) {
        it.step += 1;
        it.nextDate = addDaysISO(INTERVALS[it.step]);
      } else {
        it.done = true;
        it.nextDate = "Đã ghi nhớ dài hạn";
      }
      saveJSON(EB_KEY, arr);
      renderEbbinghaus();
    });
  });

  box.querySelectorAll("[data-eb-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.ebDel);
      const arr = loadJSON(EB_KEY, []);
      arr.splice(idx, 1);
      saveJSON(EB_KEY, arr);
      renderEbbinghaus();
    });
  });
}

document.getElementById("eb-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const titleEl = document.getElementById("eb-title");
  const noteEl = document.getElementById("eb-note");
  const arr = loadJSON(EB_KEY, []);
  arr.unshift({
    title: titleEl.value.trim(),
    note: noteEl.value.trim(),
    subject: document.getElementById("sel-subject").value,
    grade: document.getElementById("sel-grade").value,
    step: 0,
    nextDate: addDaysISO(1),
    done: false
  });
  saveJSON(EB_KEY, arr);
  titleEl.value = "";
  noteEl.value = "";
  renderEbbinghaus();
});

// Tab 4: Lưu cấu hình API Key
const savedCfg = loadJSON(API_CFG_KEY, { provider: "offline", key: "" });
document.getElementById("api-provider").value = savedCfg.provider;
document.getElementById("api-key").value = savedCfg.key;

document.getElementById("btn-save-api").addEventListener("click", () => {
  const provider = document.getElementById("api-provider").value;
  const key = document.getElementById("api-key").value.trim();
  saveJSON(API_CFG_KEY, { provider, key });
  updateModeBadge();
  document.getElementById("api-save-msg").textContent = "✅ Đã lưu cấu hình AI trên trình duyệt của bạn!";
});

document.getElementById("btn-reset-api").addEventListener("click", () => {
  saveJSON(API_CFG_KEY, { provider: "offline", key: "" });
  document.getElementById("api-provider").value = "offline";
  document.getElementById("api-key").value = "";
  updateModeBadge();
  document.getElementById("api-save-msg").textContent = "🟢 Đã chuyển về chế độ AI Offline tích hợp sẵn.";
});

updateModeBadge();
renderChat();
renderQuiz();
renderEbbinghaus();
