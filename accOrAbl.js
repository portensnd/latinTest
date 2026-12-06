
const questions = [
    { 
        question: "ad",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
    {
        question: "cum",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 1
    },
    {
        question: "de",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 1
    },
    {
        question: "ex/e",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 1
    },
    {
        question: "propter",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    }, 
    {
        question: "sine",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 1
    },
    {
        question: "ab/a",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 1
    },
    {
        question: "inter",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
    {
        question: "per",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
    {
        question: "trans",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
    {
        question: "ante",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
    {
        question: "post",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
    {
        question: "apud",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
    {
        question: "contra",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
    {
        question: "praeter",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
    {
        question: "pro",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 1
    },
    {
        question: "contra",
        answer: [
            "accusative",
            "ablative"
        ],
        correct: 0
    },
];

let currentQuestion = 0;


const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answer");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");

function showQuestion() {

    // Get the current question
    const q = questions[currentQuestion];

    // Display the question text
    questionElement.innerHTML = q.question;

    // Clear old answers and feedback
    answerElement.innerHTML = "";
    feedbackElement.innerHTML = "";
    nextButton.style.display = "none";

    // Create an answer button for each answer
    q.answer.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-btn");

        // Run checkAnswer when clicked
        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answerElement.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {

    const q = questions[currentQuestion];

    const buttons = answerElement.querySelectorAll("button");

    // Disable all buttons after selection
    buttons.forEach(button => {
        button.disabled = true;
    });

    // Check if answer is correct
    if (selectedIndex === q.correct) {

        feedbackElement.textContent = "Correct! Great job!";

    } else {
        feedbackElement.textContent = "Wrong!" 
    }

    // Show next button
    nextButton.style.display = "inline-block";
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion >= questions.length) {
        currentQuestion = 0;
    }
    showQuestion();
}

showQuestion();