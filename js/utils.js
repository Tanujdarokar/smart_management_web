/**
 * SmartTask Manager - Utilities
 */

import Storage from './storage.js';

const ICON_IDS = new Set([
    'layers-3', 'layout-dashboard', 'kanban-square', 'briefcase-business', 'wallet-cards',
    'calendar-days', 'settings-2', 'sparkles', 'ellipsis', 'menu', 'search', 'calendar-clock',
    'bell', 'plus', 'arrow-up-right', 'check-check', 'send', 'circle-gauge', 'chevron-left',
    'chevron-right', 'save', 'credit-card', 'message-square', 'git-branch', 'x', 'house',
    'palette', 'repeat-2', 'landmark', 'receipt', 'repeat', 'trash-2', 'tag', 'pencil',
    'check', 'circle-check', 'circle-x', 'triangle-alert', 'info', 'package', 'clipboard-list',
    'folder-open', 'calendar-check', 'undo-2', 'upload', 'download', 'arrow-down-left', 'minus',
    'target', 'rocket', 'building-2', 'globe', 'map-pin', 'pin', 'bookmark', 'link', 'book-open',
    'laptop', 'shield', 'cloud', 'file-text', 'utensils', 'smartphone', 'lightbulb', 'plane',
    'shopping-bag', 'popcorn', 'pill', 'scale', 'star', 'zap', 'thumbs-up', 'smile', 'meh',
    'frown', 'bug', 'circle-dollar-sign', 'briefcase', 'car', 'graduation-cap', 'gem', 'wallet',
    'chart-no-axes-column-increasing', 'printer', 'file-spreadsheet', 'message-circle', 'mail', 'clock',
    'user-round', 'log-in', 'log-out', 'sun', 'moon', 'monitor'
]);

const LEGACY_ICON_NAMES = {
    '\u{1F3E0}': 'house',
    '\u{1F354}': 'utensils',
    '\u{1F4F1}': 'smartphone',
    '\u{1F4A1}': 'lightbulb',
    '\u{2708}': 'plane',
    '\u{1F6CD}': 'shopping-bag',
    '\u{1F3E2}': 'building-2',
    '\u{1F4CB}': 'clipboard-list',
    '\u{1F6E1}': 'shield',
    '\u{1F4BB}': 'laptop',
    '\u{1F4D1}': 'receipt',
    '\u{2601}': 'cloud',
    '\u{1F3A8}': 'palette',
    '\u{1F310}': 'globe',
    '\u{1F37F}': 'popcorn',
    '\u{1F48A}': 'pill',
    '\u{1F4E6}': 'package',
    '\u{1F3AF}': 'target',
    '\u{1F504}': 'repeat',
    '\u{1F3F7}': 'tag',
    '\u{1F4BC}': 'briefcase',
    '\u{1F697}': 'car',
    '\u{1F393}': 'graduation-cap',
    '\u{1F48E}': 'gem',
    '\u{1F4B3}': 'credit-card',
    '\u{1F4CA}': 'chart-no-axes-column-increasing',
    '\u{1F4C5}': 'calendar-days',
    '\u{1F4C4}': 'file-text',
    '\u{1F4C6}': 'calendar-days',
    '\u{1F4CC}': 'pin',
    '\u{1F4CD}': 'map-pin',
    '\u{2302}': 'house',
    '\u{2733}': 'sparkles',
    '\u{21BB}': 'repeat',
    '\u{1F517}': 'link',
    '\u{1F4DA}': 'book-open',
    '\u{1F4B0}': 'circle-dollar-sign',
    '\u{1F4AC}': 'message-circle',
    '\u{1F4E8}': 'mail',
    '\u{1F680}': 'rocket',
    '\u{1F41E}': 'bug',
    '\u{1F389}': 'sparkles',
    '\u{2728}': 'sparkles',
    '\u{1F31F}': 'star',
    '\u{26A1}': 'zap',
    '\u{1F6E0}': 'settings-2',
    '\u{1F4C8}': 'chart-no-axes-column-increasing',
    '\u{1F4E5}': 'download',
    '\u{1F4E4}': 'upload',
    '\u{1F4DD}': 'file-text',
    '\u{1F4C1}': 'folder-open',
    '\u{1F5D1}': 'trash-2',
    '\u{1F4C3}': 'file-text',
    '\u{1F50D}': 'search',
    '\u{1F514}': 'bell'
};

const Utils = {
    icon(name, className = '') {
        if (!ICON_IDS.has(name)) {
            throw new RangeError(`Unknown SmartTask icon: ${name}`);
        }
        const extraClasses = String(className).trim();
        if (extraClasses && !extraClasses.split(/\s+/).every(token => /^[a-z][a-z0-9_-]*$/i.test(token))) {
            throw new TypeError('Icon classes must be valid CSS class names.');
        }
        const classes = extraClasses ? `ui-icon ${extraClasses}` : 'ui-icon';
        return `<svg class="${classes}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="assets/icons.svg#${name}"></use></svg>`;
    },

    iconNameFor(value, fallback = 'package') {
        const normalized = String(value || '').replace(/\uFE0F/g, '');
        const name = ICON_IDS.has(normalized) ? normalized : LEGACY_ICON_NAMES[normalized];
        return name || fallback;
    },

    iconFor(value, fallback = 'package', className = '') {
        return this.icon(this.iconNameFor(value, fallback), className);
    },

    renderIcons(root = document) {
        root.querySelectorAll('[data-lucide]').forEach((placeholder) => {
            const name = placeholder.getAttribute('data-lucide');
            placeholder.outerHTML = this.icon(name, placeholder.className);
        });
    },

    // Generate Unique ID
    generateId() {
        return '_' + Math.random().toString(36).substr(2, 9);
    },

    // Secure SHA-256 password hashing helper
    async hashPassword(password) {
        if (!password) return '';
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    },

    // Debounce function for search & filter inputs
    debounce(func, wait = 300) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    setupGuestProtection() {
        const page = window.location.pathname.split('/').pop();
        if (page === 'auth.html' || page === 'login.html' || page === 'register.html') {
            return;
        }

        if (document.body.dataset.guestProtectionInstalled === 'true') {
            return;
        }

        document.body.dataset.guestProtectionInstalled = 'true';
    },

    showGuestLoginWarning() {
        const existing = document.getElementById('guest-login-modal');
        if (existing) {
            existing.style.display = 'flex';
            return;
        }

        const modal = document.createElement('div');
        modal.id = 'guest-login-modal';
        modal.className = 'modal-overlay';
        modal.style.display = 'flex';

        modal.innerHTML = `
            <div class="modal-card" style="width:min(460px, calc(100vw - 40px)); text-align:center; padding: 32px;">
                <div style="display:flex; justify-content:flex-end;">
                    <button id="guest-login-modal-close" type="button" aria-label="Close" style="border:none; background: transparent; font-size: 20px; cursor:pointer; color: var(--text-muted); line-height: 1;">${this.icon('x')}</button>
                </div>
                <div class="guest-login-icon">${this.icon('sparkles')}</div>
                <h2 style="margin:0 0 8px; font-size:22px; font-weight:700;">Account Required</h2>
                <p style="margin:0 0 24px; color: var(--text-muted); font-size:14px; line-height: 1.5;">Create an account to save tasks and transactions in this browser. Data does not sync to other devices.</p>
                <div style="display:flex; justify-content:center; gap:12px; flex-wrap: wrap;">
                    <a href="login.html" class="btn btn-primary" id="guest-login-action">Sign In</a>
                    <a href="register.html" class="btn btn-outline" id="guest-register-action">Create Free Account</a>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const closeModal = () => {
            modal.style.display = 'none';
        };

        document.getElementById('guest-login-modal-close')?.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.getElementById('guest-login-action')?.addEventListener('click', () => {
            Storage.logout();
        });

        document.getElementById('guest-register-action')?.addEventListener('click', () => {
            Storage.logout();
        });
    },

    // Initialize Theme
    initTheme() {
        const user = Storage.getCurrentUser();
        const settings = Storage.getSettings(user ? user.id : null);

        if (settings && settings.theme) {
            document.documentElement.setAttribute('data-theme', settings.theme);
        }
    },

    // Screen Reader Announcer (aria-live)
    announce(message, priority = 'polite') {
        let announcer = document.getElementById('a11y-announcer');
        if (!announcer) {
            announcer = document.createElement('div');
            announcer.id = 'a11y-announcer';
            announcer.className = 'sr-only';
            announcer.setAttribute('aria-live', priority);
            announcer.setAttribute('aria-atomic', 'true');
            announcer.style.position = 'absolute';
            announcer.style.width = '1px';
            announcer.style.height = '1px';
            announcer.style.padding = '0';
            announcer.style.overflow = 'hidden';
            announcer.style.clip = 'rect(0, 0, 0, 0)';
            announcer.style.whiteSpace = 'nowrap';
            announcer.style.border = '0';
            document.body.appendChild(announcer);
        }
        announcer.textContent = '';
        setTimeout(() => {
            announcer.textContent = message;
        }, 50);
    },

    // Modal Focus Trap for Keyboard Accessibility
    trapModalFocus(modalEl) {
        if (!modalEl) return () => {};

        const focusableElements = modalEl.querySelectorAll(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        if (focusableElements.length === 0) return () => {};

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        const handleKeyDown = (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        };

        modalEl.addEventListener('keydown', handleKeyDown);
        firstElement.focus();

        return () => {
            modalEl.removeEventListener('keydown', handleKeyDown);
        };
    },

    // Toast Notifications with Action/Undo
    showToast(message, type = 'success', action = null) {
        this.announce(message);

        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        const iconMap = {
            success: 'circle-check',
            error: 'circle-x',
            info: 'info',
            warning: 'triangle-alert',
            undo: 'undo-2'
        };
        const icon = this.icon(iconMap[type] || 'info');

        let actionHtml = '';
        if (action && typeof action.callback === 'function') {
            actionHtml = `<button type="button" class="toast-action-btn">${this.escapeHtml(action.label || 'Undo')}</button>`;
        }

        toast.innerHTML = `
            <div class="toast-content">
                <span class="toast-icon">${icon}</span>
                <span class="toast-message">${this.escapeHtml(message)}</span>
            </div>
            ${actionHtml}
            <button type="button" class="toast-close-btn" aria-label="Close notification">${this.icon('x')}</button>
        `;

        toastContainer.appendChild(toast);

        let autoCloseTimeout;
        const duration = action ? 5000 : 3500;

        const dismiss = () => {
            clearTimeout(autoCloseTimeout);
            toast.style.animation = 'fadeOut 0.3s ease-in forwards';
            setTimeout(() => toast.remove(), 300);
        };

        toast.querySelector('.toast-close-btn')?.addEventListener('click', dismiss);

        if (action && typeof action.callback === 'function') {
            toast.querySelector('.toast-action-btn')?.addEventListener('click', () => {
                action.callback();
                dismiss();
            });
        }

        autoCloseTimeout = setTimeout(dismiss, duration);
    },

    // Empty State Renderer
    renderEmptyState(container, options = {}) {
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }
        if (!container) return;

        const {
            icon = 'package',
            title = 'No items found',
            description = 'There is no data to display right now.',
            actionText = null,
            actionId = null,
            actionHref = null,
            actionCallback = null
        } = options;

        let actionHtml = '';
        if (actionText) {
            if (actionHref) {
                actionHtml = `<a href="${actionHref}" class="btn btn-primary empty-state-btn">${this.escapeHtml(actionText)}</a>`;
            } else if (actionId) {
                actionHtml = `<button type="button" id="${actionId}" class="btn btn-primary empty-state-btn">${this.escapeHtml(actionText)}</button>`;
            }
        }

        container.innerHTML = `
            <div class="empty-state-card">
                <div class="empty-state-icon">${this.iconFor(icon)}</div>
                <h3 class="empty-state-title">${this.escapeHtml(title)}</h3>
                <p class="empty-state-desc">${this.escapeHtml(description)}</p>
                ${actionHtml}
            </div>
        `;

        if (actionId && typeof actionCallback === 'function') {
            document.getElementById(actionId)?.addEventListener('click', actionCallback);
        }
    },

    // Skeleton Loader Renderer
    renderSkeleton(container, type = 'card', count = 3) {
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }
        if (!container) return;

        let itemsHtml = '';
        for (let i = 0; i < count; i++) {
            if (type === 'card') {
                itemsHtml += `
                    <div class="skeleton-card">
                        <div class="skeleton skeleton-title"></div>
                        <div class="skeleton skeleton-text" style="width: 80%;"></div>
                        <div class="skeleton skeleton-text" style="width: 50%;"></div>
                    </div>
                `;
            } else if (type === 'stat') {
                itemsHtml += `
                    <div class="skeleton-card skeleton-stat">
                        <div class="skeleton skeleton-circle"></div>
                        <div class="skeleton skeleton-title" style="width: 40%;"></div>
                    </div>
                `;
            } else {
                itemsHtml += `
                    <div class="skeleton-row">
                        <div class="skeleton skeleton-text"></div>
                    </div>
                `;
            }
        }

        container.innerHTML = `<div class="skeleton-container">${itemsHtml}</div>`;
    },

    // Breadcrumb Header Renderer
    renderBreadcrumbs(containerSelector, items = []) {
        if (!items || items.length <= 1) return;

        let parent = document.querySelector(containerSelector) || document.querySelector('.main-content');
        if (!parent) return;

        let container = parent.id === 'breadcrumbs-container' ? parent : parent.querySelector('#breadcrumbs-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'breadcrumbs-container';
            parent.insertBefore(container, parent.firstChild);
        }

        let linksHtml = items.map((item, index) => {
            const isLast = index === items.length - 1;
            if (isLast) {
                return `<span class="breadcrumb-item active">${this.escapeHtml(item.label)}</span>`;
            }
            return `<a href="${item.url || '#'}" class="breadcrumb-item">${this.escapeHtml(item.label)}</a><span class="breadcrumb-separator">/</span>`;
        }).join('');

        container.innerHTML = `<nav class="breadcrumb-nav" aria-label="Breadcrumb">${linksHtml}</nav>`;
    },

    // Onboarding Walkthrough
    initOnboarding() {
        const user = Storage.getCurrentUser();
        const userId = user ? user.id : 'guest';
        const key = `onboarding_completed_${userId}`;
        if (localStorage.getItem(key) === 'true') return;

        const page = window.location.pathname.split('/').pop() || 'index.html';
        if (page !== 'dashboard.html' && page !== 'tasks.html') return;

        const modal = document.createElement('div');
        modal.id = 'onboarding-modal';
        modal.className = 'modal-overlay';
        modal.style.display = 'flex';

        modal.innerHTML = `
            <div class="modal-card onboarding-card" style="max-width: 480px; text-align: center; padding: 32px;">
                <div class="onboarding-icon">${this.icon('rocket')}</div>
                <h2 style="margin-bottom: 8px;">Welcome to SmartTask!</h2>
                <p style="color: var(--text-muted); margin-bottom: 24px; font-size: 14px; line-height: 1.5;">
                    Your workspace is ready. Here's a quick preview to get you started:
                </p>
                <div style="text-align: left; display: flex; flex-direction: column; gap: 12px; margin-bottom: 28px;">
                    <div style="display: flex; gap: 12px; align-items: flex-start;">
                        ${this.icon('clipboard-list')}
                        <div><strong>Tasks & Goals:</strong> Organize subtasks, priorities, and set due dates easily.</div>
                    </div>
                    <div style="display: flex; gap: 12px; align-items: flex-start;">
                        ${this.icon('building-2')}
                        <div><strong>Career & Kanban:</strong> Track job applications, skills, and focus time.</div>
                    </div>
                    <div style="display: flex; gap: 12px; align-items: flex-start;">
                        ${this.icon('save')}
                        <div><strong>Local Browser Storage:</strong> Data is saved in this browser. Backup anytime via Settings.</div>
                    </div>
                </div>
                <button type="button" id="closeOnboardingBtn" class="btn btn-primary" style="width: 100%;">Get Started</button>
            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById('closeOnboardingBtn')?.addEventListener('click', () => {
            localStorage.setItem(key, 'true');
            modal.remove();
        });
    },

    // Forgot Password Modal
    showForgotPasswordModal() {
        let existing = document.getElementById('forgot-password-modal');
        if (existing) {
            existing.querySelector('form')?.reset();
            const error = existing.querySelector('[role="alert"]');
            if (error) {
                error.hidden = true;
                error.textContent = '';
            }
            existing.style.display = 'flex';
            existing.querySelector('#forgotEmail')?.focus();
            return;
        }

        const modal = document.createElement('div');
        modal.id = 'forgot-password-modal';
        modal.className = 'modal-overlay';
        modal.style.display = 'flex';
        modal.setAttribute('role', 'presentation');

        modal.innerHTML = `
            <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="forgotPasswordTitle" style="max-width: 440px; padding: 28px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                    <h2 id="forgotPasswordTitle" style="margin: 0; font-size: 20px;">Reset Password</h2>
                    <button type="button" id="closeForgotModalBtn" style="border:none; background:none; font-size:20px; cursor:pointer; color: var(--text-muted);">${this.icon('x')}</button>
                </div>
                <p style="font-size: 14px; color: var(--text-muted); margin-bottom: 20px;">
                    This resets the account saved in this browser. No email verification is sent; anyone with access to this browser can reset a local account.
                </p>
                <form id="forgotPasswordForm">
                    <div class="form-group" style="margin-bottom: 16px;">
                        <label for="forgotEmail">Email Address</label>
                        <input type="email" id="forgotEmail" placeholder="name@company.com" autocomplete="email" required style="width: 100%;">
                    </div>
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label for="newForgotPass">New Password</label>
                        <input type="password" id="newForgotPass" placeholder="At least 8 characters" minlength="8" autocomplete="new-password" required style="width: 100%;">
                    </div>
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label for="confirmForgotPass">Confirm New Password</label>
                        <input type="password" id="confirmForgotPass" placeholder="Re-enter your new password" minlength="8" autocomplete="new-password" required style="width: 100%;">
                    </div>
                    <p id="forgotPasswordError" role="alert" hidden style="color: var(--overdue); font-size: 12px; margin: 0 0 12px;"></p>
                    <button type="submit" class="btn btn-primary" style="width: 100%;">Update Password</button>
                </form>
            </section>
        `;

        document.body.appendChild(modal);

        const close = () => {
            modal.style.display = 'none';
            document.getElementById('forgotPasswordForm')?.reset();
        };
        document.getElementById('closeForgotModalBtn')?.addEventListener('click', close);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) close();
        });

        document.getElementById('forgotPasswordForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('forgotEmail').value;
            const newPass = document.getElementById('newForgotPass').value;
            const confirmation = document.getElementById('confirmForgotPass').value;
            const error = document.getElementById('forgotPasswordError');
            const submitButton = e.currentTarget.querySelector('button[type="submit"]');
            error.hidden = true;
            error.textContent = '';

            if (newPass.length < 8 || newPass !== confirmation) {
                error.textContent = newPass.length < 8
                    ? 'Use at least 8 characters for the new password.'
                    : 'The passwords do not match.';
                error.hidden = false;
                return;
            }

            submitButton.disabled = true;
            try {
                const passwordHash = await this.hashPassword(newPass);
                const updated = Storage.updateAccountPasswordHash(email, passwordHash);
                if (!updated) {
                    error.textContent = 'No account with this email is saved in this browser.';
                    error.hidden = false;
                    return;
                }

                this.showToast('Password updated in this browser. You can now sign in.', 'success');
                document.getElementById('loginEmail').value = Storage.normalizeEmail(email);
                document.getElementById('loginPassword').value = '';
                close();
            } catch (failure) {
                console.error('Unable to reset the local account password.', failure);
                error.textContent = 'Could not update the password. Check browser storage and try again.';
                error.hidden = false;
            } finally {
                submitButton.disabled = false;
            }
        });
        document.getElementById('forgotEmail')?.focus();
    },

    // Currency & Number Formatters
    getCurrencySymbol(code = 'USD') {
        const symbols = {
            USD: '$',
            EUR: '€',
            GBP: '£',
            INR: '₹',
            JPY: '¥',
            CAD: 'CA$',
            AUD: 'A$'
        };
        return symbols[code] || '$';
    },

    formatMoney(amount, currencyCode = null) {
        const user = Storage.getCurrentUser() || Storage.getGuestUser();
        const settings = Storage.getSettings(user ? user.id : null);
        const code = currencyCode || settings.currency || 'USD';
        const symbol = this.getCurrencySymbol(code);
        const num = Number(amount) || 0;
        return symbol + num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },

    // Date Formatters
    formatDate(dateStr) {
        if (!dateStr) return 'No date';
        const date = new Date(dateStr.includes('T') ? dateStr : dateStr + 'T00:00:00');
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    },

    isOverdue(dueDate) {
        if (!dueDate) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return new Date(dueDate) < today;
    },

    isToday(dateStr) {
        if (!dateStr) return false;
        const today = new Date();
        const date = new Date(dateStr.includes('T') ? dateStr : dateStr + 'T00:00:00');
        return date.getDate() === today.getDate() &&
               date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    },

    // DOM Helpers
    getElement(selector) {
        return document.querySelector(selector);
    },

    getAll(selector) {
        return document.querySelectorAll(selector);
    },

    escapeHtml(str) {
        if (typeof str !== 'string') return str;
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    },

    // Global Error Handling Boundary
    setupGlobalErrorHandling() {
        if (window.dataset_error_boundary_installed === 'true') return;
        window.dataset_error_boundary_installed = 'true';

        window.addEventListener('error', (event) => {
            console.error('Unhandled UI error:', event.error || event.message);
        });

        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled Promise Rejection:', event.reason);
        });
    },

    // Service Worker Registration
    registerServiceWorker() {
        if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('./sw.js').catch(() => {});
            });
        }
    },

    // Floating Bottom Dock Navigation & Page Initialization
    renderSidebar(activePage) {
        this.initTheme(); // Apply theme globally
        this.setupGuestProtection();
        this.registerServiceWorker();
        this.setupGlobalErrorHandling();

        let dockNav = document.getElementById('floatingDockNav');
        if (!dockNav) {
            dockNav = document.createElement('nav');
            dockNav.id = 'floatingDockNav';
            dockNav.className = 'floating-dock-nav';
            dockNav.setAttribute('aria-label', 'Main Floating Navigation Dock');
            document.body.appendChild(dockNav);
        }

        const isMoreActive = ['career-focus', 'calendar', 'settings'].includes(activePage);

        dockNav.innerHTML = `
            <a href="dashboard.html" class="dock-item ${activePage === 'dashboard' ? 'active' : ''}" title="Dashboard">
                <span class="dock-icon">${this.icon('layout-dashboard')}</span> <span class="dock-label">Dashboard</span>
            </a>
            <a href="tasks.html" class="dock-item ${activePage === 'tasks' || activePage === 'import' ? 'active' : ''}" title="Tasks">
                <span class="dock-icon">${this.icon('kanban-square')}</span> <span class="dock-label">Tasks</span>
            </a>
            <a href="companies.html" class="dock-item ${activePage === 'companies' || activePage === 'tracker' ? 'active' : ''}" title="Companies">
                <span class="dock-icon">${this.icon('briefcase-business')}</span> <span class="dock-label">Companies</span>
            </a>
            <a href="payments.html" class="dock-item ${activePage === 'payments' ? 'active' : ''}" title="Money">
                <span class="dock-icon">${this.icon('wallet-cards')}</span> <span class="dock-label">Money</span>
            </a>
            <button type="button" id="dockMoreBtn" class="dock-item ${isMoreActive ? 'active' : ''}" title="More Menu" aria-expanded="false" aria-haspopup="true">
                <span class="dock-icon">⋯</span> <span class="dock-label">More</span>
            </button>
        `;

        let moreMenu = document.getElementById('dockMoreMenu');
        if (!moreMenu) {
            moreMenu = document.createElement('div');
            moreMenu.id = 'dockMoreMenu';
            moreMenu.className = 'dock-more-menu';
            document.body.appendChild(moreMenu);
        }

        moreMenu.innerHTML = `
            <a href="career-focus.html" class="dock-menu-item ${activePage === 'career-focus' ? 'active' : ''}">
                ${this.icon('target')} Career Focus
            </a>
            <a href="calendar.html" class="dock-menu-item ${activePage === 'calendar' ? 'active' : ''}">
                ${this.icon('calendar-days')} Calendar View
            </a>
            <a href="settings.html" class="dock-menu-item ${activePage === 'settings' ? 'active' : ''}">
                ${this.icon('settings-2')} Settings &amp; Preferences
            </a>
            <button type="button" id="dockLogoutBtn" class="dock-menu-item" style="color: var(--overdue); background: transparent; border: none; width: 100%; text-align: left; cursor: pointer;">
                ${this.icon('arrow-up-right')} Sign Out
            </button>
        `;

        moreMenu.style.display = 'none';

        const moreBtn = document.getElementById('dockMoreBtn');
        const toggleMoreMenu = (show) => {
            const isVisible = show !== undefined ? show : (moreMenu.style.display === 'none' || moreMenu.style.display === '');
            moreMenu.style.display = isVisible ? 'flex' : 'none';
            moreBtn?.setAttribute('aria-expanded', isVisible ? 'true' : 'false');
        };

        moreBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMoreMenu();
        });

        document.addEventListener('click', (e) => {
            if (!moreMenu.contains(e.target) && !moreBtn?.contains(e.target)) {
                moreMenu.style.display = 'none';
                moreBtn?.setAttribute('aria-expanded', 'false');
            }
        });

        document.getElementById('dockLogoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            Storage.logout();
            window.location.href = 'login.html';
        });

        // Setup 3D Tilt Effect on cards
        this.setup3DTiltEffect();
    },

    setup3DTiltEffect() {
        // Apply hover tilt only on devices with a mouse & reduced motion disabled
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        const installTilt = () => {
            const cards = document.querySelectorAll('.card, .stat-card, .stat-tile, .pay-stat-card, .career-card, .company-card, .summary-mini-card, .hub-strip-card, .analytics-card, .goal-card, .budget-card');

            cards.forEach(card => {
                if (card.dataset.tiltInstalled === 'true') return;
                card.dataset.tiltInstalled = 'true';

                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = ((y - centerY) / centerY) * -6;
                    const rotateY = ((x - centerX) / centerX) * 6;

                    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`;
                });

                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
                });
            });
        };

        installTilt();
        setTimeout(installTilt, 300);
        setTimeout(installTilt, 1000);
    }
};

export default Utils;
