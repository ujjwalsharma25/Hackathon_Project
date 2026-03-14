// mobile.js - Mobile Menu Logic

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if(hamburger && nav) {
        // 1. Hamburger click event
        hamburger.addEventListener('click', () => {
            // Toggle menu
            nav.classList.toggle('nav-active');
            
            // Icon animation (rotate)
            hamburger.classList.toggle('toggle');

            // Links appear one by one (animation)
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });
        });

        // 2. When any menu link is clicked, the menu will close
        // (so the user doesn't need to manually close it)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if(nav.classList.contains('nav-active')) {
                    nav.classList.remove('nav-active');
                    hamburger.classList.remove('toggle');
                    
                    // Reset animation
                    navLinks.forEach(item => {
                        item.style.animation = '';
                    });
                }
            });
        });
    }
});