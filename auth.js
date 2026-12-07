/* ==========================================================================
   GAME ZONE - AUTHENTICATION FORM VALIDATION (auth.js)
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. PASSWORD VISIBILITY TOGGLES
       ---------------------------------------------------------------------- */
    function initPasswordToggles() {
        const toggles = document.querySelectorAll('.toggle-password');
        toggles.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const targetId = btn.getAttribute('data-target');
                const input = document.getElementById(targetId);
                if (!input) return;

                const isPassword = input.type === 'password';
                input.type = isPassword ? 'text' : 'password';
                btn.textContent = isPassword ? '🙈' : '👁️';
                btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
            });
        });
    }

    /* ----------------------------------------------------------------------
       3. VALIDATION HELPERS
       ---------------------------------------------------------------------- */
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;
    const NAME_REGEX = /^[a-zA-Z\s'-]{2,50}$/;

    function setFieldState(group, isValid, message) {
        if (!group) return;
        const errorEl = group.querySelector('.field-error');
        group.classList.remove('is-invalid', 'is-valid', 'shake-field');

        if (isValid) {
            group.classList.add('is-valid');
            if (errorEl) errorEl.textContent = '';
        } else {
            group.classList.add('is-invalid');
            // Reflow to replay shake animation reliably
            void group.offsetWidth;
            group.classList.add('shake-field');
            if (errorEl) errorEl.textContent = '⚠ ' + message;
        }
    }

    function showBanner(banner, type, htmlContent) {
        if (!banner) return;
        banner.classList.remove('show-success', 'show-error');
        banner.innerHTML = htmlContent;
        void banner.offsetWidth;
        banner.classList.add(type === 'success' ? 'show-success' : 'show-error');
    }

    /* ----------------------------------------------------------------------
       4. LOGIN FORM VALIDATION
       ---------------------------------------------------------------------- */
    function initLoginForm() {
        const form = document.getElementById('login-form');
        if (!form) return;

        const userInput = document.getElementById('login-user');
        const passInput = document.getElementById('login-pass');
        const banner = document.getElementById('login-status');

        function validateLoginUser() {
            const val = userInput.value.trim();
            const group = userInput.closest('.form-group');
            if (!val) {
                setFieldState(group, false, 'Please enter your username or email.');
                return false;
            }
            if (val.includes('@')) {
                if (!EMAIL_REGEX.test(val)) {
                    setFieldState(group, false, 'Please enter a valid email address.');
                    return false;
                }
            } else if (val.length < 3) {
                setFieldState(group, false, 'Username must be at least 3 characters.');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validateLoginPass() {
            const val = passInput.value;
            const group = passInput.closest('.form-group');
            if (!val) {
                setFieldState(group, false, 'Please enter your password.');
                return false;
            }
            if (val.length < 6) {
                setFieldState(group, false, 'Password must be at least 6 characters.');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        userInput.addEventListener('blur', validateLoginUser);
        userInput.addEventListener('input', function () {
            if (userInput.closest('.form-group').classList.contains('is-invalid')) {
                validateLoginUser();
            }
        });

        passInput.addEventListener('blur', validateLoginPass);
        passInput.addEventListener('input', function () {
            if (passInput.closest('.form-group').classList.contains('is-invalid')) {
                validateLoginPass();
            }
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const validUser = validateLoginUser();
            const validPass = validateLoginPass();

            if (!validUser || !validPass) {
                showBanner(banner, 'error', '<span>⚠ Please fix the highlighted fields before logging in.</span>');
                const firstInvalid = form.querySelector('.is-invalid input');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            const gamerName = userInput.value.trim().split('@')[0];
            showBanner(
                banner,
                'success',
                '<span>✔ Access Granted! Welcome back, <strong>' + escapeHtml(gamerName) + '</strong>.</span>' +
                '<a class="banner-action" href="home.html">Enter Arena →</a>'
            );
        });
    }

    /* ----------------------------------------------------------------------
       5. REGISTRATION FORM VALIDATION + LIVE PASSWORD STRENGTH
       ---------------------------------------------------------------------- */
    function initRegisterForm() {
        const form = document.getElementById('register-form');
        if (!form) return;

        const fullname = document.getElementById('reg-fullname');
        const username = document.getElementById('reg-username');
        const email = document.getElementById('reg-email');
        const mobile = document.getElementById('reg-mobile');
        const password = document.getElementById('reg-password');
        const confirmPass = document.getElementById('reg-confirm');
        const dob = document.getElementById('reg-dob');
        const category = document.getElementById('reg-category');
        const terms = document.getElementById('reg-terms');
        const banner = document.getElementById('register-status');
        const strengthBars = document.querySelectorAll('#strength-bars .strength-bar');
        const strengthText = document.getElementById('strength-text');

        function updateStrength(val) {
            let score = 0;
            if (val.length >= 8) score++;
            if (/[A-Z]/.test(val)) score++;
            if (/[a-z]/.test(val) && /[0-9]/.test(val)) score++;
            if (/[^A-Za-z0-9]/.test(val) || val.length >= 12) score++;

            const palette = [
                { color: '#ff3b6b', label: 'Weak' },
                { color: '#ffaa00', label: 'Fair' },
                { color: '#00ffff', label: 'Strong' },
                { color: '#00ff88', label: 'Cyber Secure' }
            ];

            strengthBars.forEach(function (bar, idx) {
                if (val.length > 0 && idx < score) {
                    const level = palette[Math.max(0, score - 1)];
                    bar.style.backgroundColor = level.color;
                    bar.style.boxShadow = '0 0 8px ' + level.color;
                } else {
                    bar.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                    bar.style.boxShadow = 'none';
                }
            });

            if (!val) {
                strengthText.textContent = 'Enter password';
                strengthText.style.color = '';
            } else {
                const level = palette[Math.max(0, score - 1)];
                strengthText.textContent = level.label;
                strengthText.style.color = level.color;
            }
        }

        function validateFullname() {
            const val = fullname.value.trim();
            const group = fullname.closest('.form-group');
            if (!val) {
                setFieldState(group, false, 'Full name is required.');
                return false;
            }
            if (!NAME_REGEX.test(val)) {
                setFieldState(group, false, 'Enter 2–50 letters only (spaces, hyphens, apostrophes allowed).');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validateUsername() {
            const val = username.value.trim();
            const group = username.closest('.form-group');
            if (!val) {
                setFieldState(group, false, 'Gamer tag / username is required.');
                return false;
            }
            if (!USERNAME_REGEX.test(val)) {
                setFieldState(group, false, 'Use 3–20 characters: letters, numbers, or underscores only.');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validateEmail() {
            const val = email.value.trim();
            const group = email.closest('.form-group');
            if (!val) {
                setFieldState(group, false, 'Email address is required.');
                return false;
            }
            if (!EMAIL_REGEX.test(val)) {
                setFieldState(group, false, 'Please enter a valid email address (e.g. alex@example.com).');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validateMobile() {
            if (!mobile) return true;
            const raw = mobile.value.trim();
            const digits = raw.replace(/[\s\-().+]/g, '');
            const group = mobile.closest('.form-group');
            if (!raw) {
                setFieldState(group, false, 'Mobile number is required.');
                return false;
            }
            if (!/^[0-9]{10,15}$/.test(digits)) {
                setFieldState(group, false, 'Enter a valid mobile number (10–15 digits).');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validatePassword() {
            const val = password.value;
            const group = password.closest('.form-group');
            updateStrength(val);

            if (!val) {
                setFieldState(group, false, 'Password is required.');
                return false;
            }
            if (val.length < 8) {
                setFieldState(group, false, 'Password must be at least 8 characters long.');
                return false;
            }
            if (!/[A-Z]/.test(val) || !/[a-z]/.test(val) || !/[0-9]/.test(val)) {
                setFieldState(group, false, 'Include uppercase, lowercase, and at least one number.');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validateConfirm() {
            const val = confirmPass.value;
            const group = confirmPass.closest('.form-group');
            if (!val) {
                setFieldState(group, false, 'Please confirm your password.');
                return false;
            }
            if (val !== password.value) {
                setFieldState(group, false, 'Passwords do not match.');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validateDob() {
            const val = dob.value;
            const group = dob.closest('.form-group');
            if (!val) {
                setFieldState(group, false, 'Date of birth is required.');
                return false;
            }
            const birthDate = new Date(val + 'T00:00:00');
            const today = new Date();
            if (isNaN(birthDate.getTime()) || birthDate > today) {
                setFieldState(group, false, 'Date of birth cannot be in the future.');
                return false;
            }
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            if (age < 13) {
                setFieldState(group, false, 'You must be at least 13 years old to register.');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validateCategory() {
            const group = category.closest('.form-group');
            if (!category.value) {
                setFieldState(group, false, 'Please select your favorite game category.');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validateGender() {
            const checked = form.querySelector('input[name="gender"]:checked');
            const group = form.querySelector('.radio-group').closest('.form-group');
            if (!checked) {
                setFieldState(group, false, 'Please select a gender option.');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        function validateTerms() {
            const group = terms.closest('.form-group');
            if (!terms.checked) {
                setFieldState(group, false, 'You must agree to the Terms and Conditions.');
                return false;
            }
            setFieldState(group, true, '');
            return true;
        }

        // Live field validation hooks
        fullname.addEventListener('blur', validateFullname);
        username.addEventListener('blur', validateUsername);
        email.addEventListener('blur', validateEmail);
        if (mobile) {
            mobile.addEventListener('blur', validateMobile);
            mobile.addEventListener('input', function () {
                if (mobile.closest('.form-group').classList.contains('is-invalid')) {
                    validateMobile();
                }
            });
        }
        password.addEventListener('input', function () {
            updateStrength(password.value);
            if (password.closest('.form-group').classList.contains('is-invalid')) {
                validatePassword();
            }
            if (confirmPass.value) {
                validateConfirm();
            }
        });
        password.addEventListener('blur', validatePassword);
        confirmPass.addEventListener('input', function () {
            if (confirmPass.value || confirmPass.closest('.form-group').classList.contains('is-invalid')) {
                validateConfirm();
            }
        });
        dob.addEventListener('change', validateDob);
        category.addEventListener('change', validateCategory);
        form.querySelectorAll('input[name="gender"]').forEach(function (radio) {
            radio.addEventListener('change', validateGender);
        });
        terms.addEventListener('change', validateTerms);

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const checks = [
                validateFullname(),
                validateUsername(),
                validateEmail(),
                validateMobile(),
                validatePassword(),
                validateConfirm(),
                validateDob(),
                validateCategory(),
                validateGender(),
                validateTerms()
            ];

            if (checks.includes(false)) {
                showBanner(banner, 'error', '<span>⚠ Please complete all highlighted fields accurately.</span>');
                const firstInvalid = form.querySelector('.is-invalid input, .is-invalid select');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            showBanner(
                banner,
                'success',
                '<span>🎉 Registration Complete! Welcome to GAME ZONE, <strong>' + escapeHtml(username.value.trim()) + '</strong>.</span>' +
                '<a class="banner-action" href="login.html">Proceed to Login →</a>'
            );
        });
    }

    function escapeHtml(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    document.addEventListener('DOMContentLoaded', function () {
        initPasswordToggles();
        initLoginForm();
        initRegisterForm();
    });
})();
