document.addEventListener("DOMContentLoaded", () => {

    // Loader
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.display = "none";
        }, 1000);
    }

    // Mobile Menu
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    // Close menu on click
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks?.classList.remove("active");
        });
    });

    // Theme Toggle
    const themeToggle = document.getElementById("theme-toggle");

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                localStorage.setItem("theme", "light");
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }

    // Typing Effect
    const typingText = document.querySelector(".typing-text");

    if (typingText) {
        const words = [
            "Software Developer",
            "Web Developer",
            "Cloud Enthusiast",
            "IT Student",
            "Java Developer"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function type() {
            const currentWord = words[wordIndex];

            if (!deleting) {
                typingText.textContent =
                    currentWord.substring(0, charIndex + 1);

                charIndex++;

                if (charIndex === currentWord.length) {
                    deleting = true;
                    setTimeout(type, 1500);
                    return;
                }
            } else {
                typingText.textContent =
                    currentWord.substring(0, charIndex - 1);

                charIndex--;

                if (charIndex === 0) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                }
            }

            setTimeout(type, deleting ? 50 : 100);
        }

        type();
    }

    // Skill Bars
    const bars = document.querySelectorAll(".progress-bar");

    function animateBars() {
        bars.forEach(bar => {
            const top = bar.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {
                bar.style.width =
                    bar.dataset.width + "%";
            }
        });
    }

    animateBars();
    window.addEventListener("scroll", animateBars);

    // Reveal Animation
    const revealItems = document.querySelectorAll(
        ".section,.project-card,.info-card,.cert-card,.education-card,.timeline-item"
    );

    revealItems.forEach(item => {
        item.classList.add("reveal");
    });

    function reveal() {
        revealItems.forEach(item => {
            if (
                item.getBoundingClientRect().top <
                window.innerHeight - 100
            ) {
                item.classList.add("active");
            }
        });
    }

    reveal();
    window.addEventListener("scroll", reveal);

    // Back To Top
    const topBtn = document.getElementById("backToTop");

    if (topBtn) {

        window.addEventListener("scroll", () => {
            topBtn.style.display =
                window.scrollY > 500 ? "block" : "none";
        });

        topBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Contact Form
    const form = document.querySelector(".contact-form");

    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();
            alert("Message Sent Successfully!");
            form.reset();
        });
    }

    // Footer Year
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML =
            `© ${new Date().getFullYear()} Yuthesh Saran. All Rights Reserved.`;
    }

});