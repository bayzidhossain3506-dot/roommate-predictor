// ==============================
// Personality Questions
// ==============================

const questions = [

{
    question: "I enjoy spending time with many people."
},

{
    question: "I prefer studying alone rather than in groups."
},

{
    question: "I keep my room clean and organized."
},

{
    question: "I like meeting new people."
},

{
    question: "I usually sleep before 11 PM."
},

{
    question: "I wake up early in the morning."
},

{
    question: "I enjoy listening to music while studying."
},

{
    question: "I like to keep my belongings organized."
},

{
    question: "I am comfortable sharing my room with others."
},

{
    question: "I respect other people's privacy."
},

{
    question: "I easily adapt to new environments."
},

{
    question: "I remain calm during disagreements."
},

{
    question: "I like following a daily routine."
},

{
    question: "I finish my assignments before deadlines."
},

{
    question: "I communicate openly with roommates."
},

{
    question: "I don't mind having guests in my room."
},

{
    question: "I can compromise when necessary."
},

{
    question: "I prefer a quiet environment."
},

{
    question: "I enjoy participating in social events."
},

{
    question: "I respect shared responsibilities."
},

{
    question: "I usually plan my day in advance."
},

{
    question: "I am responsible with shared property."
},

{
    question: "I like helping others."
},

{
    question: "I can manage stress effectively."
},

{
    question: "I believe honesty is very important."
}

];

// ==============================
// Variables
// ==============================

let currentQuestion = 0;
// Store answers for all 25 questions
let answers = new Array(questions.length).fill(null);

// ==============================
// HTML Elements
// ==============================

const questionText = document.getElementById("questionText");

const questionNumber = document.getElementById("questionNumber");

const progressFill = document.getElementById("progressFill");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");
const optionButtons = document.querySelectorAll(".option");

// ==============================
// Load Question
// ==============================

function loadQuestion(){

    questionText.innerHTML = questions[currentQuestion].question;

    questionNumber.innerHTML =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    progressFill.style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    // Remove previous selection
    optionButtons.forEach(btn => btn.classList.remove("active"));

    // Restore selected answer
    if (answers[currentQuestion] !== null) {
        optionButtons[answers[currentQuestion]].classList.add("active");
    }

}

// ==============================
// Next Button
// ==============================

nextBtn.addEventListener("click", () => {

    // Check if an answer is selected
    if (answers[currentQuestion] === null) {

        alert("Please select an answer before continuing.");

        return;

    }

    // Go to next question
    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    }

    // Last question
    else {

        localStorage.setItem(
            "personalityAnswers",
            JSON.stringify(answers)
        );

        localStorage.setItem(
            "personalityCompleted",
            "true"
        );

        alert("🎉 Personality Test Completed Successfully!");

        window.location.href = "dashboard.html";

    }

});

// ==============================
// Previous Button
// ==============================

prevBtn.addEventListener("click",()=>{

    if(currentQuestion>0){

        currentQuestion--;

        loadQuestion();

    }

});
// ==============================
// Option Selection
// ==============================

optionButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        // Remove active class
        optionButtons.forEach(btn => btn.classList.remove("active"));

        // Highlight selected option
        button.classList.add("active");

        // Save selected answer
        answers[currentQuestion] = index;

    });

});