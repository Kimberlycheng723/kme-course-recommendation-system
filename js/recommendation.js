// Knowledge-based recommendation system with subject prerequisite checking

const gradeScale = {
    'A+': 1, 'A': 1.2, 'A-': 1.5,
    'B+': 2, 'B': 2.3, 'C+': 3,
    'C': 3.3, 'D': 4, 'E': 5, 'G': 6
};

const riasecTraits = ["Realistic", "Investigative", "Artistic", "Social", "Enterprising", "Conventional"];

const allCourses = {
    // Technology & Computing
    computerScience: {
        name: "Bachelor of Computer Science",
        category: "technology",
        overview: "Computer Science is a field that focuses on computers, software development, programming, data processing, and problem-solving using technology.",
        careers: ["Software Engineer", "Data Scientist", "AI Specialist", "Systems Architect", "Game Developer", "Cybersecurity Analyst", "IT Consultant"],
        icon: "💻",
        requirements: [
            { subject: "Mathematics", minGrade: "C", optional: false },
            { subject: "English", minGrade: "C", optional: false },
            { subject: "Computer Science", minGrade: "C", optional: false },
            { subject: "Additional Mathematics", minGrade: "C+", optional: true }
        ],
        primaryRiasec: ["Investigative", "Conventional"],
        secondaryRiasec: ["Enterprising"],
        careerTraits: ["Investigative", "Conventional", "Enterprising"],
        color: "#1764b1"
    },
    engineering: {
        name: "Bachelor of Engineering",
        category: "engineering",
        overview: "Engineering applies science, mathematics, and technology to design, build, and improve machines, structures, and systems.",
        careers: ["Mechanical Engineer", "Civil Engineer", "Electrical Engineer", "Chemical Engineer", "Manufacturing Engineer", "Quality Control Engineer"],
        icon: "🔧",
        requirements: [
            { subject: "Mathematics", minGrade: "B", optional: false },
            { subject: "Additional Mathematics", minGrade: "C+", optional: false },
            { subject: "Physics", minGrade: "C+", optional: false },
            { subject: "Chemistry", minGrade: "C", optional: false },
            { subject: "English", minGrade: "C", optional: false }
        ],
        primaryRiasec: ["Realistic", "Investigative"],
        secondaryRiasec: ["Conventional"],
        careerTraits: ["Realistic", "Investigative", "Conventional"],
        color: "#b76722"
    },
    purePhysics: {
        name: "Bachelor of Science (Pure Physics)",
        category: "science",
        overview: "Pure Physics focuses on understanding the fundamental laws and principles governing matter, energy, motion, space, and time.",
        careers: ["Physicist", "Research Scientist", "Medical Physicist", "Laboratory Scientist", "Astronomy Researcher", "Scientific Consultant"],
        icon: "⚛️",
        requirements: [
            { subject: "Mathematics", minGrade: "C+", optional: false },
            { subject: "Physics", minGrade: "C+", optional: false },
            { subject: "Chemistry", minGrade: "C", optional: false },
            { subject: "English", minGrade: "C", optional: false }
        ],
        primaryRiasec: ["Investigative"],
        secondaryRiasec: ["Realistic"],
        careerTraits: ["Investigative", "Realistic"],
        color: "#4b5cc5"
    },
    accounting: {
        name: "Bachelor of Accountancy",
        category: "finance",
        overview: "Accounting develops skills in recording, interpreting, and reporting financial information. Students learn financial management, auditing, taxation, and business decision-making.",
        careers: ["Accountant", "Auditor", "Tax Consultant", "Financial Analyst", "Accounts Executive", "CFO"],
        icon: "💰",
        requirements: [
            { subject: "Mathematics", minGrade: "C", optional: false },
            { subject: "English", minGrade: "C", optional: false },
            { subject: "Account", minGrade: "C", optional: true }
        ],
        primaryRiasec: ["Conventional"],
        secondaryRiasec: ["Enterprising"],
        careerTraits: ["Conventional", "Enterprising"],
        color: "#19765d"
    },
    business: {
        name: "Bachelor of Business Administration (BBA)",
        category: "business",
        overview: "Business studies prepare students to understand organizations, markets, management, marketing, finance, and entrepreneurship.",
        careers: ["Business Executive", "Marketing Executive", "Entrepreneur", "Sales Manager", "Human Resource Executive", "Business Analyst"],
        icon: "📈",
        requirements: [
            { subject: "English", minGrade: "C", optional: false },
            { subject: "Mathematics", minGrade: "D", optional: true }
        ],
        primaryRiasec: ["Enterprising"],
        secondaryRiasec: ["Social", "Conventional"],
        careerTraits: ["Enterprising", "Social", "Conventional"],
        color: "#7a4cbd"
    },
    psychology: {
        name: "Bachelor of Psychology",
        category: "psychology",
        overview: "Psychology studies human thoughts, emotions, and behavior. Students learn research methods, counselling foundations, social behavior, and mental processes.",
        careers: ["Psychologist", "Counsellor", "Human Resource Specialist", "Research Assistant", "Social Service Officer"],
        icon: "🧠",
        requirements: [
            { subject: "English", minGrade: "C", optional: false },
            { subject: "Bahasa Melayu", minGrade: "C", optional: false }
        ],
        primaryRiasec: ["Social"],
        secondaryRiasec: ["Investigative"],
        careerTraits: ["Social", "Investigative", "Enterprising"],
        requireTopPrimaryRiasec: true,
        color: "#c35d8f"
    },
    graphicDesign: {
        name: "Bachelor of Graphic Design",
        category: "arts",
        overview: "Graphic Design focuses on visual communication, layout, illustration, branding, and digital media. Students learn how to express ideas creatively for print and digital platforms.",
        careers: ["Graphic Designer", "UI/UX Designer", "Illustrator", "Multimedia Designer", "Creative Director", "Art Director"],
        icon: "🎨",
        requirements: [
            { subject: "English", minGrade: "D", optional: false },
            { subject: "Art", minGrade: "C", optional: true }
        ],
        primaryRiasec: ["Artistic"],
        secondaryRiasec: ["Enterprising"],
        careerTraits: ["Artistic", "Enterprising"],
        color: "#d04c68"
    },
    education: {
        name: "Bachelor of Education",
        category: "education",
        overview: "Education prepares students to teach, guide learners, design learning activities, and understand student development. It is suitable for people who enjoy helping and communicating.",
        careers: ["Teacher", "Education Officer", "Tutor", "Training Executive", "Curriculum Developer", "School Administrator"],
        icon: "📚",
        requirements: [
            { subject: "English", minGrade: "C", optional: false },
            { subject: "Bahasa Melayu", minGrade: "C", optional: false }
        ],
        primaryRiasec: ["Social", "Enterprising"],
        secondaryRiasec: ["Conventional"],
        careerTraits: ["Social", "Enterprising", "Conventional"],
        color: "#45844a"
    },
    medicine: {
        name: "Bachelor of Medicine and Health Sciences",
        category: "healthcare",
        overview: "Medicine and Health Sciences focus on human health, biology, patient care, and medical research. Students build scientific knowledge and practical healthcare skills.",
        careers: ["Doctor", "Pharmacist", "Medical Researcher", "Healthcare Officer", "Biomedical Scientist", "Clinical Specialist"],
        icon: "🏥",
        requirements: [
            { subject: "Biology", minGrade: "B", optional: false },
            { subject: "Chemistry", minGrade: "B", optional: false },
            { subject: "Mathematics", minGrade: "C+", optional: false },
            { subject: "English", minGrade: "C", optional: false }
        ],
        primaryRiasec: ["Investigative", "Social"],
        secondaryRiasec: ["Realistic"],
        careerTraits: ["Investigative", "Social", "Realistic"],
        color: "#2e92a1"
    },
    law: {
        name: "Bachelor of Laws (LLB)",
        category: "business",
        overview: "Law develops skills in reasoning, argument, legal research, communication, and understanding justice systems. It suits students interested in language, society, and structured analysis.",
        careers: ["Lawyer", "Legal Advisor", "Prosecutor", "Corporate Legal Executive", "Compliance Officer", "Judge"],
        icon: "⚖️",
        requirements: [
            { subject: "English", minGrade: "B", optional: false },
            { subject: "Bahasa Melayu", minGrade: "C", optional: false },
            { subject: "Sejarah", minGrade: "C", optional: false }
        ],
        primaryRiasec: ["Enterprising", "Conventional"],
        secondaryRiasec: ["Social"],
        careerTraits: ["Enterprising", "Social", "Conventional"],
        color: "#6a5a4d"
    },
    architecture: {
        name: "Bachelor of Architecture",
        category: "engineering",
        overview: "Architecture and Built Environment combine design, technical planning, spatial thinking, and construction knowledge. Students learn to shape buildings and spaces for real human needs.",
        careers: ["Architect", "Interior Designer", "Urban Planner", "Building Designer", "Project Coordinator", "Landscape Architect"],
        icon: "🏛️",
        requirements: [
            { subject: "Mathematics", minGrade: "C", optional: false },
            { subject: "English", minGrade: "C", optional: false },
            { subject: "Physics", minGrade: "C", optional: true },
            { subject: "Art", minGrade: "C", optional: true }
        ],
        primaryRiasec: ["Artistic", "Realistic"],
        secondaryRiasec: ["Investigative"],
        careerTraits: ["Artistic", "Realistic", "Enterprising"],
        color: "#866f42"
    },
    dataScience: {
        name: "Bachelor of Information Systems & Data Science",
        category: "technology",
        overview: "Information Systems and Data Science focus on using technology, databases, analytics, and business knowledge to solve organizational problems and support decisions.",
        careers: ["Data Analyst", "Systems Analyst", "Business Analyst", "IT Consultant", "Database Administrator", "Data Engineer"],
        icon: "📊",
        requirements: [
            { subject: "Mathematics", minGrade: "C", optional: false },
            { subject: "English", minGrade: "C", optional: false },
            { subject: "Computer Science", minGrade: "C", optional: true },
            { subject: "Additional Mathematics", minGrade: "C+", optional: true }
        ],
        primaryRiasec: ["Investigative", "Conventional"],
        secondaryRiasec: ["Enterprising"],
        careerTraits: ["Investigative", "Conventional", "Enterprising"],
        color: "#205f86"
    }
};

// Helper functions
function gradeToPoints(grade) {
    return gradeScale[grade] || 6;
}

function gradePasses(actualGrade, requiredGrade) {
    if (!actualGrade) return false;
    return gradeScale[actualGrade] <= gradeScale[requiredGrade];
}

function getSPMResults() {
    const currentUser = getCurrentUser();
    if (!currentUser) return null;
    const results = DB.getSPMResults(currentUser.userId);
    return results && results.length > 0 ? results : null;
}

function getPersonalityResults() {
    const currentUser = getCurrentUser();
    if (!currentUser) return null;
    const personalityData = DB.getPersonalityTest(currentUser.userId);
    return personalityData;
}

function getGrade(subject, spmResults) {
    if (!spmResults) return null;
    const result = spmResults.find(item => item.subject === subject);
    return result ? result.grade : null;
}

function calculateRiasecScoresFromAnswers(answers) {
    const scores = Object.fromEntries(riasecTraits.map(trait => [trait, 0]));
    
    // This mapping should match your personality test questions
    // Since your test.js uses different categories, we'll map based on answer patterns
    if (answers && answers.scores) {
        // If we have pre-calculated scores from test.js
        return {
            Realistic: answers.scores.engineering || 50,
            Investigative: (answers.scores.technology + answers.scores.science) / 2 || 50,
            Artistic: answers.scores.arts || 50,
            Social: (answers.scores.healthcare + answers.scores.education + answers.scores.psychology) / 3 || 50,
            Enterprising: answers.scores.business || 50,
            Conventional: answers.scores.finance || 50
        };
    }
    
    // Default fallback
    return {
        Realistic: 50, Investigative: 50, Artistic: 50,
        Social: 50, Enterprising: 50, Conventional: 50
    };
}

function calculateSubjectMatch(course, spmResults) {
    if (!spmResults || spmResults.length === 0) return { score: 0, details: [] };
    
    let earned = 0;
    let possible = 0;
    const details = [];
    
    course.requirements.forEach(requirement => {
        const weight = requirement.optional ? 0.55 : 1;
        possible += weight;
        const actualGrade = getGrade(requirement.subject, spmResults);
        const passed = gradePasses(actualGrade, requirement.minGrade);
        
        if (passed) {
            const actualValue = gradeScale[actualGrade];
            const requiredValue = gradeScale[requirement.minGrade];
            const qualityBonus = Math.max(0, requiredValue - actualValue) / Math.max(requiredValue, 1);
            earned += weight * Math.min(1, 0.82 + qualityBonus * 0.28);
        } else if (actualGrade && !requirement.optional) {
            earned += weight * 0.35;
        } else if (actualGrade && requirement.optional) {
            earned += weight * 0.25;
        }
        
        details.push({
            subject: requirement.subject,
            required: requirement.minGrade,
            actual: actualGrade || "Missing",
            optional: requirement.optional,
            passed
        });
    });
    
    return {
        score: possible ? Math.round((earned / possible) * 100) : 0,
        details
    };
}

function getPersonalityScores() {
    const personalityData = getPersonalityResults();
    if (!personalityData) {
        return { Realistic: 50, Investigative: 50, Artistic: 50, Social: 50, Enterprising: 50, Conventional: 50 };
    }
    return calculateRiasecScoresFromAnswers(personalityData);
}

function averageTraitScore(traits, scores) {
    if (!traits || traits.length === 0) return 0;
    let sum = 0;
    traits.forEach(trait => {
        sum += scores[trait] || 0;
    });
    return sum / traits.length;
}

function getTopTraits(scores, threshold = 5) {
    const max = Math.max(...Object.values(scores));
    return riasecTraits.filter(trait => scores[trait] >= max - threshold);
}

function traitMatchScore(course, scores, type = "personality") {
    const primary = course.primaryRiasec || [];
    const secondary = course.secondaryRiasec || [];
    const primaryScore = averageTraitScore(primary, scores);
    const secondaryScore = averageTraitScore(secondary, scores);
    
    let score = secondary.length ? primaryScore * 0.76 + secondaryScore * 0.24 : primaryScore;
    
    if (type === "career") {
        const careerTraits = course.careerTraits || [...primary, ...secondary];
        const careerScore = averageTraitScore(careerTraits, scores);
        score = score * 0.65 + careerScore * 0.35;
    }
    
    if (course.requireTopPrimaryRiasec && !primary.some(trait => getTopTraits(scores).includes(trait))) {
        score *= 0.65;
    }
    
    return Math.min(100, Math.max(0, Math.round(score)));
}

function domainBonus(course, spmResults, scores) {
    const hasGrade = (subject, minGrade) => gradePasses(getGrade(subject, spmResults), minGrade);
    const hasStrongTrait = (trait, threshold = 70) => (scores[trait] || 0) >= threshold;
    const hasTopTrait = (trait) => getTopTraits(scores).includes(trait);
    
    switch (course.name) {
        case "Bachelor of Graphic Design":
            if (hasGrade("Art", "C") && hasTopTrait("Artistic")) return 16;
            if (hasGrade("Art", "C") || hasTopTrait("Artistic")) return 8;
            return 0;
        case "Bachelor of Laws (LLB)":
            if (hasGrade("English", "B") && hasGrade("Bahasa Melayu", "C") && hasGrade("Sejarah", "C")) return 14;
            return 0;
        case "Bachelor of Engineering":
            if (hasGrade("Mathematics", "B") && hasGrade("Additional Mathematics", "C+") && 
                hasGrade("Physics", "C+") && hasGrade("Chemistry", "C")) return 13;
            return 0;
        case "Bachelor of Medicine and Health Sciences":
            if (hasGrade("Biology", "B") && hasGrade("Chemistry", "B")) return 12;
            return 0;
        case "Bachelor of Computer Science":
            if (hasGrade("Mathematics", "C") && hasGrade("Computer Science", "C") && 
                (hasStrongTrait("Investigative") || hasStrongTrait("Conventional"))) return 11;
            return 0;
        case "Bachelor of Accountancy":
            if (hasGrade("Account", "C") && hasGrade("Mathematics", "C") && hasStrongTrait("Conventional")) return 12;
            if (hasGrade("Account", "C") && hasStrongTrait("Conventional")) return 8;
            if (hasGrade("Mathematics", "C") && hasStrongTrait("Conventional")) return 4;
            return 0;
        case "Bachelor of Education":
            if (hasGrade("English", "C") && hasGrade("Bahasa Melayu", "C") && 
                (hasStrongTrait("Social") || hasStrongTrait("Enterprising"))) return 12;
            return 0;
        default:
            return 0;
    }
}

function calculateRecommendations() {
    const spmResults = getSPMResults();
    const personalityData = getPersonalityResults();
    
    if (!spmResults || spmResults.length === 0) {
        showError('Please complete your SPM results first');
        setTimeout(() => {
            window.location.href = 'spm_result.html';
        }, 2000);
        return null;
    }
    
    if (!personalityData || !personalityData.scores) {
        showError('Please complete the personality test first');
        setTimeout(() => {
            window.location.href = 'personality_test.html';
        }, 2000);
        return null;
    }
    
    const personalityScores = calculateRiasecScoresFromAnswers(personalityData);
    const recommendations = [];
    
    for (const [key, course] of Object.entries(allCourses)) {
        const subjectMatch = calculateSubjectMatch(course, spmResults);
        
        // Skip if subject match is too low (below 40%)
        if (subjectMatch.score < 40) {
            continue;
        }
        
        const personalityMatch = traitMatchScore(course, personalityScores, "personality");
        const careerMatch = traitMatchScore(course, personalityScores, "career");
        const bonus = domainBonus(course, spmResults, personalityScores);
        
        const overallMatch = Math.min(100, Math.round(
            subjectMatch.score * 0.45 + 
            personalityMatch * 0.35 + 
            careerMatch * 0.2 + 
            bonus
        ));
        
        // Only include if overall match is 65% or higher
        if (overallMatch >= 65) {
            recommendations.push({
                ...course,
                id: key,
                matchPercentage: overallMatch,
                academicMatch: subjectMatch.score,
                interestMatch: personalityMatch,
                careerMatch: careerMatch,
                domainBonus: bonus,
                subjectDetails: subjectMatch.details,
                explanation: generateDetailedExplanation(course.name, subjectMatch.score, personalityMatch, overallMatch)
            });
        }
    }
    
    // Sort by match percentage descending
    recommendations.sort((a, b) => b.matchPercentage - a.matchPercentage);
    
    return recommendations;
}

function generateDetailedExplanation(courseName, academicScore, personalityScore, matchScore) {
    if (matchScore >= 85) {
        return `🎉 Excellent match! Your strong academic background (${academicScore}%) and exceptional interest alignment (${personalityScore}%) make ${courseName} an ideal choice for you. You have the perfect combination of skills and passion for this field!`;
    } else if (matchScore >= 75) {
        return `✅ Great fit! With your solid academic performance (${academicScore}%) and strong interest (${personalityScore}%) in this area, ${courseName} is an excellent choice. Your profile aligns very well with this program's requirements.`;
    } else if (matchScore >= 65) {
        return `📚 Good match! Your academic background (${academicScore}%) and interest level (${personalityScore}%) indicate that ${courseName} could be a suitable path for you. With dedication and hard work, you can excel in this field.`;
    } else {
        return `ℹ️ Your academic (${academicScore}%) and interest (${personalityScore}%) scores suggest exploring ${courseName} further. Consider taking introductory courses or talking to professionals in this field to see if it aligns with your career goals.`;
    }
}

function getStudentSubjectProfile() {
    const spmResults = getSPMResults();
    if (!spmResults) return null;
    
    return {
        subjectsTaken: spmResults.map(s => s.subject),
        subjectsWithGrades: spmResults.map(s => ({ subject: s.subject, grade: s.grade })),
        hasAccount: spmResults.some(s => s.subject === "Account"),
        hasBiology: spmResults.some(s => s.subject === "Biology"),
        hasChemistry: spmResults.some(s => s.subject === "Chemistry"),
        hasPhysics: spmResults.some(s => s.subject === "Physics"),
        hasMathematics: spmResults.some(s => s.subject === "Mathematics"),
        hasAddMath: spmResults.some(s => s.subject === "Additional Mathematics"),
        hasEnglish: spmResults.some(s => s.subject === "English"),
        hasSejarah: spmResults.some(s => s.subject === "Sejarah"),
        hasArt: spmResults.some(s => s.subject === "Art"),
        hasComputerScience: spmResults.some(s => s.subject === "Computer Science")
    };
}

function createAnimatedChart(containerId, academicMatch, interestMatch, finalMatch) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = `
        <div class="chart-bars">
            <div class="chart-item">
                <div class="chart-label">📊 Academic Match</div>
                <div class="chart-bar-container">
                    <div class="chart-bar" data-width="${academicMatch}%">${academicMatch}%</div>
                </div>
            </div>
            <div class="chart-item">
                <div class="chart-label">❤️ Interest Match</div>
                <div class="chart-bar-container">
                    <div class="chart-bar" data-width="${interestMatch}%">${interestMatch}%</div>
                </div>
            </div>
            <div class="chart-item">
                <div class="chart-label">🏆 Final Match</div>
                <div class="chart-bar-container">
                    <div class="chart-bar final-bar" data-width="${finalMatch}%" style="background: linear-gradient(90deg, #4caf50, #8bc34a);">${finalMatch}%</div>
                </div>
            </div>
        </div>
    `;
    
    setTimeout(() => {
        container.querySelectorAll('.chart-bar').forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
    }, 100);
}

function displayRecommendations() {
    const recommendations = calculateRecommendations();
    const container = document.getElementById('recommendationsContainer');
    
    if (!container) return;
    
    if (!recommendations) return;
    
    if (recommendations.length === 0) {
        const studentProfile = getStudentSubjectProfile();
        let missingSubjectsMsg = "";
        
        if (studentProfile) {
            const missing = [];
            if (!studentProfile.hasMathematics) missing.push("Mathematics");
            if (!studentProfile.hasEnglish) missing.push("English");
            if (!studentProfile.hasBiology) missing.push("Biology");
            if (!studentProfile.hasChemistry) missing.push("Chemistry");
            if (!studentProfile.hasPhysics) missing.push("Physics");
            
            if (missing.length > 0) {
                missingSubjectsMsg = `<p class="missing-subjects-warning">⚠️ <strong>Note:</strong> You haven't taken these subjects in SPM: ${missing.join(", ")}. Many courses require these subjects.</p>`;
            }
        }
        
        container.innerHTML = `
            <div class="form-card">
                <div class="empty-state">
                    <div class="empty-icon">📚</div>
                    <h3>No course matches found (65%+ threshold)</h3>
                    <p>Based on your SPM results and personality test, no courses meet the minimum 65% match requirement.</p>
                    ${missingSubjectsMsg}
                    <p>To see more course recommendations, consider:</p>
                    <ul>
                        <li>Taking additional SPM subjects (especially science and math subjects)</li>
                        <li>Improving your grades in key subjects</li>
                        <li>Exploring foundation or diploma programs first</li>
                    </ul>
                    <div class="empty-actions">
                        <button onclick="location.href='spm_result.html'" class="btn-outline">Update SPM Results</button>
                        <button onclick="location.href='personality_test.html'" class="btn-primary">Retake Personality Test</button>
                    </div>
                </div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="results-header">
            <h2>🎯 Your Course Recommendations</h2>
            <p>Showing ${recommendations.length} course${recommendations.length > 1 ? 's' : ''} that match your profile (65%+ match score)</p>
        </div>
        ${recommendations.map((rec, index) => `
            <div class="recommendation-card slide-up" style="animation-delay: ${index * 0.1}s">
                <div class="recommendation-header">
                    <h2>${rec.icon} ${rec.name}</h2>
                    <div class="match-score ${rec.matchPercentage >= 80 ? 'excellent' : rec.matchPercentage >= 70 ? 'good' : 'moderate'}">${rec.matchPercentage}% Match</div>
                </div>
                
                <div class="chart-container" id="chart-${index}"></div>
                
                <div class="course-info">
                    <h4>📖 Course Overview</h4>
                    <p>${rec.overview}</p>
                </div>
                
                <div class="course-info">
                    <h4>✅ Required Subjects</h4>
                    <ul>
                        ${rec.requirements.filter(r => !r.optional).map(r => `<li>${r.subject} (minimum ${r.minGrade})</li>`).join('')}
                    </ul>
                </div>
                
                <div class="course-info">
                    <h4>💡 Why This Course?</h4>
                    <p>${rec.explanation}</p>
                </div>
                
                <div class="career-info">
                    <h4>🚀 Future Careers</h4>
                    <ul class="career-list">
                        ${rec.careers.map(career => `<li>${career}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `).join('')}
    `;
    
    recommendations.forEach((rec, index) => {
        createAnimatedChart(`chart-${index}`, rec.academicMatch, rec.interestMatch, rec.matchPercentage);
    });
    
    const currentUser = getCurrentUser();
    if (currentUser) {
        DB.saveRecommendation(currentUser.userId, recommendations);
    }
}

// Load recommendations on page load
document.addEventListener('DOMContentLoaded', function() {
    if (typeof protectPage === 'function') protectPage();
    displayRecommendations();
});

// Export for use in HTML
window.getStudentSubjectProfile = getStudentSubjectProfile;
window.calculateRecommendations = calculateRecommendations;