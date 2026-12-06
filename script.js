
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

// Мобильное меню
if (menuToggle && navigation) {
    function closeMenu() {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
        menuToggle.textContent = "☰";
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Закрыть меню" : "Открыть меню"
        );
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}

// Анимация появления блоков
const revealElements = document.querySelectorAll(
    ".about-content, .menu-card, .quote-overlay, .review-card, .contact-content, .contact-details"
);

if ("IntersectionObserver" in window) {
    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

// Демонстрационная форма
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !phone || !message) {
            formMessage.textContent = "Пожалуйста, заполни все поля.";
            return;
        }

        formMessage.textContent =
            `Спасибо, ${name}! Это демонстрационная форма. Заявка пока не отправляется.`;

        contactForm.reset();
    });
}
