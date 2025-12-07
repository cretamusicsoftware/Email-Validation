// Select the input field and email icon
const input = document.querySelector("input"),
emailIcon = document.querySelector(".email-icon");

// Listen for user input whenever a key is released
input.addEventListener("keyup", () => {

// Regular expression pattern for basic email validation
let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

// If input is empty, reset icon to default state
if (input.value === "") {
emailIcon.classList.replace("uil-check-circle", "uil-envelope");
emailIcon.style.color = "#b4b4b4"; // Neutral gray color
return;
}

// If the email matches the pattern (valid email)
if (input.value.match(pattern)) {
emailIcon.classList.replace("uil-envelope", "uil-check-circle");
emailIcon.style.color = "#4bb543"; // Green for success
return;
}

// If email is invalid, show error state
emailIcon.classList.replace("uil-check-circle", "uil-envelope");
emailIcon.style.color = "#de0611"; // Red for error
});