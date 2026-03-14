// Dummy data for Indian context
const items = [
    {
        id: 1,
        type: 'lost',
        title: 'Smart Card (Aadhaar) Lost',
        location: 'Rohini Sector 10, Delhi',
        date: 'Today 10 AM',
        category: 'Documents',
        image: 'https://s.yimg.com/zb/imgv1/6447bc78-6e0d-3326-b718-c71c32ce9a08/t_500x300'
    },
    {
        id: 2,
        type: 'found',
        title: 'iPhone 13 Pro',
        location: 'Connaught Place, Delhi',
        date: 'Yesterday',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1661255430102-30c82e0d3ef6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0'
    },
    {
        id: 3,
        type: 'lost',
        title: 'White Cat',
        location: 'Dwarka Sector 7, Delhi',
        date: '2 days ago',
        category: 'Pet',
        image: 'https://images.unsplash.com/photo-1638164107364-67ee267f51d3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0'
    },
    {
        id: 4,
        type: 'found',
        title: 'Keys',
        location: 'Delhi University North Campus',
        date: '5 hours ago',
        category: 'Others',
        image: 'https://images.unsplash.com/photo-1533696848654-6bdf438edea4?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0'
    },
    {
        id: 5,
        type: 'lost',
        title: 'Brown Leather Bag',
        location: 'New Delhi Railway Station',
        date: '3 days ago',
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1643168661851-199cf2bba5c0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0'
    }
];

// Item render function
function renderItems(filter = 'all') {
    const grid = document.getElementById('items-grid');
    grid.innerHTML = '';

    const filteredItems = filter === 'all' 
        ? items 
        : items.filter(item => item.type === filter);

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

// Filter function
function filterItems(type) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderItems(type);
}

// Modal logic
const modal = document.getElementById('postModal');

function openModal(type) {
    modal.style.display = 'flex';
    const title = document.getElementById('modal-title');
    title.innerText = type === 'lost' ? 'Report Lost Item' : 'Report Found Item';
    title.style.color = type === 'lost' ? '#f42a41' : '#009e60';
}

function closeModal() {
    modal.style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == modal) closeModal();
}

// When page loads
document.addEventListener('DOMContentLoaded', () => {
    renderItems('all');
});

// Form submit (demo)
document.getElementById('postForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your post has been submitted for review.');
    closeModal();
});