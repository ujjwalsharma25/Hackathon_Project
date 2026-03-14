// validation.js - Updated and strong validation logic

// Run validation setup when page loads or user clicks
document.addEventListener('DOMContentLoaded', () => {
    applyValidationOverride();
});
document.addEventListener('click', () => {
    applyValidationOverride();
});

function applyValidationOverride() {
    
    // Validation rules (Regex Patterns)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // valid email format
    const phonePattern = /^[6-9]\d{9}$/; // Indian mobile number (10 digits starting 6-9)

    // 1. Login validation function
    window.dummyLogin = function() {
        const modal = document.getElementById('login-modal');
        const inputs = modal.querySelectorAll('input');
        
        const userInput = inputs[0]; 
        const passInput = inputs[1];

        let isValid = true;

        // Username check (must be email or phone number)
        if (!emailPattern.test(userInput.value.trim()) && !phonePattern.test(userInput.value.trim())) {
            showError(userInput);
            isValid = false;
        } else {
            clearError(userInput);
        }

        // Password check (minimum 6 characters)
        if (passInput.value.length < 6) {
            showError(passInput);
            isValid = false;
        } else {
            clearError(passInput);
        }

        if (!isValid) {
            if (navigator.vibrate) navigator.vibrate(200);
            alert("Please enter a valid email/phone number and a password of at least 6 characters.");
            return;
        }

        // Login success
        proceedLogin();
    };

    // 2. Sign Up validation
    window.dummySignUp = function() {

        const modal = document.getElementById('login-modal');
        const nameInput = modal.querySelector('input[type="text"]');
        const emailInput = modal.querySelector('input[type="email"]');
        const passInput = modal.querySelector('input[type="password"]');

        let isValid = true;

        // Name validation (minimum 3 characters)
        if (nameInput && nameInput.value.trim().length < 3) {
            showError(nameInput);
            isValid = false;
        } else if (nameInput) {
            clearError(nameInput);
        }

        // Email validation
        if (emailInput && !emailPattern.test(emailInput.value.trim())) {
            showError(emailInput);
            isValid = false;
        } else if (emailInput) {
            clearError(emailInput);
        }

        // Password validation
        if (passInput && passInput.value.length < 6) {
            showError(passInput);
            isValid = false;
        } else if (passInput) {
            clearError(passInput);
        }

        if (!isValid) {
            if (navigator.vibrate) navigator.vibrate(200);
            alert("Invalid form data! (Name 3+ characters, valid email, password 6+ characters)");
            return;
        }

        proceedSignUp();
    };

    // -------- Helper Functions --------

    // Show error style
    function showError(input) {
        input.style.border = "2px solid #f42a41";
        input.style.backgroundColor = "#fff5f5";
        
        input.addEventListener('input', function() {
            clearError(this);
        });
    }

    // Clear error style
    function clearError(input) {
        input.style.border = "1px solid #ddd";
        input.style.backgroundColor = "white";
    }

    // Login success process
    function proceedLogin() {
        const btn = document.querySelector('.login-btn-submit');
        const originalText = btn.innerText;
        btn.innerText = 'Verifying...';
        
        setTimeout(() => {
            btn.innerText = originalText;
            alert('Login successful!');
            closeInteractions();
            
            const loginBtn = document.querySelector('.btn-login');
            if(loginBtn) loginBtn.innerText = '👤 My Profile';
        }, 1000);
    }

    // Sign Up success process
    function proceedSignUp() {
        const btn = document.querySelector('.login-btn-submit');
        const originalText = btn.innerText;
        btn.innerText = 'Please wait...';
        
        setTimeout(() => {
            btn.innerText = originalText;
            alert('Congratulations! Your account has been created.');
            
            const modalContent = document.querySelector('#login-modal .interaction-content');
            modalContent.innerHTML = `
                <span class="close-interaction" onclick="closeInteractions()">&times;</span>
                <h2 style="margin-bottom: 20px; color: var(--primary);">Welcome!</h2>
                <input type="email" placeholder="Email or Phone Number" class="login-input">
                <input type="password" placeholder="Password" class="login-input">
                <button class="login-btn-submit" onclick="dummyLogin()">Login</button>
                <p style="margin-top:15px; font-size:0.9rem;">Don't have an account? <a href="#" id="go-to-signup" style="color:var(--primary); font-weight:bold;">Sign Up</a></p>
            `;
        }, 1500);
    }
}