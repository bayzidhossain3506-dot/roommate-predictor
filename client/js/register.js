// =======================================
// RoomMate AI Registration System
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("registerForm");

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Check empty fields
        if(username === "" || email === "" || password === "" || confirmPassword === ""){

            alert("Please fill in all fields.");
            return;

        }

        // Password match
        if(password !== confirmPassword){

            alert("Passwords do not match.");
            return;

        }

        // Get existing users
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Check duplicate email
        const exists = users.find(user => user.email === email);

        if(exists){

            alert("Email already registered.");
            return;

        }

        // Create user
        const newUser = {

            id: Date.now(),

            username,

            email,

            password

        };

        // Save user
        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        // Login session
        localStorage.setItem("loggedInUser", JSON.stringify(newUser));

        alert("Registration Successful!");

        // Redirect to dashboard
        window.location.href = "dashboard.html";

    });

});