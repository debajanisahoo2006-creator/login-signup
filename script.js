document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');

    // --- Utility Functions ---
    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    };

    const setError = (id, message) => {
        document.getElementById(id).innerText = message;
    };

    const clearErrors = (errorIds) => {
        errorIds.forEach(id => document.getElementById(id).innerText = "");
    };

    // --- SIGNUP LOGIC ---
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            clearErrors(['nameError', 'emailError', 'passError', 'confirmPassError']);
            let isValid = true;

            if (name.length < 3) {
                setError('nameError', 'Name must be at least 3 characters.');
                isValid = false;
            }
            if (!validateEmail(email)) {
                setError('emailError', 'Please enter a valid email format.');
                isValid = false;
            }
            if (password.length < 6) {
                setError('passError', 'Password must be at least 6 characters.');
                isValid = false;
            }
            if (password !== confirmPassword) {
                setError('confirmPassError', 'Passwords do not match.');
                isValid = false;
            }

            if (isValid) {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                
                // Check if email already exists
                if (users.some(user => user.email === email)) {
                    setError('emailError', 'Email is already registered.');
                    return;
                }

                const newUser = { name, email, password };
                users.push(newUser);
                localStorage.setItem('users', JSON.stringify(users));

                alert('Signup successful! Redirecting to login...');
                window.location.href = 'login.html';
            }
        });
    }

    // --- LOGIN LOGIC ---
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            const statusDiv = document.getElementById('loginStatus');

            clearErrors(['lEmailError', 'lPassError']);
            statusDiv.innerHTML = "";

            let isValid = true;
            if (!email) {
                setError('lEmailError', 'Email is required.');
                isValid = false;
            }
            if (!password) {
                setError('lPassError', 'Password is required.');
                isValid = false;
            }

            if (isValid) {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => u.email === email && u.password === password);

                if (user) {
                    statusDiv.innerHTML = `<p class="success-msg">Welcome back, ${user.name}!</p>`;
                    // In a real app, you'd redirect to a dashboard here
                } else {
                    statusDiv.innerHTML = `<p class="error-message" style="text-align:center">Invalid email or password.</p>`;
                }
            }
        });
    }
});