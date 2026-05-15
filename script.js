 // contact form
let form = document.getElementById("contactForm");
let formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!name.value || !email.value || !msg.value) {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
    } else {
        formMessage.textContent = "Message sent!";
        formMessage.style.color = "green";
        form.reset();
    }
});
