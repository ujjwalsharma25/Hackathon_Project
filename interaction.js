// interactions.js - Menu Interaction Logic

document.addEventListener('DOMContentLoaded', () => {

    // 1. Create dynamic modal HTML (Login and Alerts)
    const interactionHTML = `
        <div id="login-modal" class="custom-modal">
            <div class="interaction-content">
                <span class="close-interaction" onclick="closeInteractions()">&times;</span>
                <h2 style="margin-bottom: 20px; color: var(--primary);">Welcome!</h2>
                <input type="email" placeholder="Email or Phone Number" class="login-input">
                <input type="password" placeholder="Password" class="login-input">
                <button class="login-btn-submit" onclick="dummyLogin()">Login</button>
                <p style="margin-top:15px; font-size:0.9rem;">Don't have an account? <a href="#" style="color:var(--primary);">Sign Up</a></p>
            </div>
        </div>

        <div id="alert-modal" class="custom-modal">
            <div class="interaction-content">
                <span class="close-interaction" onclick="closeInteractions()">&times;</span>
                <h2 style="margin-bottom: 20px; color: #f42a41;"><i class="fa-solid fa-triangle-exclamation"></i> Emergency Alerts</h2>
                
                <div class="alert-box">
                    <span class="alert-title">⚠️ Child Safety Alert</span>
                    <p>Suspicious activity reported in the Rohini area. Do not leave children alone.</p>
                    <span class="alert-time">10 minutes ago</span>
                </div>

                <div class="alert-box" style="border-left-color: #ffa502;">
                    <span class="alert-title" style="color: #ffa502;">⚠️ Weather Alert</span>
                    <p>Heavy rain expected in Delhi tomorrow. Carry an umbrella.</p>
                    <span class="alert-time">1 hour ago</span>
                </div>
            </div>
        </div>
    `;

    // Inject into HTML body
    document.body.insertAdjacentHTML('beforeend', interactionHTML);

    // 2. Find menu items and set click events
    const navItems = document.querySelectorAll('.nav-links a, .nav-links button');
    
    navItems.forEach(item => {
        const text = item.innerText.trim();

        // a) Home button logic
        if (text === 'Home') {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' }); // scroll to top
            });
        }

        // b) Alerts button logic
        else if (text === 'Alerts') {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('alert-modal').style.display = 'flex';
            });
        }

        // c) Login button logic
        else if (text.includes('Login')) {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('login-modal').style.display = 'flex';
            });
        }
    });

    // 3. Close and other functions
    window.closeInteractions = function() {
        document.querySelectorAll('.custom-modal').forEach(modal => {
            modal.style.display = 'none';
        });
    }

    // Dummy login function
    window.dummyLogin = function() {
        const btn = document.querySelector('.login-btn-submit');
        const originalText = btn.innerText;
        btn.innerText = 'Verifying...';
        
        setTimeout(() => {
            btn.innerText = originalText;
            alert('Login successful! (This is a demo)');
            closeInteractions();
            
            // Change login button to profile
            document.querySelector('.btn-login').innerText = '👤 My Profile';
        }, 1500);
    }

    // Close modal when clicking outside
    window.onclick = function(event) {
        if (event.target.classList.contains('custom-modal')) {
            closeInteractions();
        }
        // Prevent breaking other modal logic like map or post modal
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    }
});