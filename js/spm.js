// SPM Results Management
let subjects = [];

// Grade to points mapping for calculation
const gradeScale = {
    'A+': 1,
    'A': 1.2,
    'A-': 1.5,
    'B+': 2,
    'B': 2.3,
    'C+': 3,
    'C': 3.3,
    'D': 4,
    'E': 5,
    'G': 6
};

// Add subject function
function addSubject() {
    const subjectSelect = document.getElementById('subjectSelect');
    const gradeSelect = document.getElementById('gradeSelect');
    
    const subject = subjectSelect.value;
    const grade = gradeSelect.value;
    
    // Check if subject already added
    if (subjects.some(s => s.subject === subject)) {
        showError('This subject has already been added');
        return;
    }
    
    subjects.push({ subject, grade, gradeValue: gradeScale[grade] });
    displaySubjects();
    
    // Clear selection - keep default selections
    subjectSelect.selectedIndex = 0;
    gradeSelect.selectedIndex = 0;
}

// Delete subject function
function deleteSubject(index) {
    subjects.splice(index, 1);
    displaySubjects();
}

// Display subjects in table
function displaySubjects() {
    const tbody = document.getElementById('subjectsBody');
    
    if (subjects.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="empty-row">No subjects added yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = subjects.map((subject, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${subject.subject}</td>
            <td>${subject.grade}</td>
            <td><button class="delete-btn" onclick="deleteSubject(${index})">Delete</button></td>
        </tr>
    `).join('');
}

// Check if required subjects are present
function hasRequiredSubjects() {
    const subjectNames = subjects.map(s => s.subject);
    const hasMath = subjectNames.includes('Mathematics');
    const hasEnglish = subjectNames.includes('English');
    
    if (!hasMath || !hasEnglish) {
        return { valid: false, missing: [] };
    }
    
    return { valid: true, missing: [] };
}

// Save SPM results
function saveSPMResults() {
    if (subjects.length === 0) {
        showError('Please add at least one subject');
        return;
    }
    
    // Check for minimum required subjects
    const { valid, missing } = hasRequiredSubjects();
    if (!valid) {
        showError('Please add at least Mathematics and English subjects');
        return;
    }
    
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // Save using database method
    DB.saveSPMResults(currentUser.userId, subjects);
    
    // Also store in localStorage for immediate access
    localStorage.setItem('spmResult', JSON.stringify(subjects));
    
    showSuccess('SPM Results saved successfully!');
    
    setTimeout(() => {
        window.location.href = 'personality_test.html';
    }, 1500);
}

// Load saved SPM results
function loadSPMResults() {
    const currentUser = getCurrentUser();
    if (currentUser) {
        const savedSubjects = DB.getSPMResults(currentUser.userId);
        if (savedSubjects && savedSubjects.length > 0) {
            subjects = savedSubjects;
            displaySubjects();
        }
    }
}

// Get subject grade value
function getGradeValue(grade) {
    return gradeScale[grade] || 6;
}

// Calculate academic score for a specific requirement set
function calculateAcademicScoreForRequirements(requirements) {
    let totalScore = 0;
    let totalWeight = 0;
    
    requirements.forEach(req => {
        const subjectData = subjects.find(s => s.subject === req.subject);
        if (subjectData) {
            const gradeValue = gradeScale[subjectData.grade];
            const requiredValue = gradeScale[req.minGrade];
            const weight = req.optional ? 0.5 : 1;
            
            if (gradeValue <= requiredValue) {
                totalScore += 100 * weight;
            } else {
                const percentage = Math.max(0, 100 - ((gradeValue - requiredValue) / 4) * 100);
                totalScore += percentage * weight;
            }
            totalWeight += weight;
        } else if (!req.optional) {
            totalScore += 0;
            totalWeight += weight;
        }
    });
    
    return totalWeight > 0 ? (totalScore / totalWeight) : 0;
}

// Load results on page load
document.addEventListener('DOMContentLoaded', function() {
    if (typeof protectPage === 'function') protectPage();
    loadSPMResults();
});

// Export for use
window.getGradeValue = getGradeValue;
window.calculateAcademicScoreForRequirements = calculateAcademicScoreForRequirements;
window.hasRequiredSubjects = hasRequiredSubjects;