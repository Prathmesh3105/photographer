// Sample Photos Data
const photos = [
    { id: 1, category: 'weddings', title: 'Beautiful Wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500' },
    { id: 2, category: 'events', title: 'Corporate Event', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=500' },
    { id: 3, category: 'nature', title: 'Mountain Landscape', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500' },
    { id: 4, category: 'portraits', title: 'Portrait Session', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500' },
    { id: 5, category: 'weddings', title: 'Ceremony Moments', image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500' },
    { id: 6, category: 'nature', title: 'Sunset Vista', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=500' },
    { id: 7, category: 'events', title: 'Birthday Celebration', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500' },
    { id: 8, category: 'portraits', title: 'Family Portrait', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500' },
    { id: 9, category: 'weddings', title: 'Reception Dance', image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=500' },
];

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Portfolio Gallery
const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxClose = document.getElementById('lightboxClose');

// Load Gallery
function loadGallery(category = 'all') {
    if (!galleryGrid) return;

    const filteredPhotos = category === 'all' 
        ? photos 
        : photos.filter(photo => photo.category === category);

    galleryGrid.innerHTML = '';

    filteredPhotos.forEach(photo => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${photo.image}" alt="${photo.title}">
            <div class="gallery-overlay">
                <h3>${photo.title}</h3>
                <p>${photo.category.charAt(0).toUpperCase() + photo.category.slice(1)}</p>
            </div>
        `;
        
        item.addEventListener('click', () => openLightbox(photo));
        galleryGrid.appendChild(item);
    });
}

// Filter Buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-category');
        loadGallery(category);
    });
});

// Lightbox Functions
function openLightbox(photo) {
    if (!lightbox) return;
    
    lightboxImage.src = photo.image;
    lightboxTitle.textContent = photo.title;
    lightboxCategory.textContent = photo.category.charAt(0).toUpperCase() + photo.category.slice(1);
    lightbox.classList.add('active');
}

function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove('active');
    }
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Contact Form
const contactSubmit = document.getElementById('contactSubmit');
if (contactSubmit) {
    contactSubmit.addEventListener('click', () => {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (!name || !email || !message) {
            alert('Please fill all fields!');
            return;
        }

        alert('Thank you for your message! I will get back to you soon.');
        
        // Clear form
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
    });
}

// Initialize Gallery on Portfolio