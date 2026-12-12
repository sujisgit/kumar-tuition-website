const joinBtn = document.getElementById("joinBtn");

joinBtn.addEventListener("click", function() {

    const phoneNumber = "916382887961";

    const message = "Hello, I want to join Kumar Tuition.";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();

    const studentClass = document.getElementById("studentClass").value;

    const phone = document.getElementById("studentPhone").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name === "" || studentClass === "" || phone === "") {
        formMessage.textContent = "Please fill in all details.";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        formMessage.textContent = "Please enter a valid 10-digit phone number.";
        return;
    }

    const message =
        "Hello Kumar Tuition!" +
        "\nStudent Name: " + name +
        "\nClass: " + studentClass +
        "\nPhone: " + phone;

    const phoneNumber = "916382887961";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

    formMessage.textContent = "Your enquiry is ready to send on WhatsApp!";

});

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function() {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


const learnMoreButtons = document.querySelectorAll(".learn-more");

learnMoreButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const course = button.dataset.course;

        const details = button.parentElement.querySelector(".course-details");

        const courseInfo = {
            mathematics: "Learn algebra, geometry, trigonometry and more!",
            physics: "Understand motion, force, energy and the laws of physics!",
            chemistry: "Explore chemical reactions, elements and compounds!",
            computer: "Learn programming, computer fundamentals and technology!"
        };

        details.textContent = courseInfo[course];

    });

});


const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

});

reveals.forEach(function(element) {
    observer.observe(element);
});



const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }

});
