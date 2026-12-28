
// ==================================
// NEHA FRANCIS - PORTFOLIO
// JavaScript Interactions
// ==================================

// 1. Reveal sections while scrolling

const sections = document.querySelectorAll(
    '.hero, .content-section, .contact-section'
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

sections.forEach((section) => {
    observer.observe(section);
});


// 2. Update copyright year automatically

const footerText = document.querySelector('.footer p');

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Neha Francis. All rights reserved.`;
}


// 3. Smooth navigation

document.querySelectorAll('.nav-links a, .logo').forEach((link) => {

    link.addEventListener('click', (event) => {

        const target = document.querySelector(link.getAttribute('href'));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});
