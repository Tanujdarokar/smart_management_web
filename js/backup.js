import Storage from './storage.js';

const ACCOUNT_STORAGE_KEYS = [Storage.KEYS.USERS, 'stm_users'];
const WORKSPACE_STORAGE_KEYS = {
    tasks: Storage.KEYS.TASKS,
    settings: Storage.KEYS.SETTINGS,
    notifications: Storage.KEYS.NOTIFICATIONS,
    feedback: Storage.KEYS.FEEDBACK,
    payments: Storage.KEYS.PAYMENTS,
    budgets: Storage.KEYS.BUDGETS,
    savingsGoals: Storage.KEYS.SAVINGS_GOALS,
    recurringBills: Storage.KEYS.RECURRING_BILLS,
    companyApplications: Storage.KEYS.COMPANY_APPLICATIONS,
    financeHistory: 'smarttask_finance_history'
};
const PROFILE_FIELDS = ['id', 'name', 'email', 'role', 'createdAt'];

function readStoredJson(key) {
    const value = localStorage.getItem(key);
    return value === null ? null : JSON.parse(value);
}

function getAccountProfiles() {
    const profiles = new Map();

    ACCOUNT_STORAGE_KEYS.forEach(key => {
        const accounts = readStoredJson(key);
        if (accounts === null) return;
        if (!Array.isArray(accounts)) throw new Error('Saved account data is invalid; backup was not created.');

        accounts.forEach(account => {
            if (!account || typeof account !== 'object' || Array.isArray(account)) {
                throw new Error('Saved account data is invalid; backup was not created.');
            }
            const profile = Object.fromEntries(PROFILE_FIELDS
                .filter(field => typeof account[field] === 'string')
                .map(field => [field, account[field]]));
            const profileKey = profile.id || profile.email;
            if (profileKey) profiles.set(profileKey, { ...profiles.get(profileKey), ...profile });
        });
    });

    return [...profiles.values()];
}

export function createLocalBackup() {
    const workspace = {};
    Object.entries(WORKSPACE_STORAGE_KEYS).forEach(([name, key]) => {
        const value = readStoredJson(key);
        if (value !== null) workspace[name] = value;
    });

    return {
        format: 'smarttask-local-backup',
        version: 1,
        exportedAt: new Date().toISOString(),
        accounts: getAccountProfiles(),
        workspace
    };
}

export function downloadLocalBackup() {
    const backup = createLocalBackup();
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `smarttask-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    return backup;
}
