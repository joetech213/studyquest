// WEBSITE LOADED

console.log("StudyQuest Loaded 🚀");
// ========================================
// USER SYSTEM
// ========================================

const savedUser =
    localStorage.getItem("username");

if (savedUser) {

    document.getElementById("welcomeUser")
        .innerText =
        "👋 " + savedUser;

}


// ========================================
// START LEARNING BUTTON
// ========================================

const startBtn = document.querySelector(".start-btn");

startBtn.addEventListener("click", () => {

    alert("🔥 Welcome Back Challenger!");

    addXP(50);

});



// ========================================
// XP SYSTEM
// ========================================

let xp = localStorage.getItem("xp")
    ? parseInt(localStorage.getItem("xp"))
    : 2450;

document.getElementById("xp-value").innerText = xp;

function addXP(amount) {

    xp += amount;

    document.getElementById("xp-value").innerText = xp;

    localStorage.setItem("xp", xp);

}



// ========================================
// DAILY STREAK SYSTEM
// ========================================

let streak = localStorage.getItem("streak")
    ? parseInt(localStorage.getItem("streak"))
    : 14;

document.getElementById("streak-value").innerText = streak;

reaseStreak() {

    streak++;

    document.getElementById("streak-value").innerText = streak;

}

setTimeout(() => {
    increaseStreak();
}, 5000);
function increaseStreak() {

    streak++;

    document.getElementById("streak-value").innerText = streak;

    localStorage.setItem("streak", streak);

}


// ========================================
// SUBJECT CARD HOVER EFFECT
// ========================================

const cards = document.querySelectorAll(".subject-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "scale(1)";

    });

});



// ========================================
// DAILY REWARD POPUP
// ========================================

window.addEventListener("load", () => {

    setTimeout(() => {

        alert("🎁 Daily Reward Claimed! +100 XP");

        addXP(100);

    }, 2000);

});




// ========================================
// MOTIVATION QUOTES
// ========================================

const quotes = [

    "Success starts with daily study 📚",
    "Small progress is still progress 🚀",
    "BECE success is possible 💯",
    "Practice makes perfect 🧠",
    "Consistency builds champions 🏆"

];

function randomQuote() {

    const random = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerText = quotes[random];

}

setInterval(randomQuote, 4000);
// ========================================
// LEVEL CLICK SYSTEM
// ========================================

const levels = document.querySelectorAll(".level");

levels.forEach(level => {

    level.addEventListener("click", () => {

        if (level.classList.contains("locked")) {

            alert("🔒 Complete previous levels first!");

        }

        else {

            alert("🚀 Starting Level!");

            addXP(25);

        }

    });

});
// ========================================
// QUIZ SYSTEM
// ========================================

const quizData = [

    {
        question: "What is 12 × 5 ?",
        options: ["50", "60", "70", "80"],
        answer: "60"
    },

    {
        question: "What planet do we live on?",
        options: ["Mars", "Earth", "Venus", "Jupiter"],
        answer: "Earth"
    },

    {
        question: "What is the capital of Nigeria?",
        options: ["Lagos", "Abuja", "Kano", "Ibadan"],
        answer: "Abuja"
    },

    {
        question: "5 + 7 = ?",
        options: ["10", "11", "12", "15"],
        answer: "12"
    }

];

let currentQuestion = 0;
let score = localStorage.getItem("quizScore")
    ? parseInt(localStorage.getItem("quizScore"))
    : 0;
scoreEl.innerText = "Score: " + score;

localStorage.setItem("quizScore", score);

const questionEl = document.getElementById("question");
const optionEls = document.querySelectorAll(".option");
const scoreEl = document.getElementById("score");

loadQuestion();

function loadQuestion() {

    const currentQuiz = quizData[currentQuestion];

    questionEl.innerText = currentQuiz.question;

    optionEls.forEach((button, index) => {

        button.innerText = currentQuiz.options[index];

    });

}

optionEls.forEach(button => {

    button.addEventListener("click", () => {

        const currentQuiz = quizData[currentQuestion];

        if (button.innerText === currentQuiz.answer) {

            score++;

            addXP(20);

            alert("✅ Correct!");

        }

        else {

            alert("❌ Wrong Answer!");

        }

        ; scoreEl.innerText = "Score: " + score

        currentQuestion++;

        if (currentQuestion < quizData.length) {

            loadQuestion();

        }

        else {

            questionEl.innerText = "🎉 Quiz Completed!";

            document.querySelector(".options").innerHTML = "";

        }

    });

});