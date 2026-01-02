// Dashboard Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Load user data first
    loadUserData();
    
    // Update last login time
    updateLastLogin();
    
    // Add click handlers to dashboard cards
    setupCardClickHandlers();
    
    // Add smooth animations
    animateCards();
});

function loadUserData() {
    // Fetch real user data from the server
    fetch('/api/user')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch user data');
            }
            return response.json();
        })
        .then(userData => {
            console.log('Dashboard user data loaded:', userData);
            
            // Update any user-specific elements in dashboard
            updateLastLoginFromUser(userData);
            
            // Show welcome message with real user name
            showWelcomeMessage(userData.name);
        })
        .catch(error => {
            console.error('Error loading user data for dashboard:', error);
        });
}

function updateLastLoginFromUser(userData) {
    const lastLoginElement = document.getElementById('lastLogin');
    if (lastLoginElement && userData.lastLogin) {
        const lastLogin = new Date(userData.lastLogin);
        const timeString = lastLogin.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        lastLoginElement.textContent = timeString;
    }
}

function updateLastLogin() {
    const lastLoginElement = document.getElementById('lastLogin');
    if (lastLoginElement) {
        const now = new Date();
        const timeString = now.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        lastLoginElement.textContent = timeString;
    }
}

function setupCardClickHandlers() {
    const cards = document.querySelectorAll('.dashboard-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on a link
            if (e.target.tagName === 'A') return;
            
            const link = this.querySelector('.card-link');
            if (link) {
                // Add click animation
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                    window.location.href = link.href;
                }, 150);
            }
        });
    });
}

function animateCards() {
    const cards = document.querySelectorAll('.dashboard-card');
    
    // Animate cards on load
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Add some interactive features
function showWelcomeMessage(userName) {
    const welcomeMessage = `Welcome back, ${userName}!`;
    
    // You could show this in a toast notification
    console.log(welcomeMessage);
}

// Quick stats update
function updateQuickStats() {
    // This would typically fetch real data from the server
    const stats = {
        totalLogins: Math.floor(Math.random() * 100) + 1,
        accountAge: '30 days',
        lastActivity: 'Today'
    };
    
    // Update any stats displays if they exist
    console.log('User stats:', stats);
}
