/* Airplane Website JS - DEPRECATED - Use script-clean.js instead (no VSCode errors) */
// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Modal controls
const loginModal = document.getElementById('loginModal');
const profileBtn = document.getElementById('profileBtn');
const dashboard = document.getElementById('dashboard');

// Flights data for dashboard
const flights = [
    {
        id: 1,
        name: 'Boeing 787 Dreamliner',
        from: 'New York (JFK)',
        to: 'London (LHR)',
        price: '$450',
        img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=200&fit=crop'
    },
    {
        id: 2,
        name: 'Airbus A350',
        from: 'Los Angeles (LAX)',
        to: 'Tokyo (NRT)',
        price: '$780',
        img: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f3d8?w=400&h=200&fit=crop'
    },
    {
        id: 3,
        name: 'Boeing 777',
        from: 'Paris (CDG)',
        to: 'Dubai (DXB)',
        price: '$620',
        img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop'
    },
    {
        id: 4,
        name: 'Airbus A320',
        from: 'Miami (MIA)',
        to: 'Cancun (CUN)',
        price: '$320',
        img: 'https://images.unsplash.com/photo-1588880331171-e1a7f2e1d4ca?w=400&h=200&fit=crop'
    }
];

// Check login status
let isLoggedIn = localStorage.getItem('airplaneLoggedIn') === 'true';
if (isLoggedIn) {
    updateProfile('Demo User');
    showDashboard();
}

// Event listeners
profileBtn.addEventListener('click', () => {
    if (!isLoggedIn) {
        loginModal.classList.remove('hidden');
    } else {
        showDashboard();
    }
});

// Login function
function login() {
    isLoggedIn = true;
    localStorage.setItem('airplaneLoggedIn', 'true');
    updateProfile('Demo User');
    closeModal();
    showDashboard();
}

// Logout
function logout() {
    isLoggedIn = false;
    localStorage.removeItem('airplaneLoggedIn');
    updateProfile('Guest');
    dashboard.classList.add('hidden');
}

// Update profile UI
function updateProfile(name) {
    profileBtn.innerHTML = `
        <img class="profile-pic" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&amp;h=150&amp;fit=crop&amp;crop=face" alt="Profile">
        ${name}
    `;
}

// Show/Hide dashboard
function showDashboard() {
    dashboard.classList.remove('hidden');
    loadFlights();
    document.body.style.overflow = 'hidden';
}

function hideDashboard() {
    dashboard.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Close modal
function closeModal() {
    loginModal.classList.add('hidden');
}

// Booking form
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    
    if (from &amp;&amp; to) {
        const message = document.getElementById('formMessage');
        message.textContent = `Searching flights from ${from} to ${to}...`;
        message.style.background = '#4CAF50';
        message.style.color = 'white';
        
        setTimeout(() => {
            if (isLoggedIn) {
                showDashboard();
            } else {
                loginModal.classList.remove('hidden');
            }
        }, 1500);
    } else {
        document.getElementById('formMessage').textContent = 'Please fill all fields.';
        document.getElementById('formMessage').style.background = '#f44336';
        document.getElementById('formMessage').style.color = 'white';
    }
;

// Load flights to dashboard
function loadFlights() {
    const resultsList = document.getElementById('resultsList');
    resultsList.innerHTML = flights.map(function(flight) {
        return `
            <div class="plane-card">
                <img src="${flight.img}" alt="${flight.name}">
                <h4><i class="fas fa-plane"></i> ${flight.name}</h4>
                <p>${flight.from} → ${flight.to}</p>
                <p style="font-size:1.2rem; font-weight:bold; color:#ff6b35;">${flight.price}</p>
            </div>
        `;
    }).join('');
}

// Filter flights
function filterFlights() {
    const query = document.getElementById('dashboardSearch').value.toLowerCase();
    const filtered = flights.filter(function(f) {
        return f.name.toLowerCase().includes(query) ||
               f.from.toLowerCase().includes(query) ||
               f.to.toLowerCase().includes(query);
    });
    const resultsList = document.getElementById('resultsList');
    resultsList.innerHTML = filtered.map(function(flight) {
        return `
            <div class="plane-card">
                <img src="${flight.img}" alt="${flight.name}">
                <h4><i class="fas fa-plane"></i> ${flight.name}</h4>
                <p>${flight.from} → ${flight.to}</p>
                <p style="font-size:1.2rem; font-weight:bold; color:#ff6b35;">${flight.price}</p>
            </div>
        `;
    }).join('');
}


// Close modals on outside click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        closeModal();
    }
});

// Prevent body scroll when dashboard open
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        hideDashboard();
    }
});

// Animate elements on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

document.querySelectorAll('.feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

