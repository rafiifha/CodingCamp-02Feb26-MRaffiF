function replaceName() {
    let name = prompt("Please enter your name:", "Harfi");
    if (!name) name = "Guest";
    document.getElementById("name-span").innerText = name;
}

function validateForm(event) {
    event.preventDefault();

    const name = document.forms["message-form"]["name"].value;
    const dob = document.forms["message-form"]["dob"].value;
    const gender = document.forms["message-form"]["gender"].value;
    const message = document.forms["message-form"]["message"].value;

    if (name === "" || dob === "" || gender === "" || message === "") {
        alert("Please fill in all fields.");
        return false;
    }

    // Logic Time
    const now = new Date();
    
    const options = { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        timeZone: 'Asia/Jakarta', 
        timeZoneName: 'short' 
    };
    
    const timeString = now.toLocaleString('en-GB', options); 
    
    document.getElementById("current-time").innerText = timeString;

    // Set Values to Output Box
    document.getElementById("result-name").innerText = name;
    document.getElementById("result-dob").innerText = dob;
    document.getElementById("result-gender").innerText = gender;
    document.getElementById("result-message").innerText = message;

    return false;
}

document.addEventListener('DOMContentLoaded', function() {
    replaceName();
    
    const form = document.getElementById("message-form");
    form.addEventListener("submit", validateForm);
    
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenu.addEventListener('click', () => {
        if (navLinks.style.display === "flex") {
            navLinks.style.display = "none";
        } else {
            navLinks.style.display = "flex";
        }
    });
});