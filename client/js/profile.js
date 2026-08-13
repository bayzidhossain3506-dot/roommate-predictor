
// ==========================
// SAVE PROFILE
// ==========================

const profileForm = document.getElementById("profileForm");

profileForm.addEventListener("submit", function(e){

    e.preventDefault();

 const student = {
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    gender: document.getElementById("gender").value,
    university: document.getElementById("university").value,
    department: document.getElementById("department").value,
    semester: document.getElementById("semester").value,
    hostel: document.getElementById("hostel").value,
    about: document.getElementById("about").value,

    // Add this line
    photo: localStorage.getItem("studentPhoto") || "images/avatar.png"
};

    // Save all data
    localStorage.setItem("studentProfile", JSON.stringify(student));
    // ==============================
// Save Student to Student Database
// ==============================

let allStudents =

JSON.parse(localStorage.getItem("allStudents")) || [];
[
  {
    name: "Bayzid",
    gender: "Male",
    hostel: "KP-8",
    department: "CSE"
  },
  {
    name: "Alex",
    gender: "Male",
    hostel: "KP-5",
    department: "ECE"
  },
  {
    name: "Priya",
    gender: "Female",
    hostel: "QC-10",
    department: "IT"
  }
]

// Remove old record if same user edits profile
allStudents = allStudents.filter(
    s => s.name !== student.name
);

// Add new profile
allStudents.push(student);

// Save database
localStorage.setItem(
    "allStudents",
    JSON.stringify(allStudents)
);

    // Mark profile as completed
    localStorage.setItem("profileCompleted","true");

    alert("Profile Saved Successfully!");

    // Redirect
    window.location.href="dashboard.html";

});
const profileImage = document.getElementById("profileImage");
const profilePreview = document.getElementById("profilePreview");

profileImage.addEventListener("change", function(){

    const file = this.files[0];

    if(file){

        const reader = new FileReader();

        reader.onload = function(e){

            profilePreview.src = e.target.result;

            localStorage.setItem("studentPhoto", e.target.result);

        };

        reader.readAsDataURL(file);

    }

});

window.onload = function(){

    const savedPhoto = localStorage.getItem("studentPhoto");

    if(savedPhoto){

        profilePreview.src = savedPhoto;

    }

};
const gender = document.getElementById("gender");
const hostel = document.getElementById("hostel");


gender.addEventListener("change", () => {

    hostel.innerHTML = '<option value="">Select Hostel</option>';

    const list =
        gender.value === "Male"
        ? boysHostels
        : girlsHostels;

    list.forEach(item => {

        hostel.innerHTML +=
        `<option value="${item}">${item}</option>`;

    });

});
// ===============================
// Dynamic Hostel List
// ===============================

const boysHostels = [];

for(let i=1;i<=26;i++){

    boysHostels.push("KP-" + i);

}

const girlsHostels = [];

for(let i=1;i<=26;i++){

    girlsHostels.push("QC-" + i);

}

gender.addEventListener("change", () => {

    hostel.innerHTML =
    '<option value="">Select Hostel</option>';

    if(gender.value === "Male"){

        boysHostels.forEach(item=>{

            hostel.innerHTML +=
            `<option value="${item}">
                ${item}
            </option>`;

        });

    }

    else if(gender.value === "Female"){

        girlsHostels.forEach(item=>{

            hostel.innerHTML +=
            `<option value="${item}">
                ${item}
            </option>`;

        });

    }

});