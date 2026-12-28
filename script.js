// Tells style.css that JavaScript is running, so the phone menu can collapse
document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

// ---------- Phone menu ----------
function setMenu(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after choosing a section
navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        setMenu(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
        setMenu(false);
        menuButton.focus();
    }
});

// ---------- Highlight the current section in the nav bar ----------
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        const link = navLinks.querySelector(`a[href="#${entry.target.id}"]`);

        if (entry.isIntersecting) {
            link.setAttribute("aria-current", "true");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}, {
    // Only counts the section crossing the middle of the screen
    rootMargin: "-50% 0px -50% 0px"
});

document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
