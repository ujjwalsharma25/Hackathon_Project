// signup.js - Login and Sign Up Toggle Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // Login and Sign Up HTML templates
    const loginHTML = `
        <span class="close-interaction" onclick="closeInteractions()">&times;</span>
        <h2 style="margin-bottom: 20px; color: var(--primary);">Welcome!</h2>
        <input type="email" placeholder="Email or Phone Number" class="login-input">
        <input type="password" placeholder="Password" class="login-input">
        <button class="login-btn-submit" onclick="dummyLogin()">Login</button>
        <p style="margin-top:15px; font-size:0.9rem;">Don't have an account? <a href="#" id="go-to-signup" style="color:var(--primary); font-weight:bold;">Sign Up</a></p>
    `;

    const signupHTML = `
        <span class="close-interaction" onclick="closeInteractions()">&times;</span>
        <h2 style="margin-bottom: 20px; color: var(--secondary);">Create New Account</h2>
        <input type="text" placeholder="Your Name" class="login-input">
        <input type="email" placeholder="Email" class="login-input">
        <input type="password" placeholder="Password" class="login-input">
        <button class="login-btn-submit" style="background: var(--secondary);" onclick="dummySignUp()">Register</button>
        <p style="margin-top:15px; font-size:0.9rem;">Already have an account? <a href="#" id="go-to-login" style="color:var(--secondary); font-weight:bold;">Login</a></p>
    `;

    // Event delegation (to handle clicks anytime)
    document.body.addEventListener('click', (e) => {
        
        const modalContent = document.querySelector('#login-modal .interaction-content');
        
        // 1. If user clicks "Sign Up"
        if (e.target.innerText === 'Sign Up' || e.target.id === 'go-to-signup') {
            e.preventDefault();
            // Replace form with signup form
            modalContent.innerHTML = signupHTML;
        }

        // 2. If user clicks "Login" from the signup page
        else if (e.target.innerText === 'Login' && e.target.id === 'go-to-login') {
            e.preventDefault();
            // Restore login form
            modalContent.innerHTML = loginHTML;
        }
    });

    // 3. Dummy registration function
    window.dummySignUp = function() {
        const btn = document.querySelector('.login-btn-submit');
        btn.innerText = 'Please wait...';
        
        setTimeout(() => {
            alert('Congratulations! Your account has been created. Now login.');
            // Automatically switch back to login page
            document.querySelector('#login-modal .interaction-content').innerHTML = loginHTML;
        }, 1500);
    }
});