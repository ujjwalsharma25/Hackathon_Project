// advanced.js - Advanced Functionality

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Create Dark Mode Toggle Button and Logic
    const themeBtn = document.createElement('button');
    themeBtn.className = 'theme-toggle';
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    themeBtn.title = "Enable Dark Mode";
    document.body.appendChild(themeBtn);

    themeBtn.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.body.removeAttribute('data-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    });

    // 2. Live Search
    // Selecting the previous search input field
    const searchInput = document.querySelector('.search-box input');
    
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchText = e.target.value.toLowerCase();
            
            // Filtering using the 'items' array from script.js
            const filtered = items.filter(item => 
                item.title.toLowerCase().includes(searchText) || 
                item.location.toLowerCase().includes(searchText) ||
                item.category.toLowerCase().includes(searchText)
            );

            // Update the grid with new filtered data
            updateGrid(filtered);
        });
    }

    // 3. Voice Search
    // Convert search icon to microphone
    const searchIcon = document.querySelector('.search-icon');
    if(searchIcon && 'webkitSpeechRecognition' in window) {
        searchIcon.classList.remove('fa-magnifying-glass');
        searchIcon.classList.add('fa-microphone');
        searchIcon.title = "Click to search by voice";

        const recognition = new webkitSpeechRecognition();
        recognition.lang = 'bn-BD'; // Bangla support

        searchIcon.addEventListener('click', () => {
            recognition.start();
            searchIcon.classList.add('listening');
        });

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            searchInput.value = transcript;
            searchIcon.classList.remove('listening');
            
            // Trigger automatic search
            const eventInput = new Event('input');
            searchInput.dispatchEvent(eventInput);
        };

        recognition.onend = () => {
            searchIcon.classList.remove('listening');
        };
    }

    // 4. Image Preview (Image Preview in Modal)
    const fileInput = document.querySelector('.file-upload input[type="file"]');
    const uploadArea = document.querySelector('.file-upload');
    
    // Create a div for preview
    const previewDiv = document.createElement('div');
    previewDiv.className = 'image-preview-area';
    // Place it just after the upload area
    uploadArea.parentNode.insertBefore(previewDiv, uploadArea.nextSibling);

    if(fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if(file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    previewDiv.style.display = 'block';
                    previewDiv.style.backgroundImage = `url(${event.target.result})`;
                    
                    // Change text
                    uploadArea.querySelector('span').innerHTML = '<i class="fa-solid fa-check"></i> Image selected';
                    uploadArea.querySelector('span').style.color = 'var(--primary)';
                }
                reader.readAsDataURL(file);
            }
        });
    }

});

// Helper function to update grid (without overriding script.js logic)
function updateGrid(filteredItems) {
    const grid = document.getElementById('items-grid');
    grid.innerHTML = ''; // clear

    if(filteredItems.length === 0) {
        grid.innerHTML = '<p style="text-align:center; width:100%; color:#64748b;">Sorry, no information found.</p>';
        return;
    }

    // Create cards like script.js
    filteredItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        const badgeClass = item.type === 'lost' ? 'tag-lost' : 'tag-found';
        const badgeText = item.type === 'lost' ? 'Lost' : 'Found';

        card.innerHTML = `
            <div class="card-img-container">
                <img src="${item.image}" alt="${item.title}" class="card-img">
                <span class="status-tag ${badgeClass}">${badgeText}</span>
            </div>
            <div class="card-body">
                <p style="font-size: 0.8rem; color: #94a3b8; text-transform: uppercase; font-weight: 700;">${item.category}</p>
                <h3>${item.title}</h3>
                <div class="meta-info">
                    <span><i class="fa-solid fa-location-dot"></i> ${item.location}</span>
                    <span><i class="fa-regular fa-clock"></i> ${item.date}</span>
                </div>
                <div class="card-footer">
                    <span style="font-size:0.9rem; font-weight:600;">ID: #${item.id}024</span>
                    <a href="#" class="btn-contact">Contact</a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}