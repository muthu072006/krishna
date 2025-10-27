const quizData = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    correct: 3,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Syntax",
      "Computer Styling System",
    ],
    correct: 1,
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    options: ["<scripting>", "<javascript>", "<js>", "<script>"],
    correct: 3,
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Netscape", "Google", "Microsoft", "Apple"],
    correct: 0,
  },
];

const startScreen = document.getElementById("start-screen");
const quizContainer = document.getElementById("quiz-container");
const resultScreen = document.getElementById("result-screen");
const historyScreen = document.getElementById("history-screen");

const quizEl = document.getElementById("quiz");
const progress = document.getElementById("progress");
const timeEl = document.getElementById("time");
const nextBtn = document.getElementById("next-btn");
const resultTitle = document.getElementById("result-title");
const resultText = document.getElementById("result-text");
const scoreEl = document.getElementById("score");
const totalEl = document.getElementById("total");
const historyList = document.getElementById("history-list");

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

function startQuiz() {
  startScreen.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  const q = quizData[currentQuestion];
  quizEl.innerHTML = `
    <div class="question">
      <h3>${q.question}</h3>
      <div class="options">
        ${q.options
          .map(
            (opt, i) => `
            <input type="radio" id="opt${i}" name="answer" value="${i}">
            <label for="opt${i}">${opt}</label>
          `
          )
          .join("")}
      </div>
    </div>
  `;

  progress.style.width = `${(currentQuestion / quizData.length) * 100}%`;
  resetTimer();
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = 15;
  timeEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function nextQuestion() {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (selected && parseInt(selected.value) === quizData[currentQuestion].correct) {
    score++;
  }
  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  clearInterval(timer);
  quizContainer.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  progress.style.width = "100%";
  const emoji = score === quizData.length ? "🏆" : score >= 2 ? "😊" : "😢";
  resultTitle.textContent = `${emoji} Quiz Completed!`;
  resultText.textContent =
    score === quizData.length
      ? "Perfect Score! Excellent job!"
      : score >= 2
      ? "Nice work! You did well!"
      : "Keep practicing and you’ll improve!";

  scoreEl.textContent = score;
  totalEl.textContent = quizData.length;

  saveResult();
}

function saveResult() {
  const stored = JSON.parse(localStorage.getItem("quizHistory")) || [];
  const result = {
    date: new Date().toLocaleString(),
    score,
    total: quizData.length,
  };
  stored.push(result);
  localStorage.setItem("quizHistory", JSON.stringify(stored));
}

function showHistory() {
  historyList.innerHTML = "";
  const stored = JSON.parse(localStorage.getItem("quizHistory")) || [];
  if (stored.length === 0) {
    historyList.innerHTML = "<li>No past attempts yet.</li>";
  } else {
    stored.forEach((r) => {
      const li = document.createElement("li");
      li.textContent = `${r.date} → ${r.score}/${r.total}`;
      historyList.appendChild(li);
    });
  }
  resultScreen.classList.add("hidden");
  historyScreen.classList.remove("hidden");
}

function backToResults() {
  historyScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  loadQuestion();
}

document.getElementById("start-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
document.getElementById("restart-btn").addEventListener("click", restartQuiz);
document.getElementById("history-btn").addEventListener("click", showHistory);
document.getElementById("back-btn").addEventListener("click", backToResults);
