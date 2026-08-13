// ==========================================
// RoomMate AI
// Student Profile
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Load selected student
    const student = JSON.parse(
        localStorage.getItem("selectedStudent")
    );

    if(!student){

        window.location.href = "dashboard.html";
        return;

    }

    // Profile Image
    document.getElementById("studentImage").src =
        student.photo || "images/avatar.png";

    // Name
    document.getElementById("studentName").textContent =
        student.name;

    // University
    document.getElementById("studentUniversity").textContent =
        student.university;

    // Department
    document.getElementById("studentDepartment").textContent =
        student.department;

    // Semester
    document.getElementById("studentSemester").textContent =
        student.semester;

    // Hostel
    document.getElementById("studentHostel").textContent =
        student.hostel;

    // Gender
    document.getElementById("studentGender").textContent =
        student.gender;

    // Lifestyle
    document.getElementById("studentLifestyle").textContent =
        student.lifestyleType || "Balanced Lifestyle";

    // Personality
    document.getElementById("studentPersonality").textContent =
        student.personalityType || "Friendly";

    // Match Percentage
    document.getElementById("matchPercent").textContent =
        Math.floor(Math.random()*16)+85 + "%";

});