const app = {
    state: {
        user: JSON.parse(localStorage.getItem('user')) || null,
        view: 'login',
        assessment: {
            step: 0,
            id: null,
            data: {}
        }
    },

    init() {
        console.log('App initializing...');
        if (this.state.user) {
            this.navigate('dashboard');
        } else {
            this.navigate('login');
        }

        // Global listener for forms
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'login-form') this.handleLogin(e);
            if (e.target.id === 'register-form') this.handleRegister(e);
            if (e.target.id === 'forgot-password-form') this.handleForgotPassword(e);
            if (e.target.id === 'reset-password-form') this.handleResetPassword(e);
            if (e.target.id === 'edit-profile-form') this.handleEditProfile(e);
            if (e.target.id === 'assessment-form') this.handleAssessmentSubmit(e);
            if (e.target.id === 'change-password-form') this.handleChangePassword(e);
        });
    },

    navigate(view) {
        this.state.view = view;
        if (view === 'login' || view === 'register' || view === 'forgot-password' || view === 'reset-password') {
            ui.hideNav();
            if (view === 'login') ui.render(ui.templates.login());
            else if (view === 'register') ui.render(ui.templates.register());
            else if (view === 'forgot-password') ui.render(ui.templates.forgotPassword());
            else if (view === 'reset-password') {
                const email = this.state.resetEmail || '';
                ui.render(ui.templates.resetPassword(email));
            }
        } else {
            ui.showNav();
            this.loadView(view);
        }
    },

    async loadView(view) {
        try {
            if (view === 'dashboard') {
                const history = await api.getUserHistory(this.state.user.id);
                this.state.history = history;
                ui.render(ui.templates.dashboard(this.state.user, history));
            } else if (view === 'assessment') {
                this.state.assessment = { step: 0, id: null, data: {} };
                ui.render(ui.templates.assessment(0, {}));
            } else if (view === 'history') {
                const history = await api.getUserHistory(this.state.user.id);
                this.state.history = history;
                ui.render(`
                <h2 class="mb-4">Assessment History</h2>
                ${history.map((item, index) => `
                    <div class="card mb-4">
                        <div style="display: flex; justify-content: space-between;">
                            <strong>${item.risk_level} Risk</strong>
                            <span>${new Date(item.created_at).toLocaleDateString()}</span>
                        </div>
                        <p class="mt-2" style="color: var(--secondary)">${item.risk_message}</p>
                        <button class="btn btn-outline mt-3" onclick="app.showRecommendations(${index})" style="padding: 6px 16px; font-size: 14px; width: 100%;">View Personalised Plan</button>
                    </div>
                `).join('')}
            `);
            } else if (view === 'profile') {
                const profile = await api.getUserProfile(this.state.user.id);
                ui.render(ui.templates.profile(profile));
            } else if (view === 'edit-profile') {
                const profile = await api.getUserProfile(this.state.user.id);
                ui.render(ui.templates.editProfile(profile));
            } else if (view === 'settings') {
                ui.render(ui.templates.settings(this.state.user));
            } else if (view === 'change-password') {
                ui.render(ui.templates.changePassword());
            }
        } catch (error) {
            console.error('Error loading view:', error);
            ui.render('<div class="text-center mt-4"><p style="color: var(--danger)">Failed to load data. Please check your connection and try again.</p></div>');
        }
    },

    showRecommendations(index, backView = 'history') {
        const item = this.state.history[index];
        const recs = ui.getRecommendations(item);
        const html = `
            <div class="mt-4 fade-in">
                <div style="display: flex; align-items: center; justify-content: space-between;" class="mb-4 no-print">
                    <h2 style="margin: 0;">Your Personalised Plan</h2>
                    <div>
                        <button class="btn btn-primary no-print" onclick="window.print()" style="padding: 6px 16px; margin-right: 8px;">Download</button>
                        <button class="btn btn-outline no-print" onclick="app.navigate('${backView}')" style="padding: 6px 16px;">Back</button>
                    </div>
                </div>
                <div class="card mb-4" style="background: ${item.risk_level === 'Low' ? '#ecfdf5' : (item.risk_level === 'Medium' ? '#fffbeb' : '#fef2f2')}; border: 1px solid ${item.risk_level === 'Low' ? '#059669' : (item.risk_level === 'Medium' ? '#d97706' : '#dc2626')};">
                    <h3 style="color: ${item.risk_level === 'Low' ? '#059669' : (item.risk_level === 'Medium' ? '#d97706' : '#dc2626')};">${item.risk_level.toUpperCase()} RISK</h3>
                    <p style="margin-top: 8px;">${item.risk_message}</p>
                </div>
                ${recs.map(rec => `
                    <div class="card mb-3">
                        <h4 style="color: var(--primary); margin-bottom: 8px;">${rec.title}</h4>
                        <p style="color: var(--secondary); font-size: 14px;">${rec.description}</p>
                    </div>
                `).join('')}
            </div>
        `;
        ui.render(html);
    },

    async handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        try {
            const res = await api.login(email, password);
            this.state.user = res.user;
            localStorage.setItem('user', JSON.stringify(res.user));
            this.navigate('dashboard');
        } catch (err) {
            alert('Login failed: ' + (err.data?.error || 'Invalid credentials'));
        }
    },

    async handleRegister(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const fullName = document.getElementById('full_name').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm_password').value;

        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        try {
            await api.register(email, fullName, password);
            alert('Registration successful! Please login.');
            this.navigate('login');
        } catch (err) {
            alert('Registration failed: ' + JSON.stringify(err.data));
        }
    },

    async handleForgotPassword(e) {
        e.preventDefault();
        const email = document.getElementById('forgot-email').value;
        try {
            const res = await api.forgotPassword(email);
            alert(res.message);
            // Navigate directly to reset page
            this.state.resetEmail = email;
            this.navigate('reset-password');
        } catch (err) {
            alert('Error: ' + (err.data?.error || 'Failed to process request'));
        }
    },

    async handleResetPassword(e) {
        e.preventDefault();
        const email = document.getElementById('reset-email').value;
        const otp = document.getElementById('otp-code').value;
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        if (newPassword !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        try {
            await api.resetPassword(email, newPassword, otp);
            alert('Password reset successful! Please login with your new password.');
            this.navigate('login');
        } catch (err) {
            alert('Reset failed: ' + (err.data?.error || 'Unknown error'));
        }
    },

    async handleEditProfile(e) {
        e.preventDefault();
        const fullName = document.getElementById('edit-full-name').value;
        const phone = document.getElementById('edit-phone').value;
        try {
            await api.updateProfile(this.state.user.id, fullName, phone);
            alert('Profile updated successfully!');
            // Update local state if needed
            this.state.user.full_name = fullName;
            localStorage.setItem('user', JSON.stringify(this.state.user));
            this.navigate('profile');
        } catch (err) {
            alert('Update failed: ' + (err.data?.error || 'Unknown error'));
        }
    },

    async handleAssessmentSubmit(e) {
        e.preventDefault();
        const step = this.state.assessment.step;
        const formData = {};

        // Special handling for multi-select checkboxes
        const symptomChoices = e.target.querySelectorAll('input[name="symptom-choice"]:checked');
        if (symptomChoices.length > 0) {
            const selected = Array.from(symptomChoices).map(cb => cb.value);
            const joined = selected.join(', ');
            if (step === 4) formData.symptoms = joined;
            if (step === 5) formData.medical_history = joined;
        }

        const inputs = e.target.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            // Don't overwrite if already handled by checkboxes
            if (!formData[input.id]) {
                formData[input.id] = input.value;
            }
        });

        // Merge with existing data
        this.state.assessment.data = { ...this.state.assessment.data, ...formData };
        console.log('Step data:', formData);

        try {
            if (step === 0) {
                const res = await api.startAssessment(this.state.user.id, formData);
                this.state.assessment.id = res.assessment_id;
            } else if (step === 1) {
                await api.savePhysicalParameters(this.state.assessment.id, formData);
            } else if (step === 2) {
                await api.saveDietaryHabits(this.state.assessment.id, formData);
            } else if (step === 3) {
                await api.saveLifestyleHabits(this.state.assessment.id, formData);
            } else if (step === 4) {
                await api.saveSymptoms(this.state.assessment.id, formData.symptoms || "");
            } else if (step === 5) {
                await api.saveMedicalHistory(this.state.assessment.id, formData.medical_history || "");
                const result = await api.submitAssessment(this.state.assessment.id, this.state.user.id);
                ui.render(ui.templates.result(result, this.state.assessment.data));
                return;
            }

            this.state.assessment.step++;
            ui.render(ui.templates.assessment(this.state.assessment.step, this.state.assessment.data));
        } catch (err) {
            console.error('Save error:', err);
            alert('Error saving assessment: ' + JSON.stringify(err.data || err.message));
        }
    },

    calculateBMI() {
        const height = parseFloat(document.getElementById('height').value);
        const weight = parseFloat(document.getElementById('weight').value);
        const display = document.getElementById('bmi-display');
        const hidden = document.getElementById('bmi');

        if (height && weight && height > 0) {
            const heightInMeters = height / 100;
            const bmi = weight / (heightInMeters * heightInMeters);
            const formatted = bmi.toFixed(2);
            if (display) display.innerText = formatted;
            if (hidden) hidden.value = formatted;
        } else {
            if (display) display.innerText = '--';
            if (hidden) hidden.value = '';
        }
    },

    prevStep() {
        if (this.state.assessment.step > 0) {
            this.state.assessment.step--;
            ui.render(ui.templates.assessment(this.state.assessment.step, this.state.assessment.data));
        }
    },

    logout() {
        this.state.user = null;
        localStorage.removeItem('user');
        this.navigate('login');
    },

    togglePassword(icon, inputId) {
        const input = document.getElementById(inputId);
        if (input.type === 'password') {
            input.type = 'text';
            icon.textContent = '🙈';
        } else {
            input.type = 'password';
            icon.textContent = '👁️';
        }
    },

    toggleDarkMode() {
        const isDark = document.getElementById('web-dark-mode').checked;
        if (isDark) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    },

    toggleNotifications() {
        const wantsNotif = document.getElementById('web-notifications').checked;
        if (wantsNotif) {
            if ("Notification" in window) {
                Notification.requestPermission().then(permission => {
                    if (permission !== "granted") {
                        document.getElementById('web-notifications').checked = false;
                        alert("Notifications permission denied.");
                    }
                });
            } else {
                alert("This browser does not support desktop notifications");
                document.getElementById('web-notifications').checked = false;
            }
        }
    },

    async handleChangePassword(e) {
        e.preventDefault();
        const oldPW = document.getElementById('old_password').value;
        const newPW = document.getElementById('new_password').value;
        const confirmPW = document.getElementById('confirm_new_password').value;

        if (newPW !== confirmPW) {
            alert("New passwords do not match.");
            return;
        }

        try {
            await api.request('change-password/', {
                body: JSON.stringify({
                    user_id: this.state.user.id,
                    old_password: oldPW,
                    new_password: newPW
                })
            });
            alert("Password updated successfully.");
            this.navigate('settings');
        } catch (err) {
            alert("Error: " + (err.data?.error || "Failed to update password"));
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => app.init());
