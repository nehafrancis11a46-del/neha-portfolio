
// ==================================
// NEHA FRANCIS - PORTFOLIO
// JavaScript Interactions
// ==================================

// Enable JavaScript animations
document.documentElement.classList.add('js-enabled');


// 1. Reveal sections while scrolling

const sections = document.querySelectorAll(
    '.hero, .content-section, .contact-section'
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

sections.forEach((section) => {
    section.classList.add('reveal');
    revealObserver.observe(section);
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


// 4. Active navigation indicator


// 4. Active navigation indicator

const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNavigation() {
    let currentSection = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 180) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');

        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavigation);
window.addEventListener('load', updateActiveNavigation);


// 5. Back to top button

const backToTop = document.getElementById('backToTop');

if (backToTop) {

    window.addEventListener('scroll', () => {

        if (window.scrollY > 400) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }

    });

    backToTop.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

}
