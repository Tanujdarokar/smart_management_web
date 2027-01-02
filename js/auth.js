import Storage from './storage.js';
import Utils from './utils.js';
import { downloadLocalBackup } from './backup.js';

const USERS_KEY = 'stm_users';
const DASHBOARD_URL = 'index.html#dashboard';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

document.addEventListener('DOMContentLoaded', initializeAuth);

function initializeAuth() {
    const shell = document.getElementById('authShell');
    const loginView = document.getElementById('loginView');
    const registerView = document.getElementById('registerView');
    const tabs = [...document.querySelectorAll('[data-auth-mode]')];
    const notice = document.getElementById('authNotice');
    const success = document.getElementById('authSuccess');
    const noticeTimeout = { id: 0 };

    if (!shell || !loginView || !registerView || !notice || !success) return;

    const setMode = (mode, moveFocus = false) => {
        const registering = mode === 'register';
        shell.classList.toggle('is-register', registering);
        loginView.classList.toggle('is-active', !registering);
        registerView.classList.toggle('is-active', registering);
        loginView.setAttribute('aria-hidden', String(registering));
        registerView.setAttribute('aria-hidden', String(!registering));
        loginView.inert = registering;
        registerView.inert = !registering;
        document.querySelector('.login-showcase')?.setAttribute('aria-hidden', String(registering));
        document.querySelector('.register-showcase')?.setAttribute('aria-hidden', String(!registering));

        tabs.filter(tab => tab.classList.contains('auth-tab')).forEach(tab => {
            const active = tab.dataset.authMode === mode;
            tab.classList.toggle('is-active', active);
            tab.setAttribute('aria-selected', String(active));
        });

        if (moveFocus) {
            const target = registering ? document.getElementById('fullName') : document.getElementById('loginEmail');
            const activeView = registering ? registerView : loginView;
            activeView.scrollTop = 0;
            window.scrollTo({ top: 0, behavior: 'smooth' });
            window.setTimeout(() => target?.focus({ preventScroll: true }), 80);
        }
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', event => {
            event.preventDefault();
            setMode(tab.dataset.authMode, true);
        });
    });

    document.querySelectorAll('[data-toggle-password]').forEach(button => {
        button.addEventListener('click', () => {
            const input = document.getElementById(button.dataset.togglePassword);
            if (!input) return;
            const visible = input.type === 'password';
            input.type = visible ? 'text' : 'password';
            button.setAttribute('aria-pressed', String(visible));
            button.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
        });
    });

    document.querySelectorAll('[data-social]').forEach(button => {
        button.addEventListener('click', () => {
            showNotice(`${button.dataset.social} sign-in is not connected yet. Continue with your email instead.`);
        });
    });

    document.querySelector('[data-forgot-password]')?.addEventListener('click', () => {
        clearNotice();
        Utils.showForgotPasswordModal();
        document.getElementById('forgotEmail').value = document.getElementById('loginEmail').value;
    });

    document.getElementById('downloadBackupBtn')?.addEventListener('click', () => {
        try {
            downloadLocalBackup();
            showNotice('Your local workspace backup was downloaded. Passwords and sessions were excluded.');
        } catch (error) {
            console.error('Unable to create a local workspace backup.', error);
            showNotice('Could not create the backup. Check your browser storage and try again.', true);
        }
    });

    document.getElementById('confirmPassword')?.addEventListener('input', updatePasswordMatch);
    document.getElementById('registerPassword')?.addEventListener('input', updatePasswordMatch);
    document.getElementById('loginEmail')?.addEventListener('input', () => {
        if (EMAIL_PATTERN.test(Storage.normalizeEmail(document.getElementById('loginEmail').value))) clearFieldError('loginEmail');
    });
    document.getElementById('loginPassword')?.addEventListener('input', () => {
        if (document.getElementById('loginPassword').value) clearFieldError('loginPassword');
    });
    document.getElementById('fullName')?.addEventListener('input', () => {
        if (document.getElementById('fullName').value.trim()) clearFieldError('fullName');
    });
    document.getElementById('registerEmail')?.addEventListener('input', () => {
        if (EMAIL_PATTERN.test(Storage.normalizeEmail(document.getElementById('registerEmail').value))) clearFieldError('registerEmail');
    });
    document.getElementById('registerPassword')?.addEventListener('input', () => {
        if (document.getElementById('registerPassword').value.length >= 6) clearFieldError('registerPassword');
    });
    document.getElementById('primaryRole')?.addEventListener('change', () => clearFieldError('primaryRole'));
    document.getElementById('agreeTerms')?.addEventListener('change', () => clearFieldError('agreeTerms'));

    document.getElementById('loginForm')?.addEventListener('submit', async event => {
        event.preventDefault();
        clearFormErrors('login');
        clearNotice();

        const emailInput = document.getElementById('loginEmail');
        const passwordInput = document.getElementById('loginPassword');
        const email = Storage.normalizeEmail(emailInput.value);
        const password = passwordInput.value;
        let valid = true;

        if (!EMAIL_PATTERN.test(email)) {
            setFieldError('loginEmail', 'Enter a valid email address.');
            valid = false;
        }
        if (!password) {
            setFieldError('loginPassword', 'Enter your password.');
            valid = false;
        }
        if (!valid) {
            (document.querySelector('#loginView [aria-invalid="true"]'))?.focus();
            return;
        }

        await withBusyButton(event.currentTarget, async () => {
            try {
                const passwordHash = await Utils.hashPassword(password);
                const stmUsers = readStmUsers();
                const account = stmUsers.find(user => Storage.normalizeEmail(user.email) === email);
                const legacyUsers = Storage.getUsers();
                let user;

                if (account) {
                    const savedHash = account.passwordHash || account.password;
                    if (savedHash !== passwordHash) {
                        showFormError('loginFormError', 'Email or password is incorrect.');
                        return;
                    }
                    user = normalizeAccount(account);
                    syncLegacyAccount(legacyUsers, user, passwordHash);
                } else {
                    const legacyAccount = legacyUsers.find(item => Storage.normalizeEmail(item.email) === email);
                    if (!legacyAccount || !matchesLegacyPassword(legacyAccount.password, password, passwordHash)) {
                        showFormError('loginFormError', 'Email or password is incorrect.');
                        return;
                    }

                    user = normalizeAccount(legacyAccount);
                    const migrated = {
                        ...user,
                        passwordHash,
                        createdAt: legacyAccount.createdAt || new Date().toISOString()
                    };
                    writeStmUsers([...stmUsers, migrated]);
                    syncLegacyAccount(legacyUsers, user, passwordHash);
                }

                saveSession(user, document.getElementById('rememberMe').checked);
                showSuccess(`Welcome back, ${user.name}.`);
            } catch (error) {
                console.error('Unable to sign in.', error);
                showFormError('loginFormError', storageErrorMessage(error));
            }
        });
    });

    document.getElementById('registerForm')?.addEventListener('submit', async event => {
        event.preventDefault();
        clearFormErrors('register');
        clearNotice();

        const nameInput = document.getElementById('fullName');
        const emailInput = document.getElementById('registerEmail');
        const passwordInput = document.getElementById('registerPassword');
        const confirmInput = document.getElementById('confirmPassword');
        const roleInput = document.getElementById('primaryRole');
        const termsInput = document.getElementById('agreeTerms');
        const name = nameInput.value.trim();
        const email = Storage.normalizeEmail(emailInput.value);
        const password = passwordInput.value;
        const confirmation = confirmInput.value;
        let valid = true;

        if (!name) {
            setFieldError('fullName', 'Enter your name.');
            valid = false;
        }
        if (!EMAIL_PATTERN.test(email)) {
            setFieldError('registerEmail', 'Enter a valid email address.');
            valid = false;
        }
        if (password.length < 6) {
            setFieldError('registerPassword', 'Use at least 6 characters.');
            valid = false;
        }
        if (!confirmation || password !== confirmation) {
            setFieldError('confirmPassword', 'Passwords must match.');
            valid = false;
        }
        if (!roleInput.value) {
            setFieldError('primaryRole', 'Choose your primary role.');
            valid = false;
        }
        if (!termsInput.checked) {
            setFieldError('agreeTerms', 'Please accept the terms to continue.');
            valid = false;
        }
        if (!valid) {
            (document.querySelector('#registerView [aria-invalid="true"]'))?.focus();
            return;
        }

        await withBusyButton(event.currentTarget, async () => {
            try {
                const stmUsers = readStmUsers();
                const legacyUsers = Storage.getUsers();
                const duplicate = stmUsers.some(user => Storage.normalizeEmail(user.email) === email)
                    || legacyUsers.some(user => Storage.normalizeEmail(user.email) === email);
                if (duplicate) {
                    setFieldError('registerEmail', 'An account with this email already exists.');
                    emailInput.focus();
                    return;
                }

                const passwordHash = await Utils.hashPassword(password);
                const now = new Date().toISOString();
                const user = {
                    id: Utils.generateId(),
                    name,
                    email,
                    role: roleInput.value,
                    createdAt: now
                };
                const storedAccount = { ...user, passwordHash };

                writeStmUsers([...stmUsers, storedAccount]);
                Storage.set(Storage.KEYS.USERS, [
                    ...legacyUsers,
                    { ...user, password: passwordHash }
                ]);
                saveSession(user, true);
                showSuccess(`Your workspace is ready, ${user.name}.`);
            } catch (error) {
                console.error('Unable to create account.', error);
                showFormError('registerFormError', storageErrorMessage(error));
            }
        });
    });

    document.getElementById('guestLoginBtn')?.addEventListener('click', () => {
        try {
            const guest = Storage.getGuestUser();
            Storage.setCurrentUser(guest);
            localStorage.setItem(Storage.KEYS.SESSION, JSON.stringify({
                userId: guest.id,
                name: guest.name,
                email: guest.email,
                guest: true,
                authenticatedAt: new Date().toISOString(),
                rememberMe: false
            }));
            showSuccess('Your guest workspace is ready.');
        } catch (error) {
            console.error('Unable to open a guest workspace.', error);
            showNotice(storageErrorMessage(error), true);
        }
    });

    const mode = new URLSearchParams(window.location.search).get('mode');
    setMode(mode === 'register' ? 'register' : 'login');

    const currentUser = Storage.getCurrentUser();
    if (currentUser && !Storage.isGuestUser(currentUser)) {
        window.location.replace(DASHBOARD_URL);
    }

    function updatePasswordMatch() {
        const password = document.getElementById('registerPassword').value;
        const confirmation = document.getElementById('confirmPassword').value;
        const feedback = document.getElementById('confirmFeedback');
        const error = document.getElementById('confirmPasswordError');
        const field = document.getElementById('confirmPassword');

        feedback.classList.remove('is-match');
        error.textContent = '';
        field.removeAttribute('aria-invalid');
        if (!confirmation) {
            feedback.textContent = '';
        } else if (password === confirmation) {
            feedback.textContent = 'Passwords match.';
            feedback.classList.add('is-match');
        } else {
            feedback.textContent = '';
            error.textContent = 'Passwords do not match.';
            field.setAttribute('aria-invalid', 'true');
        }
    }

    function setFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const error = document.getElementById(`${fieldId}Error`);
        field?.setAttribute('aria-invalid', 'true');
        if (error) error.textContent = message;
    }

    function clearFieldError(fieldId) {
        document.getElementById(fieldId)?.removeAttribute('aria-invalid');
        const error = document.getElementById(`${fieldId}Error`);
        if (error) error.textContent = '';
    }

    function clearFormErrors(formName) {
        const form = document.getElementById(`${formName}Form`);
        form?.querySelectorAll('[aria-invalid="true"]').forEach(field => field.removeAttribute('aria-invalid'));
        form?.querySelectorAll('.field-error').forEach(error => { error.textContent = ''; });
        const formError = document.getElementById(`${formName}FormError`);
        if (formError) {
            formError.textContent = '';
            formError.hidden = true;
        }
        if (formName === 'register') {
            const feedback = document.getElementById('confirmFeedback');
            feedback.textContent = '';
            feedback.classList.remove('is-match');
        }
    }

    function showFormError(id, message) {
        const element = document.getElementById(id);
        element.textContent = message;
        element.hidden = false;
    }

    function showNotice(message, isError = false) {
        notice.textContent = message;
        notice.classList.toggle('is-error', isError);
        notice.hidden = false;
        window.clearTimeout(noticeTimeout.id);
        noticeTimeout.id = window.setTimeout(() => { notice.hidden = true; }, 5000);
    }

    function clearNotice() {
        window.clearTimeout(noticeTimeout.id);
        notice.hidden = true;
        notice.textContent = '';
        notice.classList.remove('is-error');
    }

    async function withBusyButton(form, action) {
        const button = form.querySelector('button[type="submit"]');
        const label = button.querySelector('span:first-child');
        const initialLabel = label.textContent;
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
        label.textContent = 'Please wait…';
        try {
            await action();
        } finally {
            button.disabled = false;
            button.removeAttribute('aria-busy');
            label.textContent = initialLabel;
        }
    }

    function showSuccess(message) {
        document.getElementById('successMessage').textContent = 'Taking you to your dashboard…';
        document.getElementById('successHeading').textContent = message;
        success.hidden = false;
        window.setTimeout(() => { window.location.assign(DASHBOARD_URL); }, 950);
    }
}

function readStmUsers() {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw === null) return [];
    const users = JSON.parse(raw);
    if (!Array.isArray(users)) throw new Error('Saved account data is invalid.');
    return users;
}

function writeStmUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function normalizeAccount(account) {
    return {
        id: account.id || Utils.generateId(),
        name: String(account.name || '').trim() || 'SmartTask User',
        email: Storage.normalizeEmail(account.email),
        role: account.role || 'Developer / SDE'
    };
}

function matchesLegacyPassword(savedPassword, password, passwordHash) {
    if (savedPassword === passwordHash || savedPassword === password) return true;
    try {
        return savedPassword === btoa(password);
    } catch {
        return false;
    }
}

function syncLegacyAccount(legacyUsers, user, passwordHash) {
    const index = legacyUsers.findIndex(account => Storage.normalizeEmail(account.email) === user.email);
    const compatible = { ...user, password: passwordHash };
    if (index === -1) {
        legacyUsers.push(compatible);
    } else {
        legacyUsers[index] = { ...legacyUsers[index], ...compatible };
    }
    Storage.set(Storage.KEYS.USERS, legacyUsers);
}

function saveSession(user, rememberMe) {
    const session = {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        authenticatedAt: new Date().toISOString(),
        rememberMe
    };
    localStorage.setItem(Storage.KEYS.SESSION, JSON.stringify(session));
    Storage.setCurrentUser({ ...user });
}

function storageErrorMessage(error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        return 'Browser storage is full. Free up space and try again.';
    }
    if (error instanceof SyntaxError) {
        return 'Saved account data could not be read. Please contact support.';
    }
    if (!window.crypto?.subtle) {
        return 'Secure password hashing is unavailable. Open SmartTask over HTTPS or localhost and try again.';
    }
    return 'Your account could not be saved. Check browser storage permissions and try again.';
}
