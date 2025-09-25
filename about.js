// /JS/about.js
document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("open");

        // حركة الـ X
        hamburger.children[0].classList.toggle("rotate1");
        hamburger.children[1].classList.toggle("fade");
        hamburger.children[2].classList.toggle("rotate2");
    });
});
