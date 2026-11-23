
// ==============================
// NAVBAR AUTO CLOSE ON MOBILE
// ==============================

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarMenu = document.querySelector("#navbarMenu");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        if (navbarMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }
    });
});


// ==============================
// BACK TO TOP BUTTON
// ==============================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});


// ==============================
// CURRENT YEAR
// ==============================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please complete all fields.";
        return;
    }

    const emailBody =
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Message:\n" + message;

    const mailtoLink =
        "mailto:arslan.axoraweb@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(emailBody);

    formStatus.textContent =
        "Opening your email application...";

    window.location.href = mailtoLink;

});
