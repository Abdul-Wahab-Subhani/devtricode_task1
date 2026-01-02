// Settings Page Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    setupPasswordForm();
    setupNotificationForm();
    loadUserPreferences();
});

function setupPasswordForm() {
    const passwordForm = document.getElementById('passwordForm');
    
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validatePasswordForm()) {
                updatePassword();
            }
        });
        
        // Add real-time password strength indicator
        const newPasswordField = document.getElementById('newPassword');
        if (newPasswordField) {
            const strengthMeter = createPasswordStrengthMeter();
            newPasswordField.parentNode.appendChild(strengthMeter);
            
            newPasswordField.addEventListener('input', function() {
                updatePasswordStrength(this.value, strengthMeter);
            });
        }
    }
}

function setupNotificationForm() {
    const notificationForm = document.getElementById('notificationForm');
    
    if (notificationForm) {
        notificationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveNotificationPreferences();
        });
    }
}

function validatePasswordForm() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;
    
    let isValid = true;
    
    // Clear previous errors
    clearSettingsErrors();
    
    // Validate current password
    if (!currentPassword) {
        showSettingsError('currentPassword', 'Current password is required');
        isValid = false;
    }
    
    // Validate new password
    if (!newPassword) {
        showSettingsError('newPassword', 'New password is required');
        isValid = false;
    } else if (newPassword.length < 6) {
        showSettingsError('newPassword', 'New password must be at least 6 characters long');
        isValid = false;
    } else if (!isStrongPassword(newPassword)) {
        showSettingsError('newPassword', 'Password must contain uppercase, lowercase, and numbers');
        isValid = false;
    }
    
    // Validate password confirmation
    if (!confirmNewPassword) {
        showSettingsError('confirmNewPassword', 'Please confirm your new password');
        isValid = false;
    } else if (newPassword !== confirmNewPassword) {
        showSettingsError('confirmNewPassword', 'New passwords do not match');
        isValid = false;
    }
    
    // Check if new password is different from current
    if (currentPassword === newPassword) {
        showSettingsError('newPassword', 'New password must be different from current password');
        isValid = false;
    }
    
    return isValid;
}

function isStrongPassword(password) {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;
    return passwordRegex.test(password);
}

function createPasswordStrengthMeter() {
    const container = document.createElement('div');
    container.className = 'password-strength';
    container.innerHTML = `
        <div class="strength-meter">
            <div class="strength-bar" id="strengthBar"></div>
        </div>
        <div class="strength-text" id="strengthText">Password strength</div>
    `;
    
    container.style.cssText = `
        margin-top: 8px;
    `;
    
    // Add CSS for strength meter
    const style = document.createElement('style');
    style.textContent = `
        .strength-meter {
            width: 100%;
            height: 6px;
            background: #e1e5e9;
            border-radius: 3px;
            overflow: hidden;
            margin-bottom: 5px;
        }
        
        .strength-bar {
            height: 100%;
            width: 0%;
            transition: width 0.3s ease, background 0.3s ease;
            border-radius: 3px;
        }
        
        .strength-text {
            font-size: 0.8rem;
            color: #666;
        }
        
        .strength-weak { background: #dc3545; }
        .strength-fair { background: #ffc107; }
        .strength-good { background: #17a2b8; }
        .strength-strong { background: #28a745; }
    `;
    document.head.appendChild(style);
    
    return container;
}

function updatePasswordStrength(password, strengthMeter) {
    const strengthBar = strengthMeter.querySelector('#strengthBar');
    const strengthText = strengthMeter.querySelector('#strengthText');
    
    const strength = calculatePasswordStrength(password);
    
    // Update bar width and color
    strengthBar.style.width = strength.percentage + '%';
    strengthBar.className = `strength-bar strength-${strength.level}`;
    
    // Update text
    strengthText.textContent = strength.text;
    strengthText.style.color = getStrengthColor(strength.level);
}

function calculatePasswordStrength(password) {
    if (!password) {
        return { percentage: 0, level: 'weak', text: 'Enter a password' };
    }
    
    let score = 0;
    let feedback = [];
    
    // Length check
    if (password.length >= 8) score += 25;
    else feedback.push('at least 8 characters');
    
    // Uppercase check
    if (/[A-Z]/.test(password)) score += 25;
    else feedback.push('uppercase letter');
    
    // Lowercase check
    if (/[a-z]/.test(password)) score += 25;
    else feedback.push('lowercase letter');
    
    // Number check
    if (/[0-9]/.test(password)) score += 25;
    else feedback.push('number');
    
    // Special character bonus
    if (/[^A-Za-z0-9]/.test(password)) score += 10;
    
    let level, text;
    if (score < 30) {
        level = 'weak';
        text = 'Weak - Add ' + feedback.slice(0, 2).join(', ');
    } else if (score < 60) {
        level = 'fair';
        text = 'Fair - Add ' + feedback.slice(0, 1).join(', ');
    } else if (score < 90) {
        level = 'good';
        text = 'Good password';
    } else {
        level = 'strong';
        text = 'Strong password';
    }
    
    return { percentage: Math.min(score, 100), level, text };
}

function getStrengthColor(level) {
    switch (level) {
        case 'weak': return '#dc3545';
        case 'fair': return '#ffc107';
        case 'good': return '#17a2b8';
        case 'strong': return '#28a745';
        default: return '#666';
    }
}

function updatePassword() {
    const passwordData = {
        currentPassword: document.getElementById('currentPassword').value,
        newPassword: document.getElementById('newPassword').value
    };
    
    const submitBtn = document.querySelector('#passwordForm .btn-primary');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
    submitBtn.disabled = true;
    
    // Make API call to update password
    fetch('/api/user/password', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(passwordData)
    })
    .then(response => {
        if (!response.ok) {
            return response.json().then(err => {
                throw new Error(err.error || 'Failed to update password');
            });
        }
        return response.json();
    })
    .then(data => {
        console.log('Password updated successfully:', data);
        
        // Reset form
        document.getElementById('passwordForm').reset();
        
        // Clear password strength meter
        const strengthMeter = document.querySelector('.password-strength');
        if (strengthMeter) {
            const strengthBar = strengthMeter.querySelector('#strengthBar');
            const strengthText = strengthMeter.querySelector('#strengthText');
            strengthBar.style.width = '0%';
            strengthBar.className = 'strength-bar';
            strengthText.textContent = 'Password strength';
            strengthText.style.color = '#666';
        }
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showSuccessMessage('Password updated successfully!');
    })
    .catch(error => {
        console.error('Error updating password:', error);
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show error message with specific error from server
        showErrorMessage(error.message);
    });
}

function saveNotificationPreferences() {
    const preferences = {
        emailNotifications: document.getElementById('emailNotifications').checked,
        securityAlerts: document.getElementById('securityAlerts').checked,
        profileUpdates: document.getElementById('profileUpdates').checked
    };
    
    const submitBtn = document.querySelector('#notificationForm .btn-primary');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    submitBtn.disabled = true;
    
    // Make API call to update preferences
    fetch('/api/user/preferences', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to save preferences');
        }
        return response.json();
    })
    .then(data => {
        console.log('Notification preferences saved:', data);
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showSuccessMessage('Preferences saved successfully!');
    })
    .catch(error => {
        console.error('Error saving preferences:', error);
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Save to localStorage as fallback
        localStorage.setItem('notificationPreferences', JSON.stringify(preferences));
        
        // Show error message
        showErrorMessage('Failed to save preferences to server. Saved locally for now.');
    });
}

function loadUserPreferences() {
    // Load user preferences from server
    fetch('/api/user')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch user preferences');
            }
            return response.json();
        })
        .then(userData => {
            console.log('User preferences loaded:', userData.preferences);
            
            // Load preferences from user data
            if (userData.preferences) {
                if (document.getElementById('emailNotifications')) {
                    document.getElementById('emailNotifications').checked = userData.preferences.emailNotifications;
                }
                if (document.getElementById('securityAlerts')) {
                    document.getElementById('securityAlerts').checked = userData.preferences.securityAlerts;
                }
                if (document.getElementById('profileUpdates')) {
                    document.getElementById('profileUpdates').checked = userData.preferences.profileUpdates;
                }
            }
        })
        .catch(error => {
            console.error('Error loading user preferences:', error);
            
            // Fallback to localStorage if API fails
            const saved = localStorage.getItem('notificationPreferences');
            if (saved) {
                const preferences = JSON.parse(saved);
                
                if (document.getElementById('emailNotifications')) {
                    document.getElementById('emailNotifications').checked = preferences.emailNotifications;
                }
                if (document.getElementById('securityAlerts')) {
                    document.getElementById('securityAlerts').checked = preferences.securityAlerts;
                }
                if (document.getElementById('profileUpdates')) {
                    document.getElementById('profileUpdates').checked = preferences.profileUpdates;
                }
            }
        });
}

function confirmAction(action) {
    const messages = {
        deactivate: 'Are you sure you want to deactivate your account? You can reactivate it anytime by logging in.',
        delete: 'Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently lost.'
    };
    
    if (confirm(messages[action])) {
        if (action === 'delete') {
            // Additional confirmation for delete
            const confirmText = prompt('Type "DELETE" to confirm account deletion:');
            if (confirmText === 'DELETE') {
                performAccountAction(action);
            } else {
                alert('Account deletion cancelled.');
            }
        } else {
            performAccountAction(action);
        }
    }
}

function performAccountAction(action) {
    console.log(`Performing account action: ${action}`);
    
    // In a real app, this would make an API call
    setTimeout(() => {
        if (action === 'delete') {
            alert('Account deletion would be processed. Redirecting to homepage...');
            window.location.href = '/';
        } else {
            alert('Account deactivation would be processed. Logging out...');
            window.location.href = '/logout';
        }
    }, 1000);
}

function showSettingsError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const inputGroup = field.closest('.input-group');
    
    field.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    inputGroup.appendChild(errorDiv);
}

function clearSettingsErrors() {
    document.querySelectorAll('.error').forEach(field => {
        field.classList.remove('error');
    });
    
    document.querySelectorAll('.error-message').forEach(error => {
        error.remove();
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
