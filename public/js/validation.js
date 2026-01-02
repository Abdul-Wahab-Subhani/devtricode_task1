// Form Validation Functions

function validateLoginForm() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Reset any previous error styles
  clearErrors();

  let isValid = true;

  // Email validation
  if (!email) {
    showError("email", "Email is required");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError("email", "Please enter a valid email address");
    isValid = false;
  }

  // Password validation
  if (!password) {
    showError("password", "Password is required");
    isValid = false;
  } else if (password.length < 6) {
    showError("password", "Password must be at least 6 characters long");
    isValid = false;
  }

  return isValid;
}

function validateRegisterForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Reset any previous error styles
  clearErrors();

  let isValid = true;

  // Name validation
  if (!name) {
    showError("name", "Full name is required");
    isValid = false;
  } else if (name.length < 2) {
    showError("name", "Name must be at least 2 characters long");
    isValid = false;
  }

  // Email validation
  if (!email) {
    showError("email", "Email is required");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError("email", "Please enter a valid email address");
    isValid = false;
  }

  // Password validation
  if (!password) {
    showError("password", "Password is required");
    isValid = false;
  } else if (password.length < 6) {
    showError("password", "Password must be at least 6 characters long");
    isValid = false;
  } else if (!isStrongPassword(password)) {
    showError("password", "Password must contain at least one uppercase letter, one lowercase letter, and one number");
    isValid = false;
  }

  // Confirm password validation
  if (!confirmPassword) {
    showError("confirmPassword", "Please confirm your password");
    isValid = false;
  } else if (password !== confirmPassword) {
    showError("confirmPassword", "Passwords do not match");
    isValid = false;
  }

  return isValid;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isStrongPassword(password) {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;
  return passwordRegex.test(password);
}

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const inputGroup = field.closest('.input-group');
  
  // Add error class to input
  field.classList.add('error');
  
  // Remove existing error message
  const existingError = inputGroup.querySelector('.error-message');
  if (existingError) {
    existingError.remove();
  }
  
  // Add new error message
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  inputGroup.appendChild(errorDiv);
}

function clearErrors() {
  // Remove error classes and messages
  document.querySelectorAll('.error').forEach(field => {
    field.classList.remove('error');
  });
  
  document.querySelectorAll('.error-message').forEach(error => {
    error.remove();
  });
}

// Real-time validation
document.addEventListener('DOMContentLoaded', function() {
  // Add real-time validation to form fields
  const inputs = document.querySelectorAll('input');
  
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });
    
    input.addEventListener('input', function() {
      // Clear error when user starts typing
      if (this.classList.contains('error')) {
        clearFieldError(this);
      }
    });
  });
});

function validateField(field) {
  const fieldId = field.id;
  const value = field.value.trim();
  
  switch(fieldId) {
    case 'email':
      if (value && !isValidEmail(value)) {
        showError(fieldId, "Please enter a valid email address");
      }
      break;
    case 'password':
      if (value && value.length < 6) {
        showError(fieldId, "Password must be at least 6 characters long");
      }
      break;
    case 'confirmPassword':
      const password = document.getElementById('password').value;
      if (value && value !== password) {
        showError(fieldId, "Passwords do not match");
      }
      break;
  }
}

function clearFieldError(field) {
  field.classList.remove('error');
  const inputGroup = field.closest('.input-group');
  const errorMessage = inputGroup.querySelector('.error-message');
  if (errorMessage) {
    errorMessage.remove();
  }
}

// Add CSS for error states
const style = document.createElement('style');
style.textContent = `
  .input-group input.error {
    border-color: #dc3545 !important;
    box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1) !important;
  }
  
  .error-message {
    color: #dc3545;
    font-size: 0.875rem;
    margin-top: 5px;
    display: block;
  }
`;
document.head.appendChild(style);
