// Personality Test JavaScript - Enhanced with RIASEC model questions

let currentQuestionIndex = 0;
let userAnswers = new Array(10).fill(null);
let questions = [];

// RIASEC-based personality questions
const personalityQuestions = [
    { id: 1, text: "I enjoy solving difficult problems and finding logical solutions.", category: "investigative" },
    { id: 2, text: "I like helping people and understanding their feelings or problems.", category: "social" },
    { id: 3, text: "I enjoy drawing, designing, or expressing ideas creatively.", category: "artistic" },
    { id: 4, text: "I prefer working with numbers, calculations, or data.", category: "conventional" },
    { id: 5, text: "I enjoy leading group activities or making decisions for a team.", category: "enterprising" },
    { id: 6, text: "I am curious about how machines, technology, or systems work.", category: "realistic" },
    { id: 7, text: "I enjoy communicating, speaking, or presenting ideas to others.", category: "social" },
    { id: 8, text: "I prefer organized tasks and following clear procedures.", category: "conventional" },
    { id: 9, text: "I enjoy scientific experiments and learning about nature or health.", category: "investigative" },
    { id: 10, text: "I like learning new things and adapting to different challenges.", category: "enterprising" }
];

const answerLabels = [
    "Strongly Disagree",
    "Disagree",
    "Neutral",
    "Agree",
    "Strongly Agree"
];

// Load questions
function loadQuestions() {
    questions = personalityQuestions;
}

// Start the test
function startTest() {
    document.getElementById('testIntro').style.display = 'none';
    document.getElementById('testContainer').style.display = 'block';
    
    const mainWrapper = document.getElementById('testMainWrapper');
    if (mainWrapper) {
        mainWrapper.classList.add('full-page-mode');
    }
    
    if (questions.length === 0) {
        loadQuestions();
    }
    
    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);
    
    displayQuestion();
    updateProgress();
}

// Display current question
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('questionText').innerHTML = `Question ${currentQuestionIndex + 1} of ${questions.length}<br><span style="font-size: 1.2rem; font-weight: normal;">${question.text}</span>`;
    
    const optionsContainer = document.getElementById('optionsContainer');
    const options = answerLabels;
    const values = [1, 2, 3, 4, 5];
    
    optionsContainer.innerHTML = '';
    options.forEach((option, index) => {
        const isChecked = (userAnswers[currentQuestionIndex] === values[index]);
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.innerHTML = `
            <input type="radio" name="question" value="${values[index]}" id="opt${index}" ${isChecked ? 'checked' : ''}>
            <label for="opt${index}">${option}</label>
        `;
        optionsContainer.appendChild(optionDiv);
    });
    
    document.querySelectorAll('input[name="question"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            userAnswers[currentQuestionIndex] = parseInt(e.target.value);
        });
    });
    
    document.getElementById('prevBtn').style.display = currentQuestionIndex === 0 ? 'none' : 'block';
    const nextBtn = document.getElementById('nextBtn');
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerText = 'Submit';
    } else {
        nextBtn.innerText = 'Next';
    }
}

// Go to previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
        updateProgress();
    }
}

// Go to next question or submit
function nextQuestion() {
    if (!userAnswers[currentQuestionIndex]) {
        alert('Please answer the current question before proceeding.');
        return;
    }
    
    if (currentQuestionIndex === questions.length - 1) {
        submitTest();
    } else {
        currentQuestionIndex++;
        displayQuestion();
        updateProgress();
    }
}

// Update progress bar
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('testProgress').style.width = `${progress}%`;
}

// Calculate RIASEC scores from answers
function calculatePersonalityScores(answers) {
    const scores = {
        realistic: 0,
        investigative: 0,
        artistic: 0,
        social: 0,
        enterprising: 0,
        conventional: 0
    };
    
    const counts = {
        realistic: 0,
        investigative: 0,
        artistic: 0,
        social: 0,
        enterprising: 0,
        conventional: 0
    };
    
    answers.forEach((answer, index) => {
        const category = questions[index].category;
        if (counts[category] !== undefined) {
            // Convert 1-5 scale to 0-100
            scores[category] += (answer / 5) * 100;
            counts[category]++;
        }
    });
    
    // Calculate averages
    for (const category in scores) {
        if (counts[category] > 0) {
            scores[category] = Math.round(scores[category] / counts[category]);
        } else {
            scores[category] = 50; // Default if no questions
        }
    }
    
    // Map to match recommendation.js expected format
    return {
        Realistic: scores.realistic,
        Investigative: scores.investigative,
        Artistic: scores.artistic,
        Social: scores.social,
        Enterprising: scores.enterprising,
        Conventional: scores.conventional,
        // Legacy category mapping for backward compatibility
        technology: scores.investigative,
        engineering: scores.realistic,
        healthcare: scores.social,
        business: scores.enterprising,
        finance: scores.conventional,
        science: scores.investigative,
        education: scores.social,
        psychology: scores.social,
        arts: scores.artistic
    };
}

// Submit test and calculate results
function submitTest() {
    const allAnswered = userAnswers.every(answer => answer !== null);
    if (!allAnswered) {
        alert('Please answer all questions before submitting.');
        return;
    }
    
    const scores = calculatePersonalityScores(userAnswers);
    
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('Please login to save your test results.');
        window.location.href = 'index.html';
        return;
    }
    
    DB.savePersonalityTest(currentUser.userId, userAnswers, scores);
    
    localStorage.setItem('personalityResult', JSON.stringify({
        answers: userAnswers,
        scores: scores,
        completedAt: new Date().toISOString()
    }));
    
    document.getElementById('testContainer').style.display = 'none';
    document.getElementById('testCompleted').style.display = 'block';
}

// View recommendation after test completion
function viewRecommendation() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    const hasSPM = DB.hasSPMResults(currentUser.userId);
    
    if (hasSPM) {
        window.location.href = 'recommendation.html';
    } else {
        if (confirm('To get accurate course recommendations, please complete your SPM result first. Go to SPM Result page?')) {
            window.location.href = 'spm_result.html';
        }
    }
}

// Initialize test on page load
document.addEventListener('DOMContentLoaded', function() {
    if (typeof protectPage === 'function') protectPage();
    loadQuestions();
    
    const currentUser = getCurrentUser();
    if (currentUser && DB.hasPersonalityTest(currentUser.userId)) {
        console.log('User has already taken the personality test');
    }
});

// Export functions for global use
window.startTest = startTest;
window.previousQuestion = previousQuestion;
window.nextQuestion = nextQuestion;
window.viewRecommendation = viewRecommendation;