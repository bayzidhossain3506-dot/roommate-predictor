// ==============================
// Lifestyle Questions
// ==============================

const questions = [
{
    question: "What time do you usually go to sleep?",
    options: [
        "Before 10:00 PM",
        "10:00 PM - 11:00 PM",
        "11:00 PM - 12:00 AM",
        "12:00 AM - 1:00 AM",
        "After 1:00 AM"
    ]
},
{
    question: "What time do you usually wake up?",
    options: [
        "Before 6:00 AM",
        "6:00 AM - 7:00 AM",
        "7:00 AM - 8:00 AM",
        "8:00 AM - 9:00 AM",
        "After 9:00 AM"
    ]
},
{
    question: "How clean do you keep your room?",
    options: [
        "Always spotless",
        "Very clean",
        "Moderately clean",
        "Sometimes messy",
        "Very messy"
    ]
},
{
    question: "How often do you clean your room?",
    options: [
        "Every day",
        "Every 2-3 days",
        "Once a week",
        "Twice a month",
        "Rarely"
    ]
},
{
    question: "How loud are you while studying?",
    options: [
        "Always silent",
        "Mostly quiet",
        "Normal",
        "Sometimes noisy",
        "Very noisy"
    ]
},
{
    question: "How often do you invite friends to your room?",
    options: [
        "Never",
        "Rarely",
        "Sometimes",
        "Often",
        "Almost every day"
    ]
},
{
    question: "How comfortable are you sharing your belongings?",
    options: [
        "Always",
        "Usually",
        "Sometimes",
        "Rarely",
        "Never"
    ]
},
{
    question: "How often do you listen to music in your room?",
    options: [
        "Never",
        "Rarely",
        "Sometimes",
        "Often",
        "Always"
    ]
},
{
    question: "How much personal space do you prefer?",
    options: [
        "A lot",
        "Quite a bit",
        "Moderate",
        "Little",
        "I don't mind"
    ]
},
{
    question: "How often do you exercise?",
    options: [
        "Every day",
        "4-5 days/week",
        "2-3 days/week",
        "Rarely",
        "Never"
    ]
},
{
    question: "How much time do you spend gaming?",
    options: [
        "Never",
        "Less than 1 hour",
        "1-2 hours",
        "3-4 hours",
        "More than 4 hours"
    ]
},
{
    question: "How much time do you spend on social media daily?",
    options: [
        "Less than 30 minutes",
        "30 minutes - 1 hour",
        "1-2 hours",
        "2-4 hours",
        "More than 4 hours"
    ]
},
{
    question: "How often do you study in your room?",
    options: [
        "Always",
        "Often",
        "Sometimes",
        "Rarely",
        "Never"
    ]
},
{
    question: "How often do you eat outside?",
    options: [
        "Never",
        "Once a week",
        "2-3 times a week",
        "Almost daily",
        "Every meal"
    ]
},
{
    question: "Do you prefer keeping lights on while sleeping?",
    options: [
        "Never",
        "Rarely",
        "Sometimes",
        "Often",
        "Always"
    ]
},
{
    question: "How organized are your personal belongings?",
    options: [
        "Very organized",
        "Organized",
        "Average",
        "Somewhat messy",
        "Very messy"
    ]
},
{
    question: "How often do you travel home?",
    options: [
        "Every weekend",
        "Twice a month",
        "Once a month",
        "Few times a semester",
        "Rarely"
    ]
},
{
    question: "How important is following a daily routine?",
    options: [
        "Very important",
        "Important",
        "Neutral",
        "Not very important",
        "Not important"
    ]
},
{
    question: "How comfortable are you adjusting your routine for a roommate?",
    options: [
        "Very comfortable",
        "Comfortable",
        "Neutral",
        "Not comfortable",
        "Not willing"
    ]
},
{
    question: "How would you describe yourself as a roommate?",
    options: [
        "Excellent",
        "Very Good",
        "Good",
        "Average",
        "Needs Improvement"
    ]
}
];

// ==============================
// Answer Options
// ==============================

const options = [

"Strongly Agree",
"Agree",
"Neutral",
"Disagree",
"Strongly Disagree"

];

// ==============================
// Variables
// ==============================

let currentQuestion = 0;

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

function loadQuestion() {

    const current = questions[currentQuestion];

    questionText.textContent = current.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    progressFill.style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    optionButtons.forEach((button, index) => {

        button.textContent = current.options[index];

        button.classList.remove("active");

        if (answers[currentQuestion] === index) {
            button.classList.add("active");
        }

    });

}

loadQuestion();

// ==============================
// Option Selection
// ==============================

optionButtons.forEach((button,index)=>{

button.addEventListener("click",()=>{

optionButtons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

answers[currentQuestion]=index;

});

});

// ==============================
// Next
// ==============================

nextBtn.addEventListener("click",()=>{

if(answers[currentQuestion]===null){

alert("Please select an answer.");

return;

}

if(currentQuestion<questions.length-1){

currentQuestion++;

loadQuestion();

}
else{

localStorage.setItem(
"lifestyleAnswers",
JSON.stringify(answers)
);

localStorage.setItem(
"lifestyleCompleted",
"true"
);

alert("🎉 Lifestyle Test Completed!");

window.location.href="dashboard.html";

}

});

// ==============================
// Previous
// ==============================

prevBtn.addEventListener("click",()=>{

if(currentQuestion>0){

currentQuestion--;

loadQuestion();

}

});