// enter_fix.js - Logic to submit using the Enter key on the keyboard

document.addEventListener('keydown', function(event) {
    // 1. Check if the user pressed the 'Enter' key
    if (event.key === "Enter") {
        
        // 2. Check if the login modal is currently open
        const loginModal = document.getElementById('login-modal');
        
        // If the modal is in flex (open) state
        if (loginModal && loginModal.style.display === 'flex') {
            
            event.preventDefault(); // Stop default reload behavior

            // 3. Find the submit button inside the modal
            // (Whether it is login or sign up button, it will detect that)
            const submitButton = loginModal.querySelector('.login-btn-submit');

            // 4. If the button is found, click it virtually
            if (submitButton) {
                submitButton.click();
            }
        }
    }
});