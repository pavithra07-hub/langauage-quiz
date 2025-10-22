const quizData = [
  {
    question: "What is the German word for 'apple'?",
    options: ["Apfel", "Banane", "Orange", "Traube"],
    answer: "Apfel"
  },
  {
    question: "What is the French word for 'thank you'?",
    options: ["Hola", "Danke", "Merci", "Ciao"],
    answer: "Merci"
  },
  {
    question: "What does 'こんにちは' mean in Japanese?",
    options: ["Goodbye", "Hello", "Thank you", "Sorry"],
    answer: "Hello"
  },
  {
    question: "What is the Spanish word for 'water'?",
    options: ["Leche", "Agua", "Fuego", "Vino"],
    answer: "Agua"
  },
  {
    question: "What is 'book' in Hindi?",
    options: ["Kitaab", "Kursi", "Pankha", "Khaana"],
    answer: "Kitaab"
  }
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const quizBox = document.getElementById("quiz-box");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const currentQuiz = quizData[currentQuestion];
  questionEl.textContent = currentQuiz.question;
  optionsEl.innerHTML = "";

  currentQuiz.options.forEach(option => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(btn, currentQuiz.answer);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, correctAnswer) {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(btn => btn.disabled = true);

  if (selectedBtn.textContent === correctAnswer) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
    buttons.forEach(btn => {
      if (btn.textContent === correctAnswer) btn.classList.add("correct");
    });
  }
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();
