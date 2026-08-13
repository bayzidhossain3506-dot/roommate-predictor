// ==========================================
// RoomMate AI Chat
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
// Emoji Picker
// ==========================================

emojiBtn.addEventListener("click", () => {

    if(emojiPicker.style.display === "block"){

        emojiPicker.style.display = "none";

    }else{

        emojiPicker.style.display = "block";

    }

});

emojiPicker.addEventListener("click", (e) => {

    if(e.target.textContent.trim() !== ""){

        input.value += e.target.textContent;

        input.focus();

    }

});
const onlineStatus = document.getElementById("onlineStatus");
const emojiBtn = document.getElementById("emojiBtn");
const emojiPicker = document.getElementById("emojiPicker");
const imageBtn = document.getElementById("imageBtn");
const imageInput = document.getElementById("imageInput");
// ==========================================
// Load Selected Student
// ==========================================

const student = JSON.parse(
    localStorage.getItem("selectedStudent")
);

if(student){

    // Student Name
    document.getElementById("chatName").textContent =
        student.name;

    // Student Photo
    const chatPhoto =
        document.getElementById("chatPhoto");

    if(chatPhoto){

        chatPhoto.src =
            student.photo || "images/avatar.png";

    }

}

    const chatBody = document.getElementById("chatBody");

    const input = document.getElementById("messageInput");

    const sendBtn = document.getElementById("sendBtn");
    // ==========================================
// Image Sharing
// ==========================================

imageBtn.addEventListener("click", () => {

    imageInput.click();

});

imageInput.addEventListener("change", function(){

    const file = this.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

        const div = document.createElement("div");

        div.className = "message sent";

        div.innerHTML = `

            <img
                src="${e.target.result}"
                class="chat-image"
            >

        `;

        chatBody.appendChild(div);

        chatBody.scrollTop = chatBody.scrollHeight;

        saveMessages();

    };

    reader.readAsDataURL(file);

});

    // Load old messages
    loadMessages();
    // ==========================================
// Online / Offline Status
// ==========================================

onlineStatus.textContent = "🟢 Online";

// Randomly change status every 15 seconds
setInterval(() => {

    const online = Math.random() > 0.3;

    if (online) {

        onlineStatus.textContent = "🟢 Online";
        onlineStatus.style.color = "#90EE90";

    } else {

        onlineStatus.textContent = "⚪ Offline";
        onlineStatus.style.color = "#dddddd";

    }

}, 15000);

    // Send Button
    sendBtn.addEventListener("click", sendMessage);

    // Press Enter
    input.addEventListener("keypress", function(e){

        if(e.key === "Enter"){

            sendMessage();

        }

    });

    function sendMessage(){

        const text = input.value.trim();

        if(text === "") return;

        addMessage(text,"sent");

        input.value = "";

        saveMessages();

        // Auto Reply

 // Show Typing...

const typing = document.createElement("div");

typing.className = "message received typing";

typing.innerHTML = `

    <div class="message-text">

        Typing...

    </div>

`;

chatBody.appendChild(typing);

chatBody.scrollTop = chatBody.scrollHeight;

setTimeout(() => {

    typing.remove();

    const replies = [

        "Hi 😊",

        "Nice to meet you!",

        "I'm looking for a roommate too.",

        "Which hostel are you staying in?",

        "Sounds good 👍",

        "Let's discuss more."

    ];

    const randomReply =
        replies[
            Math.floor(
                Math.random() * replies.length
            )
        ];

    addMessage(randomReply, "received");

    saveMessages();

}, 1500);

    }

function addMessage(text, type){

    const div = document.createElement("div");

    div.className = "message " + type;

    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    if(type === "sent"){

        div.innerHTML = `

            <div class="message-text">
                ${text}
            </div>

            <div class="message-footer">

                <span class="message-time">
                    ${time}
                </span>

                <span class="message-status">
                    ✓ Sent
                </span>

            </div>

        `;

        setTimeout(()=>{

            const status = div.querySelector(".message-status");

            if(status){

                status.innerHTML = "✓✓ Seen";

            }

            saveMessages();

        },2000);

    }

    else{

        div.innerHTML = `

            <div class="message-text">
                ${text}
            </div>

            <div class="message-footer">

                <span class="message-time">
                    ${time}
                </span>

            </div>

        `;

    }

    chatBody.appendChild(div);

    chatBody.scrollTop = chatBody.scrollHeight;

}

function saveMessages(){

    const student = JSON.parse(
        localStorage.getItem("selectedStudent")
    );

    if(!student) return;

    localStorage.setItem(

        "chat_" + student.id,

        chatBody.innerHTML

    );

}
function loadMessages(){

    const student = JSON.parse(
        localStorage.getItem("selectedStudent")
    );

    if(!student) return;

    const saved = localStorage.getItem(
        "chat_" + student.id
    );

    if(saved){

        chatBody.innerHTML = saved;

        chatBody.scrollTop = chatBody.scrollHeight;

    }

}
});