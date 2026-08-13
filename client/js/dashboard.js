// ==========================================
// Logout System
// ==========================================

const logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.addEventListener("click", () => {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if(confirmLogout){

            localStorage.removeItem("loggedInUser");

            window.location.href = "login.html";

        }

    });

}
// ==========================================
// Check Login Session
// ==========================================

const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

if (!loggedInUser) {

    alert("Please login first.");

    window.location.href = "login.html";

}

// ==========================================
// Load Logged-in User
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const welcome = document.getElementById("welcomeName");

    if (welcome) {

        welcome.innerHTML =
            `👋 Welcome, ${loggedInUser.username}`;

    }

});
// ===============================
// Sidebar Toggle
// ===============================

const menuBtn = document.getElementById("menuToggle");

const sidebar = document.querySelector(".sidebar");

const mainContent = document.querySelector(".main-content");

if (menuBtn && sidebar && mainContent) {
    menuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("hide");
        mainContent.classList.toggle("full");
    });
}
/* ==========================================
   PERSONALITY TEST STATUS
========================================== */

const personalityStatus = document.getElementById("personalityStatus");
const lifestyleStatus = document.getElementById("lifestyleStatus");

if (localStorage.getItem("personalityCompleted") === "true") {

    // Personality Test Completed
    if (personalityStatus) {

        personalityStatus.textContent = "Completed";
        personalityStatus.classList.remove("pending");
        personalityStatus.classList.add("completed");

    }

    // Unlock Lifestyle Test
    if (lifestyleStatus) {

        lifestyleStatus.textContent = "Start";
        lifestyleStatus.classList.remove("locked");
        lifestyleStatus.classList.add("pending");

    }

}
/* ==========================================
   LOAD STUDENT PROFILE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const student = JSON.parse(localStorage.getItem("studentProfile"));

    if(student){

        // Welcome Message
        const welcome = document.getElementById("welcomeName");
        if(welcome){
            welcome.innerHTML = `👋 Welcome, ${student.name}`;
        }

        // Right Panel
        const name = document.getElementById("rightStudentName");
        const university = document.getElementById("rightUniversity");
        const department = document.getElementById("rightDepartment");
        const semester = document.getElementById("rightSemester");
        const hostel = document.getElementById("rightHostel");
        // ===============================
// Hostel Lists
// ===============================

const boysHostels = [
"KP-1","KP-2","KP-3","KP-4","KP-5","KP-6","KP-7",
"KP-8A","KP-8B",
"KP-9","KP-10","KP-11","KP-12","KP-13","KP-14",
"KP-15","KP-16","KP-17","KP-18","KP-19","KP-20",
"KP-21","KP-22","KP-23","KP-24","KP-25","KP-26"
];

const girlsHostels = [
"QC-1","QC-2","QC-3","QC-4","QC-5","QC-6","QC-7",
"QC-8","QC-9","QC-10","QC-11","QC-12","QC-13",
"QC-14","QC-15","QC-16","QC-17","QC-18","QC-19",
"QC-20","QC-21","QC-22","QC-23","QC-24","QC-25","QC-26"
];

        if(name) name.textContent = student.name;
        if(university) university.textContent = student.university;
        if(department) department.textContent = student.department;
        if(semester) semester.textContent = student.semester;
        if(hostel) hostel.textContent = student.hostel;
    }

    // Load Profile Photo
    const photo = localStorage.getItem("studentPhoto");

    if(photo){

        const header = document.getElementById("headerProfile");
        const right = document.getElementById("rightProfilePic");

        if(header) header.src = photo;
        if(right) right.src = photo;

    }

    // Progress
   let progress = 0;

if(localStorage.getItem("profileCompleted"))
    progress += 40;

if(localStorage.getItem("personalityCompleted"))
    progress += 30;

if(localStorage.getItem("lifestyleCompleted"))
    progress += 30;

   const percent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

if (percent) {
    percent.textContent = progress + "%";
}

if (progressFill) {
    progressFill.style.width = progress + "%";
}

});
// ===========================
// PROFILE PROGRESS
// ===========================

// ================================
// PROFILE PROGRESS SYSTEM
// ================================

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

function updateProgress(){

    let progress = 25;

    if(localStorage.getItem("profileCompleted")){
        progress = 50;
    }

    if(localStorage.getItem("personalityCompleted")){
        progress = 75;
    }

    if(localStorage.getItem("lifestyleCompleted")){
        progress = 100;
    }

    progressFill.style.width = progress + "%";

    progressText.innerHTML = progress + "% Completed";

}

updateProgress();
const imageInput = document.getElementById("imageInput");
const profilePic = document.getElementById("profilePic");
const cameraIcon = document.querySelector(".camera-icon");

if (profilePic && imageInput) {
    profilePic.addEventListener("click", () => {
        imageInput.click();
    });
}
// Click on camera icon
cameraIcon.addEventListener("click", () => {
    imageInput.click();
});

// Preview selected image
imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if(file){

        const reader = new FileReader();

        reader.onload = function(e){

            profilePic.src = e.target.result;

            // Save image in browser
            localStorage.setItem("profileImage", e.target.result);

        };

        reader.readAsDataURL(file);

    }

});

// Load saved image
window.onload = function(){

    const savedImage = localStorage.getItem("profileImage");

    if(savedImage){

        profilePic.src = savedImage;

    }

};
// ==========================================
// LOAD STUDENT DIRECTORY
// ==========================================

const studentsContainer = document.getElementById("studentsContainer");
const recommendedContainer = document.getElementById("recommendedContainer");
const studentCount = document.getElementById("studentCount");

if (studentsContainer) {

    // Load all registered students
    let students = JSON.parse(
        localStorage.getItem("allStudents")
    ) || [];

    // Logged-in user
    const currentStudent = JSON.parse(
        localStorage.getItem("studentProfile")
    );

    // Show only same gender and exclude yourself
    students = students.filter(student =>

        currentStudent &&
        student.name !== currentStudent.name &&
        student.gender === currentStudent.gender

    );

    // Update student count
    studentCount.textContent =
        students.length + " Students";

    // Clear container
    studentsContainer.innerHTML = "";

    // Create cards
// =======================================
// AI Recommended Students
// =======================================

recommendedContainer.innerHTML = "";

// =======================================
// Sort by AI Match Score
// =======================================

students.sort((a, b) => {

    return calculateMatch(currentStudent, b) -
           calculateMatch(currentStudent, a);

});

// Top 3 Best Matches
const recommendedStudents = students.slice(0, 3);

recommendedStudents.forEach((student,index)=>{

    const match =
    calculateMatch(currentStudent, student);

    recommendedContainer.innerHTML += `

    <div class="recommend-card">

        <div class="recommend-left">

            <img
                src="${student.photo || 'images/avatar.png'}"
                class="recommend-photo"
            >

            <div class="recommend-info">

                <h3>${student.name}</h3>

                <p>
                    ${student.university}
                    •
                    ${student.department}
                    •
                    ${student.semester}
                </p>

                <p>
                    🏠 ${student.hostel}
                </p>

                <div class="student-tags">

                    <span>🌙 Lifestyle</span>

                    <span>🧹 Clean</span>

                    <span>🤫 Quiet</span>

                </div>

            </div>

        </div>

        <div class="recommend-right">

            <div class="match-badge">

                ⭐ ${match}% Match

            </div>

            <div class="recommend-buttons">

                <a
                    href="#"
                    onclick="viewStudent(${student.id})"
                    class="view-btn"
                >
                    View Profile
                </a>

                <a
                    href="#"
                    onclick="chatWithStudent(${student.id})"
                    class="chat-btn"
                >
                    Chat
                </a>

            </div>

        </div>

    </div>

    `;

});

// =======================================
// All Students
// =======================================

studentsContainer.innerHTML = "";

students.forEach(student=>{

studentsContainer.innerHTML += `

<div class="student-card">

    <div class="student-header">

        <img
            src="${student.photo || 'images/avatar.png'}"
            class="student-photo"
        >

        <div class="student-basic">

            <h3>${student.name}</h3>

            <p>
                ${student.department} •
                ${student.semester} Semester
            </p>

            <span class="hostel-badge">

                🏠 ${student.hostel}

            </span>

        </div>

        <div class="student-match">

            ⭐ ${match}%

        </div>

    </div>

    <div class="student-footer">

        <a
            href="#"
            class="view-btn"
            onclick="viewStudent(${student.id})">

            View Profile

        </a>

        <a
            href="#"
            class="chat-btn"
            onclick="chatWithStudent(${student.id})">

            💬 Chat

        </a>

    </div>

</div>

`;

});
}
// ==========================================
// VIEW STUDENT PROFILE
// ==========================================

function viewStudent(id) {

    // Load all students
    const students = JSON.parse(
        localStorage.getItem("allStudents")
    ) || [];

    // Find selected student
    const student = students.find(s => s.id == id);

    if (!student) return;

    // Save selected student
    localStorage.setItem(
        "selectedStudent",
        JSON.stringify(student)
    );

    // Open profile page
    window.location.href = "student.html";

}
// ==========================================
// CHAT WITH STUDENT
// ==========================================

function chatWithStudent(id){

    // Load all students
    const students = JSON.parse(
        localStorage.getItem("allStudents")
    ) || [];

    // Find selected student
    const student = students.find(
        s => s.id == id
    );

    if(!student) return;

    // Save selected student
    localStorage.setItem(
        "selectedStudent",
        JSON.stringify(student)
    );

    // Open Chat Page
    window.location.href = "chat.html";

}
// ===============================
// Hostel Lists
// ===============================

const boysHostels = [
"KP-1","KP-2","KP-3","KP-4","KP-5","KP-6","KP-7",
"KP-8A","KP-8B",
"KP-9","KP-10","KP-11","KP-12","KP-13","KP-14",
"KP-15","KP-16","KP-17","KP-18","KP-19","KP-20",
"KP-21","KP-22","KP-23","KP-24","KP-25","KP-26"
];

const girlsHostels = [
"QC-1","QC-2","QC-3","QC-4","QC-5","QC-6","QC-7",
"QC-8","QC-9","QC-10","QC-11","QC-12","QC-13",
"QC-14","QC-15","QC-16","QC-17","QC-18","QC-19",
"QC-20","QC-21","QC-22","QC-23","QC-24","QC-25","QC-26"
];
// ======================================
// Update Hostel Dropdown
// ======================================

function updateHostelFilter() {

    const hostelFilter =
        document.getElementById("hostelFilter");

    const genderFilter =
        document.getElementById("genderFilter");

    hostelFilter.innerHTML = "";

    const firstOption = document.createElement("option");

    firstOption.value = "";

    firstOption.textContent = "Hostel";

    hostelFilter.appendChild(firstOption);

    let hostels = [];

    if (genderFilter.value === "Male") {

        hostels = boysHostels;

    }

    else if (genderFilter.value === "Female") {

        hostels = girlsHostels;

    }

    else {

        hostels = [...boysHostels, ...girlsHostels];

    }

    hostels.forEach(hostel => {

        const option = document.createElement("option");

        option.value = hostel;

        option.textContent = hostel;

        hostelFilter.appendChild(option);

    });

}
// ======================================
// AI Compatibility Calculator
// ======================================

function calculateMatch(current, other){

    let score = 0;

    // Department
    if(current.department === other.department)
        score += 20;

    // Semester
    if(current.semester === other.semester)
        score += 15;

    // Hostel
    if(current.hostel === other.hostel)
        score += 15;

    // University
    if(current.university === other.university)
        score += 15;

    // Personality Test
    if(current.personalityType &&
       other.personalityType &&
       current.personalityType === other.personalityType){

        score += 20;

    }

    // Lifestyle Test
    if(current.lifestyle &&
       other.lifestyle &&
       current.lifestyle === other.lifestyle){

        score += 15;

    }

    return Math.min(score,99);

}
/* ==========================================
   LIVE SEARCH + FILTER + SORT
========================================== */

const searchInput = document.getElementById("studentSearch");
const departmentFilter = document.getElementById("departmentFilter");
const semesterFilter = document.getElementById("semesterFilter");
const genderFilter = document.getElementById("genderFilter");
const hostel = document.getElementById("rightHostel");
const sortFilter = document.getElementById("sortFilter");

function renderStudents() {

    let students = JSON.parse(localStorage.getItem("allStudents")) || [];
    const currentStudent = JSON.parse(localStorage.getItem("studentProfile"));

    students = students.filter(student =>

        currentStudent &&
        student.name !== currentStudent.name &&
        student.gender === currentStudent.gender

    );

    // Search
    if (searchInput.value.trim() !== "") {

        students = students.filter(student =>
            student.name.toLowerCase().includes(
                searchInput.value.toLowerCase()
            )
        );

    }

    // Department
    if (departmentFilter.value !== "") {

        students = students.filter(student =>
            student.department === departmentFilter.value
        );

    }

    // Semester
    if (semesterFilter.value !== "") {

        students = students.filter(student =>
            student.semester == semesterFilter.value
        );

    }

    // Gender
    if (genderFilter.value !== "") {

        students = students.filter(student =>
            student.gender === genderFilter.value
        );

    }

    // Hostel
    if (hostelFilter.value !== "") {

        students = students.filter(student =>
            student.hostel === hostelFilter.value
        );

    }

    // Sort
    if (sortFilter.value === "name") {

        students.sort((a,b)=>a.name.localeCompare(b.name));

    }

    if (sortFilter.value === "semester") {

        students.sort((a,b)=>a.semester-b.semester);

    }

    if (sortFilter.value === "match") {

        students.sort(()=>Math.random()-0.5);

    }

    studentsContainer.innerHTML = "";
    recommendedContainer.innerHTML = "";

    studentCount.textContent = students.length;

    students.forEach(student=>{

        const match = Math.floor(Math.random()*11)+90;

        // Recommended
        if(match>=95){

            recommendedContainer.innerHTML += `

            <div class="recommend-card">

                <div class="recommend-left">

                    <img src="${student.photo || 'images/avatar.png'}"
                    class="recommend-photo">

                    <div class="recommend-info">

                        <h3>${student.name}</h3>

                        <p>
                            ${student.department} •
                            ${student.semester} Semester •
                            ${student.hostel}
                        </p>

                    </div>

                </div>

                <div class="recommend-right">

                    <div class="match-badge">

                        ${match}% Match

                    </div>

                    <div class="recommend-buttons">

                        <a href="#"
                        class="view-btn"
                        onclick="viewStudent(${student.id})">

                        View Profile

                        </a>

                        <a href="#"
                        class="chat-btn"
                        onclick="chatWithStudent(${student.id})">

                        Chat

                        </a>

                    </div>

                </div>

            </div>

            `;

        }

        // Student Card
        studentsContainer.innerHTML += `

        <div class="student-card">

            <div class="student-header">

                <img
                src="${student.photo || 'images/avatar.png'}"
                class="student-photo">

                <div class="student-basic">

                    <h3>${student.name}</h3>

                    <p>
                    ${student.department}
                    •
                    ${student.semester} Semester
                    </p>

                    <span class="hostel-badge">

                    🏠 ${student.hostel}

                    </span>

                </div>

                <div class="student-match">

                    ${match}%

                </div>

            </div>

            <div class="student-footer">

                <a href="#"
                class="view-btn"
                onclick="viewStudent(${student.id})">

                View Profile

                </a>

                <a href="#"
                class="chat-btn"
                onclick="chatWithStudent(${student.id})">

                Chat

                </a>

            </div>

        </div>

        `;

    });

}

// Initial Load
renderStudents();

// Live Events
searchInput.addEventListener("input", renderStudents);

departmentFilter.addEventListener("change", renderStudents);

semesterFilter.addEventListener("change", renderStudents);

genderFilter.addEventListener("change", ()=>{

    updateHostelFilter();

    renderStudents();

});

hostelFilter.addEventListener("change", renderStudents);

sortFilter.addEventListener("change", renderStudents);