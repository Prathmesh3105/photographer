// Admin Photos Data (stored in memory)
let adminPhotos = [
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

// Check Authentication
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    const currentPage = window.location.pathname;
    
    if (!isLoggedIn && !currentPage.includes('login.html')) {
        window.location.href = 'login.html';
    }
}

// Login Handler
const loginBtn = document.getElementById('loginBtn');
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        const email = document.getElementById('adminEmail').value;
        const password = document.getElementById('adminPassword').value;

        if (email === 'prathmesh@gmail.com' && password === 'prath@3105') {
            sessionStorage.setItem('adminLoggedIn', 'true');
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid credentials! Use: prathmesh@gmail.com / prath@3105');
        }
    });

    // Allow Enter key to submit
    document.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            loginBtn.click();
        }
    });
}

// Logout Handler
const logoutBtns = document.querySelectorAll('#logoutBtn');
logoutBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        sessionStorage.removeItem('adminLoggedIn');
        window.location.href = 'login.html';
    });
});

// Dashboard Stats
function updateDashboardStats() {
    const totalPhotos = document.getElementById('totalPhotos');
    const weddingsCount = document.getElementById('weddingsCount');
    const eventsCount = document.getElementById('eventsCount');
    const natureCount = document.getElementById('natureCount');

    if (totalPhotos) {
        totalPhotos.textContent = adminPhotos.length;
        weddingsCount.textContent = adminPhotos.filter(p => p.category === 'weddings').length;
        eventsCount.textContent = adminPhotos.filter(p => p.category === 'events').length;
        natureCount.textContent = adminPhotos.filter(p => p.category === 'nature').length;
    }
}

// Load Recent Photos
function loadRecentPhotos() {
    const recentGrid = document.getElementById('recentGrid');
    if (!recentGrid) return;

    const recentPhotos = adminPhotos.slice(-4).reverse();
    
    recentGrid.innerHTML = '';
    recentPhotos.forEach(photo => {
        const item = document.createElement('div');
        item.className = 'recent-item';
        item.innerHTML = `
            <img src="${photo.image}" alt="${photo.title}">
            <div class="recent-item-info">
                <h4>${photo.title}</h4>
                <p>${photo.category.charAt(0).toUpperCase() + photo.category.slice(1)}</p>
            </div>
        `;
        recentGrid.appendChild(item);
    });
}

// Upload Photo
const uploadBtn = document.getElementById('uploadBtn');
const photoUrl = document.getElementById('photoUrl');
const previewSection = document.getElementById('previewSection');
const previewImage = document.getElementById('previewImage');

if (photoUrl) {
    photoUrl.addEventListener('input', () => {
        const url = photoUrl.value;
        if (url) {
            previewSection.style.display = 'block';
            previewImage.src = url;
            previewImage.onerror = () => {
                previewImage.src = 'https://via.placeholder.com/400x300?text=Invalid+URL';
            };
        } else {
            previewSection.style.display = 'none';
        }
    });
}

if (uploadBtn) {
    uploadBtn.addEventListener('click', () => {
        const title = document.getElementById('photoTitle').value;
        const category = document.getElementById('photoCategory').value;
        const url = document.getElementById('photoUrl').value;

        if (!title || !url) {
            alert('Please fill all fields!');
            return;
        }

        const newPhoto = {
            id: adminPhotos.length + 1,
            title,
            category,
            image: url
        };

        adminPhotos.push(newPhoto);
        
        alert('Photo uploaded successfully!');
        
        // Clear form
        document.getElementById('photoTitle').value = '';
        document.getElementById('photoUrl').value = '';
        previewSection.style.display = 'none';
    });
}

// Load Photos Table
function loadPhotosTable() {
    const tbody = document.getElementById('photosTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    adminPhotos.forEach((photo, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${photo.image}" alt="${photo.title}" class="table-image"></td>
            <td><strong>${photo.title}</strong></td>
            <td><span class="category-badge">${photo.category.charAt(0).toUpperCase() + photo.category.slice(1)}</span></td>
            <td><button class="delete-btn" data-id="${photo.id}">Delete</button></td>
        `;
        tbody.appendChild(row);
    });

    // Delete handlers
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            if (confirm('Are you sure you want to delete this photo?')) {
                adminPhotos = adminPhotos.filter(p => p.id !== id);
                loadPhotosTable();
                alert('Photo deleted successfully!');
            }
        });
    });
}

// Settings Handlers
const saveProfileBtn = document.getElementById('saveProfileBtn');
if (saveProfileBtn) {
    saveProfileBtn.addEventListener('click', () => {
        alert('Profile settings saved successfully!');
    });
}

const changePasswordBtn = document.getElementById('changePasswordBtn');
if (changePasswordBtn) {
    changePasswordBtn.addEventListener('click', () => {
        const current = document.getElementById('currentPassword').value;
        const newPass = document.getElementById('newPassword').value;
        const confirm = document.getElementById('confirmPassword').value;

        if (!current || !newPass || !confirm) {
            alert('Please fill all password fields!');
            return;
        }

        if (newPass !== confirm) {
            alert('New passwords do not match!');
            return;
        }

        alert('Password changed successfully!');
        document.getElementById('currentPassword').value = '';
        document.getElementById('newPassword').value = '';
        document.getElementById('confirmPassword').value = '';
    });
}

const saveSiteBtn = document.getElementById('saveSiteBtn');
if (saveSiteBtn) {
    saveSiteBtn.addEventListener('click', () => {
        alert('Website settings saved successfully!');
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    updateDashboardStats();
    loadRecentPhotos();
    loadPhotosTable();
});