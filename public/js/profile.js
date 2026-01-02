// Profile Page Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    loadUserProfile();
    setupProfileForm();
});

function loadUserProfile() {
    // Fetch real user data from the server
    fetch('/api/user')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch user data');
            }
            return response.json();
        })
        .then(userData => {
            console.log('User data loaded:', userData);
            
            // Populate header info
            if (document.getElementById('userName')) {
                document.getElementById('userName').textContent = userData.name;
            }
            if (document.getElementById('userEmail')) {
                document.getElementById('userEmail').textContent = userData.email;
            }
            
            // Populate form fields
            if (document.getElementById('fullName')) {
                document.getElementById('fullName').value = userData.name || '';
            }
            if (document.getElementById('email')) {
                document.getElementById('email').value = userData.email || '';
            }
            if (document.getElementById('phone')) {
                document.getElementById('phone').value = userData.phone || '';
            }
            if (document.getElementById('bio')) {
                document.getElementById('bio').value = userData.bio || '';
            }
            
            // Update membership info
            if (document.getElementById('memberSince')) {
                const memberSince = new Date(userData.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
                document.getElementById('memberSince').textContent = memberSince;
            }
            
            if (document.getElementById('lastLogin')) {
                const lastLogin = new Date(userData.lastLogin).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                document.getElementById('lastLogin').textContent = lastLogin;
            }
        })
        .catch(error => {
            console.error('Error loading user profile:', error);
            
            // Show error message to user
            showErrorMessage('Failed to load profile data. Please refresh the page.');
            
            // Fallback to basic info if available in session/localStorage
            if (document.getElementById('userName')) {
                document.getElementById('userName').textContent = 'User';
            }
            if (document.getElementById('userEmail')) {
                document.getElementById('userEmail').textContent = 'Loading...';
            }
        });
}

function setupProfileForm() {
    const profileForm = document.getElementById('profileForm');
    
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateProfileForm()) {
                updateProfile();
            }
        });
    }
    
    // Add real-time character count for bio
    const bioField = document.getElementById('bio');
    if (bioField) {
        const maxLength = 500;
        const counterDiv = document.createElement('div');
        counterDiv.className = 'char-counter';
        counterDiv.style.cssText = 'text-align: right; font-size: 0.8rem; color: #666; margin-top: 5px;';
        
        bioField.parentNode.appendChild(counterDiv);
        
        function updateCharCount() {
            const remaining = maxLength - bioField.value.length;
            counterDiv.textContent = `${bioField.value.length}/${maxLength} characters`;
            counterDiv.style.color = remaining < 50 ? '#dc3545' : '#666';
        }
        
        bioField.addEventListener('input', updateCharCount);
        updateCharCount();
    }
}

function validateProfileForm() {
    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    
    let isValid = true;
    
    // Clear previous errors
    clearProfileErrors();
    
    // Validate name
    if (!name || name.length < 2) {
        showProfileError('fullName', 'Name must be at least 2 characters long');
        isValid = false;
    }
    
    // Validate phone (optional, but if provided, should be valid)
    if (phone && !isValidPhone(phone)) {
        showProfileError('phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    return isValid;
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    return phoneRegex.test(cleanPhone);
}

function showProfileError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const inputGroup = field.closest('.input-group');
    
    field.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    inputGroup.appendChild(errorDiv);
}

function clearProfileErrors() {
    document.querySelectorAll('.error').forEach(field => {
        field.classList.remove('error');
    });
    
    document.querySelectorAll('.error-message').forEach(error => {
        error.remove();
    });
}

function updateProfile() {
    const formData = {
        name: document.getElementById('fullName').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        bio: document.getElementById('bio').value.trim()
    };
    
    // Show loading state
    const submitBtn = document.querySelector('.btn-primary');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
    submitBtn.disabled = true;
    
    // Make API call to update profile
    fetch('/api/user', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to update profile');
        }
        return response.json();
    })
    .then(data => {
        console.log('Profile updated successfully:', data);
        
        // Update the display with new data
        if (document.getElementById('userName')) {
            document.getElementById('userName').textContent = formData.name;
        }
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showSuccessMessage('Profile updated successfully!');
        
        // Reload profile data to ensure consistency
        setTimeout(() => {
            loadUserProfile();
        }, 1000);
    })
    .catch(error => {
        console.error('Error updating profile:', error);
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show error message
        showErrorMessage('Failed to update profile. Please try again.');
    });
}

function showSuccessMessage(message) {
    // Create and show success notification
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #d4edda;
        color: #155724;
        padding: 15px 20px;
        border-radius: 8px;
        border: 1px solid #c3e6cb;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function showErrorMessage(message) {
    // Create and show error notification
    const notification = document.createElement('div');
    notification.className = 'error-notification';
    notification.innerHTML = `
        <i class="fas fa-times-circle"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #f8d7da;
        color: #721c24;
        padding: 15px 20px;
        border-radius: 8px;
        border: 1px solid #f5c6cb;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds (longer for error messages)
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}
