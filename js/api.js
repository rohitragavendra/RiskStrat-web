const API_BASE_URL = 'https://flavorsome-romaine-pseudofaithfully.ngrok-free.dev/api'; // Uses the public ngrok endpoint

const api = {
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}/${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        try {
            const response = await fetch(url, { ...options, headers });
            const data = await response.json();

            if (!response.ok) {
                throw { status: response.status, data };
            }

            return data;
        } catch (error) {
            console.error(`API Error (${endpoint}):`, error);
            throw error;
        }
    },

    login(email, password) {
        return this.request('login/', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    },

    register(email, fullName, password) {
        return this.request('register/', {
            method: 'POST',
            body: JSON.stringify({ email, full_name: fullName, password }),
        });
    },

    getUserHistory(userId) {
        return this.request(`history/?user_id=${userId}`);
    },

    startAssessment(userId, personalDetails) {
        return this.request('start-assessment/', {
            method: 'POST',
            body: JSON.stringify({ user_id: userId, ...personalDetails }),
        });
    },

    savePhysicalParameters(assessmentId, data) {
        return this.request('save-physical-parameters/', {
            method: 'POST',
            body: JSON.stringify({ assessment_id: assessmentId, ...data }),
        });
    },

    saveDietaryHabits(assessmentId, data) {
        return this.request('save-dietary-habits/', {
            method: 'POST',
            body: JSON.stringify({ assessment_id: assessmentId, ...data }),
        });
    },

    saveLifestyleHabits(assessmentId, data) {
        return this.request('save-lifestyle-habits/', {
            method: 'POST',
            body: JSON.stringify({ assessment_id: assessmentId, ...data }),
        });
    },

    saveSymptoms(assessmentId, symptoms) {
        return this.request('save-symptoms/', {
            method: 'POST',
            body: JSON.stringify({ assessment_id: assessmentId, symptoms }),
        });
    },

    saveMedicalHistory(assessmentId, medicalHistory) {
        return this.request('save-medical-history/', {
            method: 'POST',
            body: JSON.stringify({ assessment_id: assessmentId, medical_history: medicalHistory }),
        });
    },

    submitAssessment(assessmentId, userId) {
        return this.request('submit-assessment/', {
            method: 'POST',
            body: JSON.stringify({ assessment_id: assessmentId, user_id: userId }),
        });
    },

    getUserProfile(userId) {
        return this.request(`profile/?user_id=${userId}`);
    },

    forgotPassword(email) {
        return this.request('forgot-password/', {
            method: 'POST',
            body: JSON.stringify({ email }),
        });
    },

    resetPassword(email, newPassword, otp) {
        return this.request('reset-password/', {
            method: 'POST',
            body: JSON.stringify({ email, new_password: newPassword, otp }),
        });
    },

    updateProfile(userId, fullName, phoneNumber) {
        return this.request('profile/update/', {
            method: 'POST',
            body: JSON.stringify({ user_id: userId, full_name: fullName, phone_number: phoneNumber }),
        });
    }
};
