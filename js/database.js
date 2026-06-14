// Database simulation using LocalStorage
const DB = {
    // User methods
    saveUser: function(user) {
        let users = this.getUsers();
        user.userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        user.createdAt = new Date().toISOString();
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        return user;
    },

    getUsers: function() {
        const users = localStorage.getItem('users');
        return users ? JSON.parse(users) : [];
    },

    getUserByEmail: function(email) {
        const users = this.getUsers();
        return users.find(user => user.email.toLowerCase() === email.toLowerCase());
    },

    getUserById: function(userId) {
        const users = this.getUsers();
        return users.find(user => user.userId === userId);
    },

    updateUser: function(userId, updatedData) {
        let users = this.getUsers();
        const index = users.findIndex(user => user.userId === userId);
        if (index !== -1) {
            users[index] = { ...users[index], ...updatedData, updatedAt: new Date().toISOString() };
            localStorage.setItem('users', JSON.stringify(users));
            
            // Update current session if it's the logged in user
            const currentUser = this.getCurrentSessionUser();
            if (currentUser && currentUser.userId === userId) {
                localStorage.setItem('currentUser', JSON.stringify({
                    userId: users[index].userId,
                    name: users[index].fullname,
                    email: users[index].email
                }));
            }
            
            return users[index];
        }
        return null;
    },
    
    getCurrentSessionUser: function() {
        const userData = localStorage.getItem('currentUser');
        return userData ? JSON.parse(userData) : null;
    },

    deleteUser: function(userId) {
        let users = this.getUsers();
        users = users.filter(user => user.userId !== userId);
        localStorage.setItem('users', JSON.stringify(users));
    },

    // SPM Results methods
    saveSPMResults: function(userId, results) {
        const key = `spm_${userId}`;
        localStorage.setItem(key, JSON.stringify({
            results: results,
            updatedAt: new Date().toISOString()
        }));
        return true;
    },

    getSPMResults: function(userId) {
        const key = `spm_${userId}`;
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data).results : [];
    },
    
    hasSPMResults: function(userId) {
        const results = this.getSPMResults(userId);
        return results && results.length > 0;
    },

    // Personality Test methods
    savePersonalityTest: function(userId, answers, scores) {
        const data = {
            answers: answers,
            scores: scores,
            completedAt: new Date().toISOString()
        };
        const key = `personality_${userId}`;
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    },

    getPersonalityTest: function(userId) {
        const key = `personality_${userId}`;
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },
    
    hasPersonalityTest: function(userId) {
        return this.getPersonalityTest(userId) !== null;
    },

    // Recommendations methods
    saveRecommendation: function(userId, recommendation) {
        const key = `rec_${userId}`;
        localStorage.setItem(key, JSON.stringify({
            recommendation: recommendation,
            generatedAt: new Date().toISOString()
        }));
        return true;
    },

    getRecommendation: function(userId) {
        const key = `rec_${userId}`;
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data).recommendation : null;
    },
    
    hasRecommendation: function(userId) {
        return this.getRecommendation(userId) !== null;
    },

    // Helper methods
    clearUserData: function(userId) {
        localStorage.removeItem(`spm_${userId}`);
        localStorage.removeItem(`personality_${userId}`);
        localStorage.removeItem(`rec_${userId}`);
    },
    
    getAllRecommendations: function() {
        const recommendations = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('rec_')) {
                const data = JSON.parse(localStorage.getItem(key));
                recommendations.push({
                    userId: key.replace('rec_', ''),
                    ...data
                });
            }
        }
        return recommendations;
    },
    
    // Clear all data (for testing)
    clearAllData: function() {
        localStorage.clear();
    },
    
    // Get user statistics
    getUserStats: function(userId) {
        return {
            hasSPM: this.hasSPMResults(userId),
            hasPersonality: this.hasPersonalityTest(userId),
            hasRecommendation: this.hasRecommendation(userId),
            spmCount: this.getSPMResults(userId).length,
            testCompleted: this.getPersonalityTest(userId) !== null
        };
    }
};