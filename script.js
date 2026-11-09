// DOM elements
const startScreen = document.getElementById("start_screen");
const quizScreen = document.getElementById("quiz_screen");
const resultScreen = document.getElementById("result_screen");
const startButton = document.getElementById("start_quiz");
const questionText = document.getElementById("question_text");
const answersContainer = document.getElementById("answers_container");
const currentQuestionSpan = document.getElementById("current_question");
const totalQuestionsSpan = document.getElementById("total_questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final_score");
const maxScoreSpan = document.getElementById("max_score");
const resultMessage = document.getElementById("result_message");
const restartButton = document.getElementById("restart_btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// Quiz state variables
let current_questionIndex = 0;
let score = 0;
let answersDisabled = false;

// Event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);

function startQuiz() {
  // Reset our state tracking
  current_questionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;
  totalQuestionsSpan.textContent = quizQuestions.length;

  // Toggle active views
  resultScreen.classList.remove("active");
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  answersDisabled = false;

  // Clear the previous question's buttons out of the container completely
  answersContainer.innerHTML = "";

  const currentQuestion = quizQuestions[current_questionIndex];
  currentQuestionSpan.textContent = current_questionIndex + 1;

  // Update progress bar width
  const progresspercent = (current_questionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progresspercent + "%";
  questionText.textContent = currentQuestion.question;

  // Build option elements
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  if (answersDisabled) return;
  answersDisabled = true;

  const selectbutton = event.target;
  const isCorrect = selectbutton.dataset.correct === "true";

  // Visual color checking logic
  if (isCorrect) {
    selectbutton.classList.add("correct");
    score++;
    scoreSpan.textContent = score;
  } else {
    selectbutton.classList.add("incorrect");

    // Auto highlight correct answer to guide user
    Array.from(answersContainer.children).forEach((button) => {
      if (button.dataset.correct === "true") {
        button.classList.add("correct");
      }
    });
  }

  // Brief pause before moving forward to show accuracy state colors
  setTimeout(() => {
    current_questionIndex++;
    if (current_questionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1300);
}

function showResults() {
  // Toggle visibility to display totals screen
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;
  maxScoreSpan.textContent = quizQuestions.length;

  if (score === quizQuestions.length) {
    resultMessage.textContent = "Perfect Score! You're a Master!";
  } else if (score >= quizQuestions.length / 2) {
    resultMessage.textContent = "Good job! You passed!";
  } else {
    resultMessage.textContent = "Keep practicing! Try again.";
  }
}
