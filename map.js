// map.js - Map Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Create modal HTML for map and add it to body
    const mapModalHTML = `
        <div id="map-modal">
            <div class="map-content">
                <span class="close-map" onclick="closeMap()">&times;</span>
                <div id="leaflet-map"></div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', mapModalHTML);

    // 2. Coordinate mapping for previous data (items from script.js)
    // Since your data doesn't contain GPS points, we place markers using location names
    const coordinates = {
        'Rohini, Delhi': [28.7041, 77.1025],
        'Connaught Place, Delhi': [28.6315, 77.2167],
        'Dwarka Sector 21': [28.5511, 77.0646],
        'Delhi University North Campus': [28.6863, 77.2120],
        'New Delhi Railway Station': [28.6437, 77.2195]
    };

    // 3. Map variable
    let map = null;

    // 4. When "View Map" button is clicked, open the map
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if(link.innerText.includes('View Map')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                openMap();
            });
        }
    });

    // 5. Function to open the map
    window.openMap = function() {
        document.getElementById('map-modal').style.display = 'flex';
        
        // If map has not been loaded before, load it
        if (!map) {
            // Set map center to Delhi coordinates
            map = L.map('leaflet-map').setView([28.7041, 77.1025], 12);

            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(map);

            // Place markers for items
            items.forEach(item => {
                const coords = coordinates[item.location];
                if (coords) {
                    // Pin color based on lost or found
                    const color = item.type === 'lost' ? 'red' : 'green';
                    
                    // Create custom pin
                    const customIcon = L.divIcon({
                        className: 'custom-div-icon',
                        html: `<div style="background-color:${color}; width:15px; height:15px; border-radius:50%; border:2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
                        iconSize: [20, 20],
                        iconAnchor: [10, 10]
                    });

                    // Add marker and popup
                    L.marker(coords, {icon: customIcon})
                     .addTo(map)
                     .bindPopup(`
                        <div style="text-align:center;">
                            <img src="${item.image}" style="width:100px; height:60px; object-fit:cover; border-radius:5px; margin-bottom:5px;">
                            <h4 style="margin:0; font-size:14px;">${item.title}</h4>
                            <p style="margin:0; font-size:12px; color:#666;">${item.location}</p>
                            <b style="color:${color}; font-size:10px; text-transform:uppercase;">${item.type}</b>
                        </div>
                     `);
                }
            });
        }
        
        // Fix map rendering bug
        setTimeout(() => { map.invalidateSize(); }, 100);
    }

    // 6. Function to close map
    window.closeMap = function() {
        document.getElementById('map-modal').style.display = 'none';
    }
});