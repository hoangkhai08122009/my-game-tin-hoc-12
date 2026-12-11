// =========================================================================
// BỘ CÂU HỎI TIN HỌC 12 - BÀI 13: KHÁI NIỆM, VAI TRÒ CỦA CSS (KẾT NỐI TRI THỨC)
// =========================================================================
const QUIZ_QUESTIONS = [
  {
    id: 1,
    type: "mcq",
    part: "Phần I • Trắc nghiệm nhiều lựa chọn",
    question: "Câu 1. Ngôn ngữ CSS được dùng để làm gì trong thiết kế trang web?",
    options: [
      "Tạo cấu trúc văn bản cho trang web.",
      "Định dạng, trang trí giao diện (màu sắc, phông chữ, bố cục) cho trang web.",
      "Lưu trữ thông tin người dùng.",
      "Tạo kết nối mạng cho máy tính."
    ],
    correctIndex: 1,
    explanation: "Đáp án B: CSS (Cascading Style Sheets) dùng để định dạng, trình bày giao diện cho các phần tử HTML."
  },
  {
    id: 2,
    type: "mcq",
    part: "Phần I • Trắc nghiệm nhiều lựa chọn",
    question: "Câu 2. Có mấy cách thiết lập CSS thông dụng cho một trang web?",
    options: [
      "1 cách.",
      "2 cách.",
      "3 cách (CSS nội tuyến, CSS trong, CSS ngoài).",
      "4 cách."
    ],
    correctIndex: 2,
    explanation: "Đáp án C: Có 3 cách thiết lập CSS thông dụng là Inline CSS (nội tuyến), Internal CSS (trong) và External CSS (ngoài)."
  },
  {
    id: 3,
    type: "mcq",
    part: "Phần I • Trắc nghiệm nhiều lựa chọn",
    question: "Câu 3. Tệp tin chứa mã định dạng CSS bên ngoài thường có phần mở rộng (đuôi tệp) là gì?",
    options: [
      ".html",
      ".css",
      ".doc",
      ".exe"
    ],
    correctIndex: 1,
    explanation: "Đáp án B: Tệp định dạng CSS ngoài có phần mở rộng là .css (ví dụ: style.css)."
  },
  {
    id: 4,
    type: "mcq",
    part: "Phần I • Trắc nghiệm nhiều lựa chọn",
    question: "Câu 4. Trong quy tắc CSS bên dưới, phần color: green; được gọi là gì?",
    code: "h1 { color: green; }",
    options: [
      "Bộ chọn (selector).",
      "Tên thẻ HTML.",
      "Vùng mô tả (declaration block).",
      "Đường dẫn tệp."
    ],
    correctIndex: 2,
    explanation: "Đáp án C: Trong quy tắc CSS, h1 là bộ chọn (selector), còn phần đặt trong cặp dấu ngoặc nhọn { color: green; } là vùng mô tả."
  },
  {
    id: 5,
    type: "mcq",
    part: "Phần I • Trắc nghiệm nhiều lựa chọn",
    question: "Câu 5. Để viết CSS trực tiếp bên trong một thẻ HTML cụ thể, ta dùng thuộc tính nào?",
    options: [
      "style",
      "font",
      "design",
      "format"
    ],
    correctIndex: 0,
    explanation: "Đáp án A: Ta sử dụng thuộc tính style trực tiếp trong thẻ mở HTML (ví dụ: <p style='color:red;'>)."
  },
  {
    id: 6,
    type: "mcq",
    part: "Phần I • Trắc nghiệm nhiều lựa chọn",
    question: "Câu 6. Trong cú pháp CSS, dấu nào dùng để ngăn cách giữa tên thuộc tính và giá trị của thuộc tính đó?",
    options: [
      "Dấu bằng ( = )",
      "Dấu hai chấm (:)",
      "Dấu gạch ngang ( - )",
      "Dấu hỏi chấm (?)"
    ],
    correctIndex: 1,
    explanation: "Đáp án B: Tên thuộc tính và giá trị được ngăn cách bởi dấu hai chấm (:), ví dụ color: green;."
  },
  {
    id: 7,
    type: "tf",
    part: "Phần II • Trắc nghiệm Đúng/Sai",
    question: "Câu 7. Khi tìm hiểu về những khái niệm cơ bản của CSS, các phát biểu sau đây là Đúng hay Sai?",
    statements: [
      {
        key: "a",
        text: "CSS là viết tắt của cụm từ Cascading Style Sheets.",
        answer: true,
        explain: "Đúng. CSS là viết tắt của Cascading Style Sheets."
      },
      {
        key: "b",
        text: "Một quy tắc CSS bắt buộc phải có bộ chọn để xác định phần tử HTML nào sẽ được áp dụng định dạng.",
        answer: true,
        explain: "Đúng. Bộ chọn (selector) xác định đối tượng thẻ HTML chịu tác động của vùng mô tả."
      },
      {
        key: "c",
        text: "Khi dùng CSS trong (Internal CSS), ta viết các quy tắc định dạng bên trong cặp thẻ <style></style>.",
        answer: true,
        explain: "Đúng. CSS trong được đặt trong cặp thẻ <style>...</style> thường nằm ở phần <head>."
      },
      {
        key: "d",
        text: "CSS ngoài (External CSS) chỉ áp dụng được cho duy nhất một trang HTML.",
        answer: false,
        explain: "Sai. Một tệp CSS ngoài (.css) có thể liên kết và dùng chung cho nhiều trang HTML khác nhau."
      }
    ]
  }
];

const STORAGE_KEY = "css_studio_12_leaderboard_v1";

// =========================================================================
// TRẠNG THÁI ỨNG DỤNG
// =========================================================================
let state = {
  studentName: "",
  studentClass: "",
  currentIndex: 0,
  startTime: 0,
  penaltySeconds: 0,
  correctCount: 0,
  totalItems: 10,
  timerInterval: null,
  answeredCurrent: false,
  tfSelections: { a: null, b: null, c: null, d: null },
  latestResultId: null
};

// =========================================================================
// DOM ELEMENTS
// =========================================================================
const viewStudent = document.getElementById("viewStudent");
const viewTeacher = document.getElementById("viewTeacher");
const btnModeStudent = document.getElementById("btnModeStudent");
const btnModeTeacher = document.getElementById("btnModeTeacher");

const studentJoinCard = document.getElementById("studentJoinCard");
const studentQuizCard = document.getElementById("studentQuizCard");
const studentResultCard = document.getElementById("studentResultCard");
const personalResultBox = document.getElementById("personalResultBox");

const joinForm = document.getElementById("joinForm");
const hudProgress = document.getElementById("hudProgress");
const hudPart = document.getElementById("hudPart");
const hudTimer = document.getElementById("hudTimer");
const progressBar = document.getElementById("progressBar");
const penaltyToast = document.getElementById("penaltyToast");

const questionTitle = document.getElementById("questionTitle");
const questionCode = document.getElementById("questionCode");
const mcqOptions = document.getElementById("mcqOptions");
const tfContainer = document.getElementById("tfContainer");
const feedbackBanner = document.getElementById("feedbackBanner");

const btnSubmitTF = document.getElementById("btnSubmitTF");
const btnNextQuestion = document.getElementById("btnNextQuestion");

// =========================================================================
// CHUYỂN CHẾ ĐỘ HỌC SINH / GIÁO VIÊN
// =========================================================================
btnModeStudent.addEventListener("click", () => {
  btnModeStudent.classList.add("active");
  btnModeTeacher.classList.remove("active");
  viewStudent.classList.remove("hidden");
  viewTeacher.classList.add("hidden");
});

btnModeTeacher.addEventListener("click", () => {
  btnModeTeacher.classList.add("active");
  btnModeStudent.classList.remove("active");
  viewTeacher.classList.remove("hidden");
  viewStudent.classList.add("hidden");
  renderLeaderboard();
});

// =========================================================================
// QUẢN LÝ BẢNG XẾP HẠNG (LOCALSTORAGE)
// =========================================================================
function getLeaderboard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLeaderboardEntry(entry) {
  const list = getLeaderboard();
  list.push(entry);
  list.sort((a, b) => {
    if (b.correctCount !== a.correctCount) {
      return b.correctCount - a.correctCount;
    }
    return a.totalTime - b.totalTime;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  return list;
}

function formatSeconds(sec) {
  return `${sec.toFixed(2)}s`;
}

function renderLeaderboard() {
  const list = getLeaderboard();
  const countBadge = document.getElementById("totalPlayersBadge");
  if (countBadge) countBadge.textContent = `${list.length} lượt chơi`;

  renderPodiumAndList(list, "podiumContainer", "leaderboardList");
  renderPodiumAndList(list, "teacherPodium", "teacherLbList");
}

function renderPodiumAndList(list, podiumId, listId) {
  const podiumEl = document.getElementById(podiumId);
  const listEl = document.getElementById(listId);
  if (!podiumEl || !listEl) return;

  if (list.length === 0) {
    podiumEl.innerHTML = "";
    listEl.innerHTML = `<div class="empty-state">Chưa có học sinh nào hoàn thành. Hãy quét mã QR để trở thành người đầu tiên!</div>`;
    return;
  }

  const medals = ["🥇", "🥈", "🥉"];
  const top3 = list.slice(0, 3);
  podiumEl.innerHTML = top3
    .map(
      (item, idx) => `
      <div class="podium-card rank-${idx + 1}">
        <div class="podium-medal">${medals[idx]}</div>
        <div class="podium-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</div>
        <div class="podium-class">Lớp ${escapeHtml(item.className)} • ${item.correctCount}/10</div>
        <div class="podium-time">${formatSeconds(item.totalTime)}</div>
      </div>
    `
    )
    .join("");

  listEl.innerHTML = list
    .map((item, idx) => {
      const isMe = item.id === state.latestResultId;
      return `
        <div class="lb-row ${isMe ? "highlight-me" : ""}">
          <div class="lb-left">
            <span class="lb-rank">#${idx + 1}</span>
            <div class="lb-info">
              <strong>${escapeHtml(item.name)} ${isMe ? "(Bạn)" : ""}</strong>
              <span>Lớp ${escapeHtml(item.className)} • Đúng ${item.correctCount}/10 ý</span>
            </div>
          </div>
          <div class="lb-score">
            <strong>${formatSeconds(item.totalTime)}</strong>
            <span>Phạt +${item.penalty.toFixed(0)}s</span>
          </div>
        </div>
      `;
    })
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// =========================================================================
// LOGIC TRÒ CHƠI HỌC SINH
// =========================================================================
joinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameVal = document.getElementById("studentName").value.trim();
  const classVal = document.getElementById("studentClass").value.trim();
  if (!nameVal || !classVal) return;

  state.studentName = nameVal;
  state.studentClass = classVal;
  state.currentIndex = 0;
  state.penaltySeconds = 0;
  state.correctCount = 0;
  state.startTime = performance.now();

  studentJoinCard.classList.add("hidden");
  studentResultCard.classList.add("hidden");
  studentQuizCard.classList.remove("hidden");

  startTimer();
  renderQuestion();
});

document.getElementById("btnViewBoardQuick").addEventListener("click", () => {
  studentJoinCard.classList.add("hidden");
  studentQuizCard.classList.add("hidden");
  personalResultBox.classList.add("hidden");
  studentResultCard.classList.remove("hidden");
  renderLeaderboard();
});

document.getElementById("btnPlayAgain").addEventListener("click", () => {
  studentResultCard.classList.add("hidden");
  personalResultBox.classList.remove("hidden");
  studentJoinCard.classList.remove("hidden");
});

function startTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    const elapsed = (performance.now() - state.startTime) / 1000 + state.penaltySeconds;
    hudTimer.textContent = formatSeconds(elapsed);
  }, 50);
}

function triggerPenalty(sec) {
  state.penaltySeconds += sec;
  penaltyToast.textContent = `+${sec.toFixed(2)}s phạt thời gian!`;
  penaltyToast.classList.remove("hidden");
  setTimeout(() => {
    penaltyToast.classList.add("hidden");
  }, 1500);
}

function renderQuestion() {
  const q = QUIZ_QUESTIONS[state.currentIndex];
  state.answeredCurrent = false;

  hudProgress.textContent = `Câu ${state.currentIndex + 1} / ${QUIZ_QUESTIONS.length}`;
  hudPart.textContent = q.part;
  progressBar.style.width = `${((state.currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`;

  questionTitle.textContent = q.question;
  if (q.code) {
    questionCode.textContent = q.code;
    questionCode.classList.remove("hidden");
  } else {
    questionCode.classList.add("hidden");
  }

  feedbackBanner.classList.add("hidden");
  btnNextQuestion.classList.add("hidden");
  btnSubmitTF.classList.add("hidden");

  if (q.type === "mcq") {
    mcqOptions.classList.remove("hidden");
    tfContainer.classList.add("hidden");
    renderMcqOptions(q);
  } else {
    mcqOptions.classList.add("hidden");
    tfContainer.classList.remove("hidden");
    renderTfQuestion(q);
  }
}

function renderMcqOptions(q) {
  const letters = ["A", "B", "C", "D"];
  mcqOptions.innerHTML = q.options
    .map(
      (opt, idx) => `
      <button type="button" class="option-btn" data-index="${idx}">
        <span class="option-key">${letters[idx]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `
    )
    .join("");

  mcqOptions.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleMcqAnswer(Number(btn.dataset.index)));
  });
}

function handleMcqAnswer(selectedIndex) {
  if (state.answeredCurrent) return;
  state.answeredCurrent = true;

  const q = QUIZ_QUESTIONS[state.currentIndex];
  const buttons = mcqOptions.querySelectorAll(".option-btn");

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex) {
      btn.classList.add("wrong");
    }
  });

  if (selectedIndex === q.correctIndex) {
    state.correctCount += 1;
    feedbackBanner.className = "feedback-banner ok";
    feedbackBanner.textContent = `Chính xác! ${q.explanation}`;
  } else {
    triggerPenalty(3);
    feedbackBanner.className = "feedback-banner bad";
    feedbackBanner.textContent = `Chưa đúng (+3.00s phạt). ${q.explanation}`;
  }

  feedbackBanner.classList.remove("hidden");
  btnNextQuestion.textContent =
    state.currentIndex === QUIZ_QUESTIONS.length - 1 ? "Hoàn thành & Xem xếp hạng →" : "Câu tiếp theo →";
  btnNextQuestion.classList.remove("hidden");
}

function renderTfQuestion(q) {
  state.tfSelections = { a: null, b: null, c: null, d: null };

  tfContainer.innerHTML = q.statements
    .map(
      (st) => `
      <div class="tf-item" id="tf-row-${st.key}">
        <div class="tf-statement">
          <strong>${st.key})</strong> ${escapeHtml(st.text)}
        </div>
        <div class="tf-choices">
          <button type="button" class="tf-choice-btn" data-key="${st.key}" data-val="true">Đúng</button>
          <button type="button" class="tf-choice-btn" data-key="${st.key}" data-val="false">Sai</button>
        </div>
        <div class="tf-explain hidden" id="tf-exp-${st.key}"></div>
      </div>
    `
    )
    .join("");

  tfContainer.querySelectorAll(".tf-choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.answeredCurrent) return;
      const key = btn.dataset.key;
      const val = btn.dataset.val === "true";
      state.tfSelections[key] = val;

      const row = document.getElementById(`tf-row-${key}`);
      row.querySelectorAll(".tf-choice-btn").forEach((b) => {
        b.classList.remove("selected-true", "selected-false");
      });
      btn.classList.add(val ? "selected-true" : "selected-false");

      const allChosen = Object.values(state.tfSelections).every((v) => v !== null);
      if (allChosen) {
        btnSubmitTF.classList.remove("hidden");
      }
    });
  });
}

btnSubmitTF.addEventListener("click", () => {
  if (state.answeredCurrent) return;
  state.answeredCurrent = true;
  btnSubmitTF.classList.add("hidden");

  const q = QUIZ_QUESTIONS[state.currentIndex];
  let wrongSubCount = 0;

  q.statements.forEach((st) => {
    const userVal = state.tfSelections[st.key];
    const isRight = userVal === st.answer;
    const expEl = document.getElementById(`tf-exp-${st.key}`);

    if (isRight) {
      state.correctCount += 1;
      expEl.className = "tf-explain ok";
      expEl.textContent = `✓ ${st.explain}`;
    } else {
      wrongSubCount += 1;
      expEl.className = "tf-explain bad";
      expEl.textContent = `✕ ${st.explain}`;
    }
    expEl.classList.remove("hidden");
  });

  if (wrongSubCount > 0) {
    const pen = wrongSubCount * 2;
    triggerPenalty(pen);
    feedbackBanner.className = "feedback-banner bad";
    feedbackBanner.textContent = `Bạn đúng ${4 - wrongSubCount}/4 ý (+${pen.toFixed(2)}s phạt cho ${wrongSubCount} ý sai).`;
  } else {
    feedbackBanner.className = "feedback-banner ok";
    feedbackBanner.textContent = "Xuất sắc! Bạn trả lời đúng cả 4/4 ý của Câu 7.";
  }

  feedbackBanner.classList.remove("hidden");
  btnNextQuestion.textContent = "Hoàn thành & Xem xếp hạng →";
  btnNextQuestion.classList.remove("hidden");
});

btnNextQuestion.addEventListener("click", () => {
  if (state.currentIndex < QUIZ_QUESTIONS.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  clearInterval(state.timerInterval);
  const rawSeconds = (performance.now() - state.startTime) / 1000;
  const totalTime = rawSeconds + state.penaltySeconds;
  const entryId = Date.now().toString();
  state.latestResultId = entryId;

  saveLeaderboardEntry({
    id: entryId,
    name: state.studentName,
    className: state.studentClass,
    correctCount: state.correctCount,
    penalty: state.penaltySeconds,
    totalTime: Number(totalTime.toFixed(2))
  });

  studentQuizCard.classList.add("hidden");
  personalResultBox.classList.remove("hidden");
  studentResultCard.classList.remove("hidden");

  document.getElementById("resStudentName").textContent = `${state.studentName} • Lớp ${state.studentClass}`;
  document.getElementById("resTotalTime").textContent = formatSeconds(totalTime);
  document.getElementById("resAccuracy").textContent = `${state.correctCount}/10 ý`;
  document.getElementById("resPenalty").textContent = `+${state.penaltySeconds.toFixed(2)}s`;

  renderLeaderboard();

  if (typeof confetti === "function") {
    confetti({
      particleCount: 80,
      spread: 65,
      origin: { y: 0.6 }
    });
  }
}

// =========================================================================
// QR CODE & CÔNG CỤ GIÁO VIÊN
// =========================================================================
let qrInstance = null;
const customGameUrlInput = document.getElementById("customGameUrl");
const qrcodeBox = document.getElementById("qrcodeBox");

function generateQrCode(url) {
  qrcodeBox.innerHTML = "";
  const targetUrl = url || window.location.href;
  qrInstance = new QRCode(qrcodeBox, {
    text: targetUrl,
    width: 210,
    height: 210,
    colorDark: "#090d16",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
}

document.getElementById("btnUpdateQr").addEventListener("click", () => {
  const val = customGameUrlInput.value.trim();
  if (val) {
    generateQrCode(val);
  }
});

document.getElementById("btnDownloadQr").addEventListener("click", () => {
  const canvas = qrcodeBox.querySelector("canvas");
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = "Ma-QR-Tro-Choi-CSS-12.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

document.getElementById("btnCopyUrl").addEventListener("click", async () => {
  const urlToCopy = customGameUrlInput.value.trim() || window.location.href;
  try {
    await navigator.clipboard.writeText(urlToCopy);
    const btn = document.getElementById("btnCopyUrl");
    const oldText = btn.textContent;
    btn.textContent = "Đã sao chép!";
    setTimeout(() => (btn.textContent = oldText), 1500);
  } catch (err) {
    alert("Link trò chơi: " + urlToCopy);
  }
});

document.getElementById("btnClearBoard").addEventListener("click", () => {
  if (confirm("Bạn có chắc muốn xóa toàn bộ bảng xếp hạng để bắt đầu lượt chơi mới?")) {
    localStorage.removeItem(STORAGE_KEY);
    state.latestResultId = null;
    renderLeaderboard();
  }
});

// Khởi 
