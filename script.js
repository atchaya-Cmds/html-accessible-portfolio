// Mobile Navigation
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        console.log("Navigating to: " + this.textContent);
    });
});

// Contact Form Message
function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

// Current Year
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML =
        "© " + new Date().getFullYear() +
        " Atchaya. All Rights Reserved.";
}