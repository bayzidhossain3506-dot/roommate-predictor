// ======================================
// Sample Students
// ======================================
// ======================================
// Load All Registered Students
// ======================================

const students = JSON.parse(
    localStorage.getItem("allStudents")
) || [];

// ======================================
// Compatibility Function
// ======================================

function calculateCompatibility(student1, student2){

    let score = 0;

    // Personality (40%)

    let personalityScore = 0;

    for(let i=0;i<student1.personality.length;i++){

        personalityScore +=
            5 - Math.abs(
                student1.personality[i] -
                student2.personality[i]
            );

    }

    personalityScore =
        (personalityScore /
        (student1.personality.length * 5)) * 40;

    score += personalityScore;

    // Lifestyle (35%)

    let lifestyleScore = 0;

    for(let i=0;i<student1.lifestyle.length;i++){

        lifestyleScore +=
            5 - Math.abs(
                student1.lifestyle[i] -
                student2.lifestyle[i]
            );

    }

    lifestyleScore =
        (lifestyleScore /
        (student1.lifestyle.length * 5)) * 35;

    score += lifestyleScore;

    // Hostel

    if(student1.hostel === student2.hostel){

        score += 10;

    }

    // Department

    if(student1.department === student2.department){

        score += 10;

    }

    // Semester

    if(student1.semester === student2.semester){

        score += 5;

    }

    return Math.round(score);

}

// ======================================
// Find Best Match
// ======================================
// Logged-in User
const currentStudent = JSON.parse(
    localStorage.getItem("studentProfile")
);

const matches = students

.filter(student =>

    student.name !== currentStudent.name &&

    student.gender === currentStudent.gender

)

.map(student => ({

    ...student,

    compatibility: calculateCompatibility(
        currentStudent,
        student
    )

}));

matches.sort(
    (a, b) => b.compatibility - a.compatibility
);

// Check if any match exists
if (matches.length === 0) {

    alert("No compatible roommate found!");

    throw new Error("No matches found.");

}

const bestMatch = matches[0];

// ======================================
// Build Match Object
// ======================================

const match = {

    name: bestMatch.name,

    photo: "images/avatar1.png",

    score: bestMatch.compatibility,

    reasons: []

};

if(currentStudent.hostel === bestMatch.hostel){

    match.reasons.push("Same Hostel");

}

if(currentStudent.department === bestMatch.department){

    match.reasons.push("Same Department");

}

if(currentStudent.semester === bestMatch.semester){

    match.reasons.push("Same Semester");

}

if(bestMatch.compatibility >= 85){

    match.reasons.push("Very Similar Personality");

}

if(bestMatch.compatibility >= 70){

    match.reasons.push("Compatible Lifestyle");

}

console.log("Best Match:", bestMatch);

// ======================================
// HTML Elements
// ======================================

const matchPhoto = document.getElementById("matchPhoto");
const matchName = document.getElementById("matchName");
const matchScore = document.getElementById("matchScore");
const scoreFill = document.getElementById("scoreFill");
const reasonList = document.getElementById("reasonList");

// ======================================
// Load Result
// ======================================

function loadMatch(){

    if(!matchPhoto) return;

    matchPhoto.src = match.photo;

    matchName.textContent = match.name;

    matchScore.textContent =
        match.score + "% Compatible";

    scoreFill.style.width = "0%";

    setTimeout(()=>{

        scoreFill.style.width =
        match.score + "%";

    },300);

    reasonList.innerHTML = "";

    match.reasons.forEach(reason=>{

        reasonList.innerHTML +=
        `<li>✅ ${reason}</li>`;

    });

}

loadMatch();
// ======================================
// Show Recommended Roommates
// ======================================

function loadRecommendations(){

    if(!recommendedList) return;

    recommendedList.innerHTML = "";
    recommendedList.classList.add("recommended-grid");

    matches.forEach(student => {

        const card = document.createElement("div");
        card.className = "recommend-card";

card.innerHTML = `
<div class="recommend-top">
<img
    src="images/student${(matches.indexOf(student) % 5) + 1}.jpg"
    class="recommend-photo"
    alt="${student.name}"
>

    <div class="recommend-info">

        <h3>${student.name}</h3>

        <p>${student.department} • ${student.semester}</p>

        <p>📍 ${student.hostel}</p>

        <span class="match-badge">
            ${student.compatibility}% Match
        </span>

    </div>

</div>

<div class="recommend-buttons">

    <button class="view-btn">
        <i class="fas fa-user"></i>
        View Profile
    </button>

    <button class="chat-btn">
        <i class="fas fa-comments"></i>
        Chat
    </button>

</div>
`;
const viewBtn = card.querySelector(".view-btn");
const chatBtn = card.querySelector(".chat-btn");

viewBtn.addEventListener("click", () => {
    localStorage.setItem(
        "selectedStudent",
        JSON.stringify(student)
    );

    window.location.href = "student.html";
});

chatBtn.addEventListener("click", () => {
    localStorage.setItem(
        "selectedStudent",
        JSON.stringify(student)
    );

    window.location.href = "chat.html";
});

        recommendedList.appendChild(card);

    });

}

loadRecommendations();