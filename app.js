
// ===================================
// 1. DISPLAY CHAPTER TOPICS
// ===================================

const topicList = document.getElementById("topicList");
const noteContent = document.getElementById("noteContent");
const searchInput = document.getElementById("searchInput");

function displayTopics(search = "") {

    topicList.innerHTML = "";

    topics.forEach((topic, index) => {

        if (topic.title.toLowerCase().includes(search.toLowerCase())) {

            const button = document.createElement("button");

            button.className = "topic-button";
            button.textContent = topic.title;

            button.addEventListener("click", () => {

                document.querySelectorAll(".topic-button")
                    .forEach(btn => btn.classList.remove("active"));

                button.classList.add("active");

                noteContent.innerHTML = `
                    <h3>${topic.title}</h3>
                    ${topic.content}
                `;

            });

            topicList.appendChild(button);
        }

    });

}

displayTopics();


// ===================================
// 2. SEARCH CHAPTER TOPICS
// ===================================

searchInput.addEventListener("input", function () {

    displayTopics(this.value);

});


// ===================================
// 3. DISPLAY FORMULAS
// ===================================

const formulaList = document.getElementById("formulaList");

formulas.forEach(item => {

    const card = document.createElement("div");

    card.className = "formula-card";

    card.innerHTML = `
        <h3>${item.name}</h3>
        <code>${item.formula}</code>
    `;

    formulaList.appendChild(card);

});


// ===================================
// 4. QUIZ SYSTEM
// ===================================

let currentQuestion = 0;
let totalScore = 0;
let answered = false;

const questionNumber = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");
const progress = document.getElementById("progress");


function displayQuestion() {

    answered = false;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${totalScore}`;

    questionText.textContent = question.question;

    answerOptions.innerHTML = "";

    feedback.textContent = "";

    nextButton.disabled = true;

    progress.style.width =
        `${(currentQuestion / questions.length) * 100}%`;


    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => {

            checkAnswer(index);

        });

        answerOptions.appendChild(button);

    });

}


// ===================================
// 5. CHECK ANSWER
// ===================================

function checkAnswer(selectedAnswer) {

    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];

    const buttons = answerOptions.querySelectorAll("button");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {

            button.classList.add("correct");

        }

        if (
            index === selectedAnswer &&
            selectedAnswer !== question.answer
        ) {

            button.classList.add("wrong");

        }

    });


    if (selectedAnswer === question.answer) {

        totalScore++;

        feedback.textContent =
            "Correct! " + question.explanation;

    } else {

        feedback.textContent =
            "Incorrect. Correct answer: " +
            question.options[question.answer] +
            ". " + question.explanation;

    }

    scoreElement.textContent = `Score: ${totalScore}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    nextButton.disabled = false;

}


// ===================================
// 6. NEXT QUESTION
// ===================================

nextButton.addEventListener("click", () => {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestion();

    } else {

        questionText.textContent =
            `Quiz Completed! Your score is ${totalScore} out of ${questions.length}.`;

        answerOptions.innerHTML = "";

        questionNumber.textContent = "Finished";

        feedback.textContent =
            totalScore >= 12
                ? "Excellent work! Keep studying."
                : "Good effort! Review your study notes and try again.";

        nextButton.disabled = true;

        progress.style.width = "100%";

    }

});


// ===================================
// 7. RESTART QUIZ
// ===================================

restartButton.addEventListener("click", () => {

    currentQuestion = 0;

    totalScore = 0;

    displayQuestion();

});


// ===================================
// 8. DARK MODE
// ===================================

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "Light Mode";

    } else {

        themeButton.textContent = "Dark Mode";

    }

});


// ===================================
// 9. MOBILE NAVIGATION
// ===================================

const menuButton = document.getElementById("menuButton");

const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {

    navigation.classList.toggle("show");

});

document.querySelectorAll("#navigation a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("show");

    });

});


// ===================================
// 10. START WEBSITE
// ===================================

displayQuestion();

console.log("ECONSTUDY website successfully loaded!");
