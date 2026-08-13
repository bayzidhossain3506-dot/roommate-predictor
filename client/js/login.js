// =======================================
// RoomMate AI Login System
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    // If already logged in
    const loggedInUser = localStorage.getItem("loggedInUser");

    if(loggedInUser){

        window.location.href = "dashboard.html";
        return;

    }

    const form = document.getElementById("loginForm");

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const email = document
            .getElementById("email")
            .value
            .trim()
            .toLowerCase();

        const password = document
            .getElementById("password")
            .value;

        // Load users
        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        // Find matching account
        const user = users.find(u =>
            u.email === email &&
            u.password === password
        );

        if(!user){

            alert("Invalid Email or Password");
            return;

        }

        // Save Login Session
        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );

        alert("Login Successful!");

        // Go Dashboard
        window.location.href = "dashboard.html";

    });

});