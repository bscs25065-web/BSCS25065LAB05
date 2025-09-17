function welcometext ()
{
  alert("Welcome To Feasto Munch!");
}

    document.addEventListener
    ("DOMContentLoaded", function()
    {
        const yearSpan = document.getElementById("currentYear");
        if (yearSpan) 
        { 
            const currentYear = new Date().getFullYear();
            yearSpan.textContent = currentYear;
        }
    }
    );
    function stockbutton(id)
     {
    let check = document.getElementById(id).textContent;

    if (check.includes('In Stock')) 
        {
        alert("Item is in Stock");
    } else {
        alert("Item is out of Stock");
    }
}


function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Check if fields are empty
    if (name === "" || email === "" || message === "") {
        alert("All fields must be filled out");
        return false; // stop form submission
    }

    // Check if email is valid
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address");
        return false;
    }

    alert("Form submitted successfully");
    return true; // allow form submission
}


function sendMessage() {
    let input = document.getElementById("user-input").value.toLowerCase().trim();
    let chatLog = document.getElementById("chat-log");

    if (input === "") return; // stop if input is empty

    // Show user message
    let userMsg = document.createElement("p");
    userMsg.textContent = "You: " + input;
    chatLog.appendChild(userMsg);

    // Bot response
    let botMsg = document.createElement("p");
    botMsg.textContent = "Bot: " + getBotResponse(input); // completed
    chatLog.appendChild(botMsg);

    // BONUS: clear the input entered by the user
    document.getElementById("user-input").value = "";

    // Scroll chat to bottom
    chatLog.scrollTop = chatLog.scrollHeight;
}

function getBotResponse(input) {
    if (input.includes("hello") || input.includes("hi")) {
        return "Hello! How can I help you today?";
    } else if (input.includes("about")) {
        return "We are Feasto Munch, your go-to place for tasty fast food!";
    } else if (input.includes("contact")) {
        return "You can reach us at feasto@example.com or call 123-456-7890.";
    } else if (input.includes("thanks")) {
        return "You're welcome!";
    } else {
        return "Sorry, I didn’t understand that. Try asking about us or contact info.";
    }
}


        
    