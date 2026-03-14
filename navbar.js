// navbar.js - Menu Bar Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll detection logic
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        
        // If the user scrolls more than 50 pixels
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Ripple Effect on buttons
    // Works on login button and all action buttons
    const buttons = document.querySelectorAll('.btn-login, .btn-action, .btn-search');

    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            
            // Get mouse click position
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;

            // Create ripple element
            const ripples = document.createElement('span');
            ripples.className = 'ripple';
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';

            // Append to button
            this.appendChild(ripples);

            // Remove after animation
            setTimeout(() => {
                ripples.remove();
            }, 600);
        });
    });

    // 3. Add active class when menu link is clicked
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        link.addEventListener('click', function() {
            // Remove active class from all other links
            links.forEach(l => l.classList.remove('active'));
            // Add active class to the clicked link
            this.classList.add('active');
        });
    });

});