// -----------------------------
// 1. FAQ Toggle
// -----------------------------
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
        const p = item.querySelector('p');
        const icon = item.querySelector('span');

        p.style.display = p.style.display === 'block' ? 'none' : 'block';
        icon.textContent = icon.textContent === '+' ? '-' : '+';
    });
});


// -----------------------------
// 2. Center last feature card
// -----------------------------
const featureCards = document.querySelectorAll(".features .card");
const lastFeatureCard = featureCards[featureCards.length - 1];

lastFeatureCard.style.marginLeft = "auto";
lastFeatureCard.style.marginRight = "auto";


// -----------------------------
// 3. Smooth scroll for navigation links
// -----------------------------
document.querySelectorAll("nav a, .cta, .create-btn").forEach(link => {
    link.addEventListener("click", function(e) {
        if (this.hash) {
            e.preventDefault();
            const target = document.querySelector(this.hash);
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});


// -----------------------------
// 4. Add shadow to header on scroll
// -----------------------------
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
        header.style.backgroundColor = "#ffffff";
    } else {
        header.style.boxShadow = "none";
        header.style.backgroundColor = "transparent";
    }
});


// -----------------------------
// 5. Reveal animations for cards when visible
// -----------------------------
const revealElements = document.querySelectorAll(".card, .highlight-card, .footer-container");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "0.7s ease";
    observer.observe(el);
});


// -----------------------------
// 6. Hero Button Hover Animation (JS powered)
// -----------------------------
const heroBtn = document.querySelector(".fancy-btn");

heroBtn.addEventListener("mouseover", () => {
    heroBtn.style.transform = "scale(1.08)";
    heroBtn.style.boxShadow = "0 10px 20px rgba(0,0,0,0.25)";
});

heroBtn.addEventListener("mouseout", () => {
    heroBtn.style.transform = "scale(1)";
    heroBtn.style.boxShadow = "none";
});


// -----------------------------
// 7. Social Media Icon Hover Effects
// -----------------------------
document.querySelectorAll(".footer-social a").forEach(icon => {
    icon.addEventListener("mouseover", () => {
        icon.style.transform = "scale(1.3)";
        icon.style.transition = "0.2s";
    });
    icon.addEventListener("mouseout", () => {
        icon.style.transform = "scale(1)";
    });
});

