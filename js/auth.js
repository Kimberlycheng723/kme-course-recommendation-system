// Authentication functions

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

// Get current user
function getCurrentUser() {
    const userData = localStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
}

// Login function
function login(email, password) {
    const user = DB.getUserByEmail(email);
    
    if (!user) {
        showError('Email not found. Please sign up first.');
        return false;
    }
    
    if (user.password !== password) {
        showError('Incorrect password. Please try again.');
        return false;
    }
    
    // Store current user
    localStorage.setItem('currentUser', JSON.stringify({
        userId: user.userId,
        name: user.fullname,
        email: user.email
    }));
    
    return true;
}

// Signup function
function signup(fullname, email, password, confirmPassword) {
    // Validation
    if (!fullname || !email || !password || !confirmPassword) {
        showError('All fields are required');
        return false;
    }
    
    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return false;
    }
    
    if (password.length < 6) {
        showError('Password must be at least 6 characters');
        return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('Please enter a valid email address');
        return false;
    }
    
    const existingUser = DB.getUserByEmail(email);
    if (existingUser) {
        showError('Email already registered. Please login.');
        return false;
    }
    
    // Create new user
    const newUser = {
        fullname: fullname,
        email: email,
        password: password
    };
    
    DB.saveUser(newUser);
    showSuccess('Account created successfully! Please login.');
    return true;
}

// Reset Password function
function resetPassword(email, newPassword, confirmPassword) {
    // Validation
    if (!email) {
        showError('Email is required');
        return false;
    }
    
    if (!newPassword || !confirmPassword) {
        showError('Please enter and confirm your new password');
        return false;
    }
    
    if (newPassword !== confirmPassword) {
        showError('Passwords do not match');
        return false;
    }
    
    if (newPassword.length < 6) {
        showError('Password must be at least 6 characters');
        return false;
    }
    
    // Find user by email
    const user = DB.getUserByEmail(email);
    
    if (!user) {
        showError('Email not found. Please check your email or sign up.');
        return false;
    }
    
    // Update password
    const updated = DB.updateUser(user.userId, { password: newPassword });
    
    if (updated) {
        showSuccess('Password reset successfully! Please login with your new password.');
        return true;
    } else {
        showError('Failed to reset password. Please try again.');
        return false;
    }
}

// Forgot password function (alias)
function forgotPassword(email, newPassword, confirmPassword) {
    return resetPassword(email, newPassword, confirmPassword);
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 3000);
    } else {
        alert(message);
    }
}

// Show success message
function showSuccess(message) {
    const successDiv = document.getElementById('successMessage');
    if (successDiv) {
        successDiv.textContent = message;
        successDiv.style.display = 'block';
        setTimeout(() => {
            successDiv.style.display = 'none';
        }, 3000);
    } else {
        alert(message);
    }
}

// Protect pages - redirect to login if not authenticated
function protectPage() {
    const publicPages = ['index.html', 'signup.html', 'forgot_password.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (!isLoggedIn() && !publicPages.includes(currentPage)) {
        window.location.href = 'index.html';
    }
}

// Event listeners for forms
document.addEventListener('DOMContentLoaded', function() {
    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (login(email, password)) {
                window.location.href = 'dashboard.html';
            }
        });
    }
    
    // Signup form handler
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (signup(fullname, email, password, confirmPassword)) {
                signupForm.reset();
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            }
        });
    }
    
    // Forgot password form handler
    const forgotForm = document.getElementById('forgotPasswordForm');
    if (forgotForm) {
        forgotForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (resetPassword(email, newPassword, confirmPassword)) {
                forgotForm.reset();
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            }
        });
    }
});