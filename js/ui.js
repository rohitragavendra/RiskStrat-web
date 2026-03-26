const ui = {
    render(html) {
        const container = document.getElementById('view-container');
        container.innerHTML = `<div class="fade-in">${html}</div>`;
    },

    showNav() {
        document.getElementById('main-nav').classList.remove('hidden');
    },

    hideNav() {
        document.getElementById('main-nav').classList.add('hidden');
    },

    categories: {
        symptoms: [
            { title: "Body Stuff", symptoms: ["Weakness", "Fatigue", "Dizziness", "Hand Pain", "Foot Pain", "Nerve Itch", "Edema", "Rib Pain"] },
            { title: "Eye Stuff", symptoms: ["Eye Pain", "Eye Redness", "Blurry Vision"] },
            { title: "Skin Stuff", symptoms: ["Body Rash", "Face Rash", "Plaques on Skin", "Dry Skin"] },
            { title: "Head Stuff", symptoms: ["Headache", "Brain Fog", "Hair Loss", "Mood Swings", "Anxiety Attack", "Sinus"] },
            { title: "Poop Stuff", symptoms: ["Constipation", "Diarrhea", "Weird Poop"] },
            { title: "Pee Stuff", symptoms: ["Frequent Peeing", "Bladder Problems", "Weird Coloured Pee"] },
            { title: "Heart Stuff", symptoms: ["Heart Pain", "Difficulty in Breathing", "Dizziness During Exercise", "Blue Coloured Fingers"] }
        ],
        medical: [
            { title: "Lung Related", symptoms: ["Lung Cancer", "Chest Pain", "Coughing Problem", "Wheezing", "Pneumonia"] },
            { title: "Stomach Related", symptoms: ["Ulcers", "Irritable Bowel", "Constipation", "Loose Stool"] },
            { title: "Sleep Related", symptoms: ["Sleep Walk", "Snores", "Daytime Drowsiness", "Restless Sleep"] },
            { title: "Neurological", symptoms: ["Stroke", "Seizures", "Memory Loss", "Confusion", "Trouble Speaking"] },
            { title: "Kidney / Prostate", symptoms: ["Burning Urination", "Blood in Urine", "Loss of Urine", "Sexual Difficulty"] },
            { title: "Muscle or Bone", symptoms: ["Back Pain", "Neck Pain", "Back Surgery", "Arthritis"] },
            { title: "Hematologic", symptoms: ["Blood Disease", "Low Blood"] }
        ]
    },

    renderCategories(categories, selectedValues) {
        const selected = selectedValues ? selectedValues.split(', ') : [];
        return categories.map((cat, idx) => `
            <div class="category-item mb-2">
                <div class="category-header card" onclick="ui.toggleCategory(this)" style="padding: 12px 16px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; background: var(--bg-card); border: 1px solid var(--border);">
                    <span style="font-weight: 600;">${cat.title}</span>
                    <span class="chevron" style="transition: transform 0.3s">▼</span>
                </div>
                <div class="category-content hidden" style="padding: 16px; background: rgba(0,0,0,0.02); border: 1px solid var(--border); border-top: none;">
                    ${cat.symptoms.map(s => `
                        <label class="checkbox-item mb-2" style="display: flex; align-items: center; cursor: pointer;">
                            <input type="checkbox" name="symptom-choice" value="${s}" ${selected.includes(s) ? 'checked' : ''} style="margin-right: 12px; width: 18px; height: 18px;">
                            <span>${s}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `).join('');
    },

    toggleCategory(el) {
        const content = el.nextElementSibling;
        const chevron = el.querySelector('.chevron');
        content.classList.toggle('hidden');
        if (content.classList.contains('hidden')) {
            chevron.style.transform = 'rotate(0deg)';
        } else {
            chevron.style.transform = 'rotate(180deg)';
        }
    },

    templates: {
        login: () => `
            <div class="auth-wrapper">
                <div class="card auth-card">
                    <h2 class="text-center mb-4">Welcome Back</h2>
                    <form id="login-form">
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" id="email" class="form-input" placeholder="name@example.com" required>
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <div style="position: relative;">
                                <input type="password" id="password" class="form-input" placeholder="••••••••" required style="padding-right: 40px; width: 100%; box-sizing: border-box;">
                                <span onclick="app.togglePassword(this, 'password')" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; user-select: none;">👁️</span>
                            </div>
                            <div class="text-right mt-1">
                                <a href="#" onclick="app.navigate('forgot-password')" style="font-size: 13px">Forgot Password?</a>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%">Login</button>
                    </form>
                    <p class="text-center mt-4" style="font-size: 14px">
                        Don't have an account? <a href="#" onclick="app.navigate('register')">Register</a>
                    </p>
                </div>
            </div>
        `,

        register: () => `
            <div class="auth-wrapper">
                <div class="card auth-card">
                    <h2 class="text-center mb-4">Create Account</h2>
                    <form id="register-form">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" id="full_name" class="form-input" placeholder="John Doe" pattern="[A-Za-z ]+" title="Name can only contain letters and spaces" required>
                        </div>
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" id="email" class="form-input" placeholder="name@example.com" required>
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <div style="position: relative;">
                                <input type="password" id="password" class="form-input" placeholder="••••••••" required minlength="8" style="padding-right: 40px; width: 100%; box-sizing: border-box;">
                                <span onclick="app.togglePassword(this, 'password')" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; user-select: none;">👁️</span>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Confirm Password</label>
                            <div style="position: relative;">
                                <input type="password" id="confirm_password" class="form-input" placeholder="••••••••" required minlength="8" style="padding-right: 40px; width: 100%; box-sizing: border-box;">
                                <span onclick="app.togglePassword(this, 'confirm_password')" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; user-select: none;">👁️</span>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%">Register</button>
                    </form>
                    <p class="text-center mt-4" style="font-size: 14px">
                        Already have an account? <a href="#" onclick="app.navigate('login')">Login</a>
                    </p>
                </div>
            </div>
        `,

        dashboard: (user, history) => `
            <div class="dashboard-header mt-4 mb-4">
                <h1>Hello, ${(user.full_name || 'User').split(' ')[0]} 👋</h1>
                <p style="color: var(--secondary)">How are you feeling today?</p>
            </div>
            
            <div class="card glass-card mb-4" style="background: var(--grad-primary); color: white; padding: 40px; text-align: center;">
                <h3 class="mb-4">Check your health status now</h3>
                <button class="btn" style="background: white; color: var(--primary)" onclick="app.navigate('assessment')">Start Assessment</button>
            </div>

            <div class="section-title mb-4" style="display: flex; justify-content: space-between; align-items: center;">
                <h3>Recent History</h3>
                <a href="#" onclick="app.navigate('history')" style="color: var(--primary); font-weight: 600; text-decoration: none;">View All</a>
            </div>

            <div class="history-list">
                ${history.length > 0 ? history.slice(0, 3).map((item, index) => `
                    <div class="card mb-4" style="display: flex; justify-content: space-between; align-items: center; cursor: pointer;" onclick="app.showRecommendations(${index}, 'dashboard')">
                        <div>
                            <p style="color: var(--secondary); font-size: 12px">${new Date(item.created_at).toLocaleDateString()}</p>
                            <p><strong>Risk Level: ${item.risk_level}</strong></p>
                        </div>
                        <span style="color: ${item.risk_level === 'Low' ? 'var(--success)' : (item.risk_level === 'Medium' ? 'var(--warning)' : 'var(--danger)')}; font-weight: bold;">
                            ●
                        </span>
                    </div>
                `).join('') : '<p class="text-center">No assessments yet.</p>'}
            </div>
        `,

        assessment: (step, data) => {
            const steps = [
                'Personal', 'Physical', 'Dietary', 'Lifestyle', 'Symptoms', 'Medical'
            ];
            return `
                <div class="assessment-container mt-4">
                    <div class="steps-indicator mb-4" style="display: flex; justify-content: space-between; position: relative;">
                        ${steps.map((s, i) => `
                            <div style="text-align: center; flex: 1; z-index: 1;">
                                <div style="width: 32px; height: 32px; border-radius: 50%; background: ${i <= step ? 'var(--primary)' : '#e2e8f0'}; color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto 8px; font-weight: bold;">
                                    ${i + 1}
                                </div>
                                <span style="font-size: 12px; color: ${i <= step ? 'var(--primary)' : 'var(--secondary)'}">${s}</span>
                            </div >
    `).join('')}
                        <div style="position: absolute; top: 16px; left: 0; right: 0; height: 2px; background: #e2e8f0; z-index: 0;"></div>
                    </div>

                    <div class="card">
                        <form id="assessment-form">
                            ${ui.assessmentSteps[step](data)}
                            <div class="mt-4" style="display: flex; justify-content: space-between;">
                                <button type="button" class="btn btn-outline" ${step === 0 ? 'disabled' : ''} onclick="app.prevStep()">Back</button>
                                <button type="submit" class="btn btn-primary">${step === 5 ? 'Submit' : 'Next'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            `;
        },
        result: (result, data) => {
            const recs = ui.getRecommendations(data);
            return `
            <div class="result-container mt-4">
                <div class="card glass-card fade-in" style="padding: 48px; text-align: center;">
                    <h2 class="mb-4">Assessment Result</h2>
                    <div class="risk-badge mb-4" style="display: inline-block; padding: 12px 24px; border-radius: 99px; background: ${result.risk_level === 'Low' ? '#ecfdf5' : (result.risk_level === 'Medium' ? '#fffbeb' : '#fef2f2')}; color: ${result.risk_level === 'Low' ? '#059669' : (result.risk_level === 'Medium' ? '#d97706' : '#dc2626')}; font-weight: bold; border: 2px solid currentColor;">
                        ${result.risk_level.toUpperCase()} RISK
                    </div>
                    <p class="mb-4" style="font-size: 18px; color: var(--secondary)">${result.risk_message}</p>
                </div>
                
                <h3 class="mb-4 mt-4">Your Personalised Plan</h3>
                ${recs.map(rec => `
                    <div class="card mb-3">
                        <h4 style="color: var(--primary); margin-bottom: 8px;">${rec.title}</h4>
                        <p style="color: var(--secondary); font-size: 14px;">${rec.description}</p>
                    </div>
                `).join('')}
                
                <div class="mt-4 no-print text-center" style="display: flex; gap: 12px; justify-content: center;">
                    <button class="btn btn-primary no-print" onclick="window.print()">Download Report</button>
                    <button class="btn btn-outline no-print" onclick="app.navigate('dashboard')">Back to Dashboard</button>
                </div>
            </div>
        `;
        },
        forgotPassword: () => `
            <div class="auth-wrapper">
                <div class="card auth-card">
                    <h2 class="text-center mb-4">Reset Password</h2>
                    <p class="mb-4 text-center" style="font-size: 14px; color: var(--secondary)">
                        Enter your email address and we'll send you instructions to reset your password.
                    </p>
                    <form id="forgot-password-form">
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" id="forgot-email" class="form-input" placeholder="name@example.com" required>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%">Send Reset Code</button>
                    </form>
                    <p class="text-center mt-4" style="font-size: 14px">
                        Remembered your password? <a href="#" onclick="app.navigate('login')">Login</a>
                    </p>
                </div>
            </div>
        `,
        resetPassword: (email) => `
            <div class="auth-wrapper">
                <div class="card auth-card">
                    <h2 class="text-center mb-4">Set New Password</h2>
                    <p class="mb-4 text-center" style="font-size: 14px; color: var(--secondary)">
                        Setting new password for <strong>${email}</strong>
                    </p>
                    <form id="reset-password-form">
                        <input type="hidden" id="reset-email" value="${email}">
                        <div class="form-group">
                            <label>Reset Code (6-digit)</label>
                            <input type="text" id="otp-code" class="form-input" placeholder="000000" required maxlength="6" pattern="[0-9]{6}" title="Please enter the 6-digit code sent to your email">
                        </div>
                        <div class="form-group">
                            <label>New Password</label>
                            <div style="position: relative;">
                                <input type="password" id="new-password" class="form-input" placeholder="••••••••" required minlength="8" style="padding-right: 40px; width: 100%; box-sizing: border-box;">
                                <span onclick="app.togglePassword(this, 'new-password')" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; user-select: none;">👁️</span>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Confirm Password</label>
                            <div style="position: relative;">
                                <input type="password" id="confirm-password" class="form-input" placeholder="••••••••" required minlength="8" style="padding-right: 40px; width: 100%; box-sizing: border-box;">
                                <span onclick="app.togglePassword(this, 'confirm-password')" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; user-select: none;">👁️</span>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%">Reset Password</button>
                    </form>
                </div>
            </div>
        `,
        profile: (user) => `
            <div class="profile-container mt-4">
                <div class="section-title mb-4">
                    <h2>My Profile</h2>
                </div>
                <div class="card fade-in">
                    <div class="profile-header mb-4" style="display: flex; align-items: center; gap: 20px;">
                        <div style="width: 64px; height: 64px; border-radius: 50%; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold;">
                            ${(user.full_name || 'U')[0].toUpperCase()}
                        </div>
                        <div>
                            <h3 style="margin: 0">${user.full_name}</h3>
                            <p style="color: var(--secondary); margin: 0">${user.email}</p>
                        </div>
                    </div>
                    
                    <div class="profile-details">
                        <div class="mb-4">
                            <label style="display: block; font-size: 12px; color: var(--secondary); text-transform: uppercase; letter-spacing: 0.5px;">Full Name</label>
                            <p style="font-weight: 500;">${user.full_name}</p>
                        </div>
                        <div class="mb-4">
                            <label style="display: block; font-size: 12px; color: var(--secondary); text-transform: uppercase; letter-spacing: 0.5px;">Email Address</label>
                            <p style="font-weight: 500;">${user.email}</p>
                        </div>
                        <div class="mb-4">
                            <label style="display: block; font-size: 12px; color: var(--secondary); text-transform: uppercase; letter-spacing: 0.5px;">Phone Number</label>
                            <p style="font-weight: 500;">${user.phone_number || 'Not provided'}</p>
                        </div>
                    </div>
                    
                    <div class="mt-4" style="display: flex; gap: 12px;">
                        <button class="btn btn-primary" onclick="app.navigate('edit-profile')">Edit Profile</button>
                        <button class="btn btn-outline" onclick="app.logout()">Logout</button>
                    </div>
                </div>
            </div>
        `,
        editProfile: (user) => `
            <div class="profile-container mt-4">
                <div class="section-title mb-4">
                    <h2>Edit Profile</h2>
                </div>
                <div class="card fade-in">
                    <form id="edit-profile-form">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" id="edit-full-name" class="form-input" value="${user.full_name}" required>
                        </div>
                        <div class="form-group">
                            <label>Phone Number</label>
                            <input type="tel" id="edit-phone" class="form-input" value="${user.phone_number || ''}" placeholder="+1 (555) 000-0000">
                        </div>
                        <div class="mt-4" style="display: flex; gap: 12px;">
                            <button type="submit" class="btn btn-primary">Save Changes</button>
                            <button type="button" class="btn btn-outline" onclick="app.navigate('profile')">Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        `,
        settings: (user) => `
            <div class="settings-container mt-4">
                <div class="section-title mb-4">
                    <h2>Settings</h2>
                </div>
                
                <div class="card fade-in mb-4">
                    <h3 class="mb-3" style="font-size: 14px; color: var(--secondary); text-transform: uppercase;">App Settings</h3>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border);">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <span style="font-size: 20px;">🔔</span>
                            <span style="font-weight: 500;">Notifications</span>
                        </div>
                        <label class="switch">
                            <input type="checkbox" id="web-notifications" onchange="app.toggleNotifications()">
                            <span class="slider round"></span>
                        </label>
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border);">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <span style="font-size: 20px;">🌙</span>
                            <span style="font-weight: 500;">Dark Mode</span>
                        </div>
                        <label class="switch">
                            <input type="checkbox" id="web-dark-mode" ${localStorage.getItem('theme') === 'dark' ? 'checked' : ''} onchange="app.toggleDarkMode()">
                            <span class="slider round"></span>
                        </label>
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border); cursor: pointer;" onclick="alert('Privacy policies are up to date.')">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <span style="font-size: 20px;">🛡️</span>
                            <span style="font-weight: 500;">Privacy & Security</span>
                        </div>
                        <span style="color: var(--secondary); font-size: 20px;">›</span>
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; cursor: pointer;" onclick="app.navigate('change-password')">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <span style="font-size: 20px;">🔑</span>
                            <span style="font-weight: 500;">Change Password</span>
                        </div>
                        <span style="color: var(--secondary); font-size: 20px;">›</span>
                    </div>
                </div>

                <div class="card fade-in mb-4">
                    <h3 class="mb-3" style="font-size: 14px; color: var(--secondary); text-transform: uppercase;">Support</h3>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border); cursor: pointer;" onclick="alert('Contact support at support@riskstrat.com')">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <span style="font-size: 20px;">❓</span>
                            <span style="font-weight: 500;">Help & Support</span>
                        </div>
                        <span style="color: var(--secondary); font-size: 20px;">›</span>
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; cursor: pointer;" onclick="app.logout()">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <span style="color: var(--danger); font-size: 20px;">🚪</span>
                            <span style="font-weight: 500; color: var(--danger)">Logout</span>
                        </div>
                    </div>
                </div>
            </div>
        `,
        changePassword: () => `
            <div class="auth-wrapper mt-4">
                <div class="card auth-card fade-in" style="margin: 0 auto;">
                    <h2 class="text-center mb-4">Change Password</h2>
                    <form id="change-password-form">
                        <div class="form-group">
                            <label>Current Password</label>
                            <input type="password" id="old_password" class="form-input" required>
                        </div>
                        <div class="form-group">
                            <label>New Password</label>
                            <input type="password" id="new_password" class="form-input" required minlength="8">
                        </div>
                        <div class="form-group">
                            <label>Confirm New Password</label>
                            <input type="password" id="confirm_new_password" class="form-input" required minlength="8">
                        </div>
                        <div class="mt-4" style="display: flex; gap: 12px;">
                            <button type="submit" class="btn btn-primary" style="flex: 1;">Update</button>
                            <button type="button" class="btn btn-outline" style="flex: 1;" onclick="app.navigate('settings')">Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        `
    },

    assessmentSteps: [
        (data) => `
            <h3 class="mb-4">Personal Details</h3>
            <div class="form-group">
                <label>Age</label>
                <input type="number" id="age" class="form-input" value="${data.age || ''}" required>
            </div>
            <div class="form-group">
                <label>Gender</label>
                <select id="gender" class="form-input" required>
                    <option value="">Select Gender</option>
                    <option value="Male" ${data.gender === 'Male' ? 'selected' : ''}>Male</option>
                    <option value="Female" ${data.gender === 'Female' ? 'selected' : ''}>Female</option>
                    <option value="Other" ${data.gender === 'Other' ? 'selected' : ''}>Other</option>
                </select>
            </div>
            <div class="form-group">
                <label>Region</label>
                <input type="text" id="region" class="form-input" placeholder="e.g. Urban, Rural" value="${data.region || ''}" required>
            </div>
        `,
        (data) => `
            <h3 class="mb-4">Physical Parameters</h3>
            <div class="form-group">
                <label>Height (cm)</label>
                <input type="number" id="height" class="form-input" value="${data.height || ''}" oninput="app.calculateBMI()" required>
            </div>
            <div class="form-group">
                <label>Weight (kg)</label>
                <input type="number" id="weight" class="form-input" value="${data.weight || ''}" oninput="app.calculateBMI()" required>
            </div>
            <div class="card mb-4" style="background: var(--bg-card); border: 1px solid var(--border); padding: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 600; color: var(--secondary)">Calculated BMI</span>
                    <span id="bmi-display" style="font-size: 24px; font-weight: 700; color: var(--primary)">${data.bmi || '--'}</span>
                    <input type="hidden" id="bmi" value="${data.bmi || ''}">
                </div>
            </div>
        `,
        (data) => `
            <h3 class="mb-4">Dietary Habits</h3>
            <div class="form-group">
                <label>Fruit & Vegetable Intake</label>
                <select id="fruit_veg_intake" class="form-input" required>
                    <option value="Low" ${data.fruit_veg_intake === 'Low' ? 'selected' : ''}>Low</option>
                    <option value="Medium" ${data.fruit_veg_intake === 'Medium' ? 'selected' : ''}>Medium</option>
                    <option value="High" ${data.fruit_veg_intake === 'High' ? 'selected' : ''}>High</option>
                </select>
            </div>
            <div class="form-group">
                <label>Processed Food Intake</label>
                <select id="processed_food_intake" class="form-input" required>
                    <option value="Low" ${data.processed_food_intake === 'Low' ? 'selected' : ''}>Low</option>
                    <option value="Medium" ${data.processed_food_intake === 'Medium' ? 'selected' : ''}>Medium</option>
                    <option value="High" ${data.processed_food_intake === 'High' ? 'selected' : ''}>High</option>
                </select>
            </div>
        `,
        (data) => `
            <h3 class="mb-4">Lifestyle Habits</h3>
            <div class="form-group">
                <label>Physical Activity Level</label>
                <select id="physical_activity_level" class="form-input" required>
                    <option value="Sedentary" ${data.physical_activity_level === 'Sedentary' ? 'selected' : ''}>Sedentary</option>
                    <option value="Active" ${data.physical_activity_level === 'Active' ? 'selected' : ''}>Active</option>
                    <option value="Very Active" ${data.physical_activity_level === 'Very Active' ? 'selected' : ''}>Very Active</option>
                </select>
            </div>
            <div class="form-group">
                <label>Average Sleep Time (hr)</label>
                <input type="number" id="average_sleep_time" class="form-input" value="${data.average_sleep_time || ''}" required>
            </div>
            <div class="form-group">
                <label>Smoking Habit</label>
                <select id="smoking_habit" class="form-input" required>
                    <option value="Never" ${data.smoking_habit === 'Never' ? 'selected' : ''}>Never</option>
                    <option value="Ex-smoker" ${data.smoking_habit === 'Ex-smoker' ? 'selected' : ''}>Ex-smoker</option>
                    <option value="Current smoker" ${data.smoking_habit === 'Current smoker' ? 'selected' : ''}>Current smoker</option>
                </select>
            </div>
        `,
        (data) => `
            <h3 class="mb-4">Symptoms Checklist</h3>
            <p class="mb-4" style="font-size: 14px; color: var(--secondary)">Tap a category to expand and select your symptoms.</p>
            <div id="symptoms-list" class="mb-4">
                ${ui.renderCategories(ui.categories.symptoms, data.symptoms)}
            </div>
            <input type="hidden" id="symptoms" value="${data.symptoms || ''}">
        `,
        (data) => `
            <h3 class="mb-4">Medical History</h3>
            <p class="mb-4" style="font-size: 14px; color: var(--secondary)">Select all that apply from medical history categories.</p>
            <div id="medical-list" class="mb-4">
                ${ui.renderCategories(ui.categories.medical, data.medical_history)}
            </div>
            <input type="hidden" id="medical_history" value="${data.medical_history || ''}">
        `
    ],

    getRecommendations(data) {
        const list = [];
        const bmi = parseFloat(data.bmi) || 0;
        const sleep = parseFloat((data.average_sleep_time || '').replace(/[^0-9.]/g, '')) || 0;

        if (bmi > 25) {
            list.push({ title: "Weight Management", description: "Your BMI indicates you are overweight. Consider a balanced diet and regular cardio exercise like walking or swimming for 30 mins daily." });
        } else if (bmi < 18.5 && bmi > 0) {
            list.push({ title: "Healthy Weight Gain", description: "Your BMI indicates you are underweight. Consult a nutritionist for a healthy caloric surplus plan." });
        }

        if (sleep < 7 && sleep > 0) {
            list.push({ title: "Improve Sleep Quality", description: "You are getting less than 7 hours of sleep. Aim for 7-9 hours to improve heart health and immunity." });
        }

        if (data.fruit_veg_intake === 'Rarely' || data.fruit_veg_intake === 'Low') {
            list.push({ title: "Eat More Greens", description: "Incorporating more fruits and vegetables can lower blood pressure and reduce risk of heart disease." });
        }

        const smoking = (data.smoking_habit || '').toLowerCase();
        if (smoking === 'yes' || smoking === 'current smoker') {
            list.push({ title: "Quit Smoking", description: "Smoking significantly increases cancer risk. Seek professional help or support groups for cessation." });
        }

        const alcohol = (data.alcohol_consumption || '').toLowerCase();
        if (alcohol === 'yes' || alcohol === 'high' || alcohol === 'regular') {
            list.push({ title: "Limit Alcohol", description: "Frequent alcohol consumption affects liver function. Try to limit intake to occasional social settings." });
        }

        const symptomsStr = (data.symptoms || '') + ',' + (data.medical_history || '');
        const hasLung = ["Coughing Problem", "Wheezing", "Chest Pain", "Difficulty in Breathing", "Lung Cancer", "Pneumonia"].some(s => symptomsStr.includes(s));
        if (hasLung) {
            list.push({ title: "Respiratory Check", description: "You reported respiratory symptoms. Please consult a Pulmonologist." });
        }

        const hasStomach = ["Ulcers", "Irritable Bowel", "Constipation", "Loose Stool"].some(s => symptomsStr.includes(s));
        if (hasStomach) {
            list.push({ title: "Digestive Health", description: "You reported stomach issues. Consider seeing a Gastroenterologist and staying hydrated." });
        }

        if (list.length === 0) {
            list.push({ title: "Keep it Up!", description: "Your lifestyle choices look great. Continue maintaining your healthy routine." });
        }

        return list;
    }
};
