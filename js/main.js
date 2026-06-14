// Main JavaScript file for common functions

// Toggle profile dropdown
document.addEventListener('DOMContentLoaded', function() {
    // Profile dropdown toggle
    const profileBtn = document.getElementById('profileBtn');
    const profileDropdown = document.getElementById('profileDropdown');
    
    if (profileBtn && profileDropdown) {
        profileBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            profileDropdown.classList.toggle('show');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove('show');
            }
        });
    }
    
    // Load user data on dashboard
    const currentUser = getCurrentUser();
    
    if (currentUser) {
        // Update welcome message on dashboard
        const userNameSpan = document.getElementById('userName');
        if (userNameSpan) {
            userNameSpan.textContent = currentUser.name;
        }
        
        // Update profile page
        const profileName = document.getElementById('profileName');
        const profileEmail = document.getElementById('profileEmail');
        
        if (profileName && profileEmail) {
            profileName.textContent = currentUser.name;
            profileEmail.textContent = currentUser.email;
        }
        
        // Update status on dashboard
        updateDashboardStatus(currentUser.userId);
    }
    
    // Protect pages
    protectPage();
});

// Update dashboard status
function updateDashboardStatus(userId) {
    const spmResults = DB.getSPMResults(userId);
    const personalityTest = DB.getPersonalityTest(userId);
    const recommendation = DB.getRecommendation(userId);
    
    const spmStatus = document.getElementById('spmStatus');
    const testStatus = document.getElementById('testStatus');
    const recStatus = document.getElementById('recStatus');
    
    if (spmStatus) {
        spmStatus.textContent = spmResults && spmResults.length > 0 ? '✓ Completed' : 'Not Completed';
        spmStatus.style.color = spmResults && spmResults.length > 0 ? '#4caf50' : '#ff5252';
    }
    
    if (testStatus) {
        testStatus.textContent = personalityTest ? '✓ Completed' : 'Not Completed';
        testStatus.style.color = personalityTest ? '#4caf50' : '#ff5252';
    }
    
    if (recStatus) {
        recStatus.textContent = recommendation ? '✓ Ready' : 'Not Ready';
        recStatus.style.color = recommendation ? '#4caf50' : '#ff5252';
    }
}

// Edit profile function
function editProfile() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    document.getElementById('editName').value = currentUser.name;
    document.getElementById('editEmail').value = currentUser.email;
    document.getElementById('editPassword').value = '';
    document.getElementById('editModal').style.display = 'flex';
}

// Save profile changes
function saveProfile() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const newName = document.getElementById('editName').value;
    const newEmail = document.getElementById('editEmail').value;
    const newPassword = document.getElementById('editPassword').value;
    
    if (!newName || !newEmail) {
        showError('Name and email are required');
        return;
    }
    
    const updateData = {
        fullname: newName,
        email: newEmail
    };
    
    if (newPassword && newPassword.length >= 6) {
        updateData.password = newPassword;
    } else if (newPassword) {
        showError('Password must be at least 6 characters');
        return;
    }
    
    const updated = DB.updateUser(currentUser.userId, updateData);
    
    if (updated) {
        // Update current user session
        localStorage.setItem('currentUser', JSON.stringify({
            userId: currentUser.userId,
            name: updated.fullname,
            email: updated.email
        }));
        
        showSuccess('Profile updated successfully');
        closeModal();
        
        // Refresh page to show updated info
        setTimeout(() => {
            window.location.reload();
        }, 1500);
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.style.display = 'none';
    }
}