
// Initialize AOS safely
if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 80
    });
}

// Service Search
const searchInput = document.getElementById("serviceSearch");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const value = this.value.toLowerCase().trim();

        document.querySelectorAll(
            ".card, .service-card, .category-card"
        ).forEach(item => {
            item.style.display = item.innerText
                .toLowerCase()
                .includes(value) ? "" : "none";
        });
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        if (!href || href === "#") return;

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Navbar Shadow on Scroll
const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", function () {
        navbar.classList.toggle("shadow", window.scrollY > 20);
    });
}

// Start Website at Top
window.addEventListener("load", function () {
    window.scrollTo(0, 0);
});

// ACTIVE NAVBAR MENU HIGHLIGHTING

const sections = document.querySelectorAll(
    "#Home, #services, #about, #contact"
);

const menuLinks = document.querySelectorAll(
    ".navbar-nav a.nav-link"
);

function updateActiveMenu() {
    let currentSection = "Home";

    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {
        if (scrollPosition >= section.offsetTop) {
            currentSection = section.id;
        }
    });

    // Highlight Contact when the visitor reaches the bottom
    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = "contact";
    }

    menuLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveMenu, {
    passive: true
});

window.addEventListener("load", updateActiveMenu);
