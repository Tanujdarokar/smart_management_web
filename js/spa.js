import Storage from './storage.js';
import Utils from './utils.js';

const APPLICATION_STATUSES = [
    { name: 'Applied', color: '#8d68f7', aliases: ['applied', 'screening', 'interested'] },
    { name: 'Interview', color: '#38bdf8', aliases: ['interview', 'interviewing', 'technical', 'final round'] },
    { name: 'Offer', color: '#10b981', aliases: ['offer', 'accepted'] },
    { name: 'Rejected', color: '#ef6a75', aliases: ['rejected', 'withdrawn'] }
];

const TASK_COLUMNS = [
    { status: 'Pending', title: 'To Do', color: '#ffb347' },
    { status: 'In Progress', title: 'In Progress', color: '#38bdf8' },
    { status: 'In Review', title: 'In Review', color: '#a78bfa' },
    { status: 'Completed', title: 'Completed', color: '#10b981' }
];

const COMPANY_NAMES = [
    'Google', 'Stripe', 'Airbnb', 'Figma', 'Vercel', 'Linear', 'Notion', 'Ramp',
    'Loom', 'Webflow', 'Canva', 'Shopify', 'Adobe', 'Atlassian', 'Dropbox',
    'Airtable', 'Datadog', 'Cloudflare', 'Intercom', 'GitHub', 'Miro', 'Plaid'
];

const ROLE_NAMES = [
    'Product Designer', 'Senior Product Designer', 'UX Engineer', 'Product Manager',
    'Frontend Engineer', 'Design Systems Lead', 'Growth Designer', 'Staff UX Designer'
];

const TASK_TITLES = [
    'Map the onboarding journey', 'Review Q3 project milestones', 'Prepare the product brief',
    'Share weekly progress notes', 'Refine the billing settings flow', 'Audit empty states',
    'Update the design system tokens', 'Schedule customer interviews', 'Draft launch email copy',
    'Review the analytics dashboard', 'Polish the account setup screens', 'Write the handoff notes',
    'Explore the mobile navigation', 'Prepare next sprint priorities', 'Check accessibility contrast',
    'Organize the research findings', 'Prototype the new workspace', 'Publish the case study'
];

const state = {
    user: null,
    settings: {},
    view: 'dashboard',
    taskFilter: 'all',
    applicationFilter: 'all',
    applicationSearch: '',
    applicationLimit: 12,
    dashboardApplicationFilter: null,
    calendarDate: new Date(),
    selectedAvatar: '',
    editingApplicationId: null,
    chartOverview: null,
    chartApplications: null,
    chartFinance: null,
    releaseModalFocus: () => {}
};

document.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
    Utils.renderIcons();
    Utils.registerServiceWorker();
    state.user = Storage.getCurrentUser() || Storage.getGuestUser();
    state.settings = Storage.getSettings(state.user.id);
    seedFirstVisit();
    normalizeRecurringBills();
    updateIdentity();
    bindEvents();
    renderAll();
    const initialView = window.location.hash.slice(1);
    setView(isValidView(initialView) ? initialView : 'dashboard', false);
    const params = new URLSearchParams(window.location.search);
    if (params.get('action') === 'new') {
        openEntryModal('task');
        const dueDate = params.get('date');
        if (isValidDateKey(dueDate)) document.getElementById('entryTaskDue').value = dueDate;
        window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.hash}`);
    }
}

function isValidDateKey(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function seedFirstVisit() {
    const userId = state.user.id;
    const today = dateKey(new Date());
    const ago = count => dateKey(addDays(new Date(), -count));
    const future = count => dateKey(addDays(new Date(), count));

    seedUserArray(Storage.KEYS.TASKS, userId, () => Array.from({ length: 18 }, (_, index) => {
        const status = index < 14 ? 'Completed' : index < 17 ? 'Pending' : 'In Progress';
        const daysAgo = (index * 11 + 3) % 165;
        return {
            id: Utils.generateId(),
            userId,
            title: TASK_TITLES[index],
            description: '',
            category: index % 2 ? 'Product' : 'Design',
            dueDate: status === 'Completed' ? ago(daysAgo) : future((index % 9) - 2),
            priority: index % 7 === 0 ? 'High' : index % 3 === 0 ? 'Low' : 'Medium',
            status,
            subtasks: { total: 5, completed: status === 'Completed' ? 5 : index % 4 },
            team: ['AL', 'MK', 'JR'].slice(0, index % 3 + 1),
            createdAt: new Date(Date.now() - daysAgo * 86400000).toISOString(),
            ...(status === 'Completed' ? { completedAt: ago(daysAgo) } : {})
        };
    }));

    seedUserMap(Storage.KEYS.COMPANY_APPLICATIONS, userId, () => {
        const records = [];
        for (let index = 0; index < 148; index += 1) {
            const status = index < 62 ? 'Applied' : index < 98 ? 'Interviewing' : index < 125 ? 'Offer' : 'Rejected';
            const daysAgo = (index * 7 + 4) % 175;
            const applicationDate = ago(daysAgo);
            records.push({
                id: Utils.generateId(),
                company: COMPANY_NAMES[index % COMPANY_NAMES.length],
                role: ROLE_NAMES[index % ROLE_NAMES.length],
                status,
                appliedDate: applicationDate,
                followUpDate: status === 'Interviewing' ? future((index % 12) + 1) : '',
                interviewDate: status === 'Interviewing' ? future((index % 12) + 1) : '',
                expectedSalary: `$${(115 + (index % 12) * 8)},000 / year`,
                location: index % 3 ? 'Remote' : 'New York, NY',
                pinned: false,
                createdAt: new Date(Date.now() - daysAgo * 86400000).toISOString()
            });
        }
        return records;
    });

    seedUserArray(Storage.KEYS.PAYMENTS, userId, () => {
        const rows = [
            { party: 'Monthly fixed revenue', amount: 4500, type: 'received', category: 'Fixed', status: 'completed', date: today },
            { party: 'Product milestone 04', amount: 4250, type: 'received', category: 'Milestone', status: 'completed', date: today },
            { party: 'Design retainer', amount: 3700, type: 'received', category: 'Fixed', status: 'completed', date: today },
            { party: 'Quarterly tax reserve', amount: 3820, type: 'sent', category: 'Fixed', status: 'pending', date: today }
        ];
        for (let index = 4; index < 50; index += 1) {
            rows.push({
                party: index % 2 ? 'Client milestone' : 'Product consulting',
                amount: 280 + (index * 83 % 1720),
                type: index % 4 ? 'received' : 'sent',
                category: index % 4 ? 'Milestone' : 'Fixed',
                status: 'completed',
                date: ago((index * 9 + 7) % 175)
            });
        }
        return rows.map((row, index) => ({
            ...row,
            id: Utils.generateId(),
            userId,
            method: 'Bank transfer',
            note: row.party,
            createdAt: new Date(Date.now() - (index * 3) * 86400000).toISOString()
        }));
    });

    seedUserMap(Storage.KEYS.RECURRING_BILLS, userId, () => [
        { name: 'Studio rent', amount: 1250, frequency: 'Monthly', dueIn: 3, icon: 'house' },
        { name: 'Creative suite', amount: 450, frequency: 'Monthly', dueIn: 5, icon: 'palette' },
        { name: 'Weekly Retainer', amount: 1200, frequency: 'Weekly', dueIn: 8, icon: 'repeat-2' },
        { name: 'Monthly Fixed', amount: 4500, frequency: 'Monthly', dueIn: 13, icon: 'landmark' },
        { name: 'Quarterly tax reserve', amount: 3800, frequency: 'Quarterly', dueIn: 16, icon: 'receipt' },
        { name: 'Quarterly Contract', amount: 8500, frequency: 'Quarterly', dueIn: 30, icon: 'briefcase-business' }
    ].map(bill => ({
        id: Utils.generateId(),
        userId,
        title: bill.name,
        name: bill.name,
        amount: bill.amount,
        frequency: bill.frequency,
        startDate: today,
        nextDueDate: future(bill.dueIn),
        status: bill.dueIn <= 5 ? 'Pending' : 'Scheduled',
        category: bill.category || 'Fixed',
        icon: bill.icon
    })));
}

function seedUserArray(storageKey, userId, createSeed) {
    const records = Storage.get(storageKey) || [];
    if (records.some(record => !record.userId || record.userId === userId)) return;
    const seededKey = `smarttask_spa_seeded_${storageKey}_${userId}`;
    if (localStorage.getItem(seededKey)) return;
    Storage.set(storageKey, [...records, ...createSeed()]);
    localStorage.setItem(seededKey, 'true');
}

function seedUserMap(storageKey, userId, createSeed) {
    const recordsByUser = Storage.get(storageKey) || {};
    if (Array.isArray(recordsByUser[userId]) && recordsByUser[userId].length) return;
    const seededKey = `smarttask_spa_seeded_${storageKey}_${userId}`;
    if (localStorage.getItem(seededKey)) return;
    recordsByUser[userId] = createSeed();
    Storage.set(storageKey, recordsByUser);
    localStorage.setItem(seededKey, 'true');
}

function normalizeRecurringBills() {
    const bills = Storage.getRecurringBills(state.user.id);
    const today = dateKey(new Date());
    let changed = false;
    bills.forEach(bill => {
        if (!bill.title) { bill.title = bill.name || 'Recurring payment'; changed = true; }
        if (!bill.name) { bill.name = bill.title; changed = true; }
        if (!bill.startDate) { bill.startDate = bill.nextDueDate || today; changed = true; }
        const dueIn = daysUntil(bill.nextDueDate);
        const status = bill.status === 'Paid' && bill.lastPaidAt === today
            ? 'Paid' : dueIn <= 5 ? 'Pending' : 'Scheduled';
        if (bill.status !== status) { bill.status = status; changed = true; }
    });
    if (changed) Storage.saveRecurringBills(state.user.id, bills);
    return bills;
}

function updateIdentity() {
    const settings = Storage.getSettings(state.user.id);
    const name = settings.profileName || state.user.name || 'Your workspace';
    document.getElementById('sidebarUserName').textContent = name;
    setAvatar(document.getElementById('sidebarAvatar'), settings.avatarDataUrl, name);
    renderProfileMenu();
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric'
    });
    document.getElementById('welcomeDate').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
    }).toUpperCase();
}

function renderProfileMenu() {
    const menu = document.getElementById('profileMenu');
    const accountActions = Storage.isGuestUser(state.user)
        ? `<a class="profile-menu-item" href="auth.html?mode=login">${Utils.icon('log-in')}<span>Sign in</span></a>
           <a class="profile-menu-item" href="auth.html?mode=register">${Utils.icon('user-round')}<span>Create account</span></a>`
        : `<button class="profile-menu-item" type="button" data-profile-action="logout">${Utils.icon('log-out')}<span>Sign out</span></button>`;

    menu.innerHTML = `<button class="profile-menu-item" type="button" data-profile-action="settings">${Utils.icon('settings-2')}<span>Settings</span></button>${accountActions}`;
}

function toggleProfileMenu() {
    const button = document.getElementById('sidebarMoreButton');
    const menu = document.getElementById('profileMenu');
    menu.hidden = !menu.hidden;
    button.setAttribute('aria-expanded', String(!menu.hidden));
    if (!menu.hidden) menu.querySelector('.profile-menu-item')?.focus();
}

function closeProfileMenu() {
    const button = document.getElementById('sidebarMoreButton');
    const menu = document.getElementById('profileMenu');
    if (!button || !menu) return;
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
}

function renderAll() {
    const tasks = Storage.getTasks(state.user.id);
    const applications = Storage.getCompanyApplications(state.user.id);
    const payments = Storage.getPayments(state.user.id);
    const bills = normalizeRecurringBills();
    renderDashboard(tasks, applications, payments, bills);
    renderTaskBoard(tasks);
    renderApplicationTable(applications);
    renderFinance(payments, bills);
    renderCalendar(tasks, applications, bills);
    renderSettings();
    renderNotifications(tasks, bills);
    document.getElementById('navTaskCount').textContent = String(tasks.filter(task => task.status !== 'Completed').length);
}

function renderDashboard(tasks, applications, payments, bills) {
    const now = new Date();
    const currentMonthPayments = payments.filter(payment => payment.type === 'received' &&
        payment.status === 'completed' && isSameMonth(payment.date, now));
    const monthlyRevenue = currentMonthPayments.reduce((sum, payment) => sum + numeric(payment.amount), 0);
    const completed = tasks.filter(task => task.status === 'Completed').length;
    const completion = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
    document.getElementById('metricRevenue').textContent = formatMoney(monthlyRevenue);
    document.getElementById('metricRevenueNote').textContent = `${currentMonthPayments.length} payments this month`;
    document.getElementById('metricTasks').textContent = String(tasks.length);
    document.getElementById('metricTasksNote').textContent = `${completed} completed · ${tasks.length - completed} remaining`;
    document.getElementById('metricApplications').textContent = String(applications.length);
    document.getElementById('metricApplicationsNote').textContent = `${countApplicationStatus(applications, 'Applied')} active applications`;
    document.getElementById('metricCompletion').textContent = `${completion}%`;
    document.getElementById('metricCompletionNote').textContent = completion >= 75 ? 'You are on a roll' : 'Keep up the momentum';

    const overdue = tasks.filter(task => task.status !== 'Completed' && isOverdue(task.dueDate)).length;
    const dueSoon = bills.filter(bill => daysUntil(bill.nextDueDate) <= 5).length;
    document.getElementById('welcomeStatus').textContent = overdue
        ? `${overdue} task${overdue === 1 ? '' : 's'} overdue`
        : dueSoon ? `${dueSoon} payment${dueSoon === 1 ? '' : 's'} coming up` : 'All systems in sync';

    renderOverviewChart(tasks, applications, payments);
    renderApplicationChart(applications);
    renderTaskProgress(tasks);
    renderDashboardSchedule(bills);
}

function renderOverviewChart(tasks, applications, payments) {
    const period = document.getElementById('overviewRange').value;
    const buckets = getOverviewBuckets(period);
    const data = buckets.map(bucket => ({ ...bucket, payments: 0, tasks: 0, applications: 0 }));
    const add = (date, key, amount = 1) => {
        const bucket = data.find(item => item.key === getOverviewBucketKey(date, period));
        if (bucket) bucket[key] += amount;
    };
    payments.filter(payment => payment.status !== 'failed').forEach(payment => add(payment.date, 'payments', numeric(payment.amount)));
    tasks.filter(task => task.status === 'Completed').forEach(task => add(task.completedAt || task.createdAt || task.dueDate, 'tasks'));
    applications.forEach(application => add(application.appliedDate || application.createdAt, 'applications'));

    destroyChart('chartOverview');
    if (!window.Chart) return;
    const context = document.getElementById('overviewChart').getContext('2d');
    state.chartOverview = new Chart(context, {
        type: 'bar',
        data: {
            labels: data.map(item => item.label),
            datasets: [
                { label: 'Payments', data: data.map(item => Math.round(item.payments)), yAxisID: 'money', backgroundColor: '#8d68f7', borderRadius: 4, maxBarThickness: 18 },
                { label: 'Tasks', data: data.map(item => item.tasks), yAxisID: 'count', backgroundColor: '#38bdf8', borderRadius: 4, maxBarThickness: 18 },
                { label: 'Applications', data: data.map(item => item.applications), yAxisID: 'count', backgroundColor: '#ffb347', borderRadius: 4, maxBarThickness: 18 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: { display: false },
                tooltip: { backgroundColor: '#1b1728', borderColor: 'rgba(255,255,255,.1)', borderWidth: 1,
                    callbacks: { label: item => item.dataset.yAxisID === 'money'
                        ? `${item.dataset.label}: ${formatMoney(item.raw)}`
                        : `${item.dataset.label}: ${item.raw}` } }
            },
            scales: {
                x: { grid: { display: false }, border: { display: false }, ticks: { color: '#858094', font: { size: 8 } } },
                money: { type: 'linear', position: 'left', beginAtZero: true, grid: { color: 'rgba(255,255,255,.055)' }, border: { display: false },
                    ticks: { color: '#858094', font: { size: 7 }, callback: value => compactMoney(value) } },
                count: { type: 'linear', position: 'right', beginAtZero: true, grid: { drawOnChartArea: false }, border: { display: false },
                    ticks: { color: '#858094', precision: 0, font: { size: 7 } } }
            }
        }
    });
}

function getOverviewBuckets(period) {
    const now = new Date();
    if (period === 'month') {
        const count = Math.ceil(new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() / 7);
        return Array.from({ length: count }, (_, index) => ({
            key: `${now.getFullYear()}-${now.getMonth()}-${index}`,
            label: `Week ${index + 1}`
        }));
    }
    return Array.from({ length: 6 }, (_, index) => {
        const month = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
        return { key: `${month.getFullYear()}-${month.getMonth()}`, label: month.toLocaleDateString('en-US', { month: 'short' }) };
    });
}

function getOverviewBucketKey(value, period) {
    const date = parseDate(value);
    if (!date) return '';
    if (period === 'month') return `${date.getFullYear()}-${date.getMonth()}-${Math.floor((date.getDate() - 1) / 7)}`;
    return `${date.getFullYear()}-${date.getMonth()}`;
}

function renderApplicationChart(applications) {
    const counts = APPLICATION_STATUSES.map(status =>
        applications.filter(application => status.aliases.includes(normalizeApplicationStatus(application.status))).length);
    document.getElementById('applicationTotal').textContent = String(applications.length);
    const legend = document.getElementById('applicationLegend');
    legend.innerHTML = APPLICATION_STATUSES.map((status, index) => {
        const selected = state.dashboardApplicationFilter === status.name;
        const percent = applications.length ? Math.round(counts[index] / applications.length * 100) : 0;
        return `<button type="button" data-dashboard-status="${status.name}" class="${selected ? 'is-selected' : ''}" aria-pressed="${selected}">
            <i class="legend-dot" style="background:${status.color}"></i>
            <span class="status-legend-name">${status.name}</span>
            <span class="status-legend-value">${percent}% <small>(${counts[index]})</small></span>
        </button>`;
    }).join('');
    const selectedStatus = APPLICATION_STATUSES.find(status => status.name === state.dashboardApplicationFilter);
    const matches = selectedStatus
        ? applications.filter(application => selectedStatus.aliases.includes(normalizeApplicationStatus(application.status)))
        : applications;
    const preview = document.getElementById('applicationPreview');
    preview.innerHTML = matches.length
        ? `<div class="status-preview-chips">${matches.slice(0, 3).map(application =>
            `<span title="${escapeHtml(application.company)}">${escapeHtml(application.company)} · ${escapeHtml(application.role || application.status)}</span>`).join('')}</div>`
        : 'No applications in this status yet.';

    destroyChart('chartApplications');
    if (!window.Chart) return;
    state.chartApplications = new Chart(document.getElementById('applicationChart').getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: APPLICATION_STATUSES.map(status => status.name),
            datasets: [{
                data: counts,
                backgroundColor: APPLICATION_STATUSES.map(status =>
                    state.dashboardApplicationFilter && state.dashboardApplicationFilter !== status.name ? `${status.color}45` : status.color),
                borderWidth: 2,
                borderColor: '#171425',
                spacing: 3,
                hoverOffset: 5
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false, cutout: '77%',
            plugins: {
                legend: { display: false },
                tooltip: { backgroundColor: '#1b1728', callbacks: { label: item =>
                    `${item.label}: ${item.raw} (${applications.length ? Math.round(item.raw / applications.length * 100) : 0}%)` } }
            },
            onClick: (_event, elements) => {
                if (elements.length) toggleDashboardApplicationFilter(APPLICATION_STATUSES[elements[0].index].name);
            }
        }
    });
}

function renderTaskProgress(tasks) {
    const total = tasks.length;
    const stats = TASK_COLUMNS.map(column => tasks.filter(task => task.status === column.status).length);
    const complete = stats[TASK_COLUMNS.findIndex(column => column.status === 'Completed')];
    const percent = total ? Math.round(complete / total * 100) : 0;
    document.getElementById('completionPercent').textContent = `${percent}%`;
    document.getElementById('overallProgress').setAttribute('aria-valuenow', String(percent));
    document.getElementById('overallProgressFill').style.width = `${percent}%`;
    const ids = ['completedTasks', 'pendingTasks', 'inProgressTasks'];
    const selectedStatuses = ['Completed', 'Pending', 'In Progress'];
    selectedStatuses.forEach((status, index) => {
        const count = tasks.filter(task => task.status === status).length;
        const amount = total ? Math.round(count / total * 100) : 0;
        document.getElementById(`${ids[index]}Count`).textContent = String(count);
        document.getElementById(`${ids[index]}Percent`).textContent = `${amount}%`;
        document.getElementById(`${ids[index]}Fill`).style.width = `${amount}%`;
    });
    const overdue = tasks.filter(task => task.status !== 'Completed' && isOverdue(task.dueDate)).length;
    document.getElementById('overdueTasksCount').textContent = overdue ? `· ${overdue} overdue` : '';
    document.getElementById('progressNote').textContent = total
        ? `${complete} of ${total} tasks completed${overdue ? ` · ${overdue} overdue` : ''}.`
        : 'Every completed task is progress.';
}

function renderDashboardSchedule(bills) {
    const sorted = [...bills].sort((a, b) => String(a.nextDueDate || '').localeCompare(String(b.nextDueDate || '')));
    document.getElementById('scheduleSummary').textContent = `${sorted.length} recurring payments`;
    document.getElementById('scheduleTotal').textContent = formatMoney(sorted.reduce((sum, bill) => sum + numeric(bill.amount), 0));
    document.getElementById('dashboardSchedule').innerHTML = sorted.length ? sorted.slice(0, 4).map(bill => {
        const due = daysUntil(bill.nextDueDate);
        return `<div class="schedule-row">
            <div class="schedule-main"><span class="schedule-icon">${Utils.iconFor(bill.icon, 'repeat')}</span>
                <span class="schedule-copy"><strong>${escapeHtml(bill.name || bill.title)}</strong><small>${escapeHtml(capitalize(bill.frequency || 'Monthly'))} · ${dueText(due)}</small></span>
            </div>
            <div class="schedule-meta"><span class="schedule-amount">${formatMoney(bill.amount)}<small>/${frequencyUnit(bill.frequency)}</small></span><span class="due-badge ${due <= 5 ? 'due-soon' : 'due-later'}">${due < 0 ? 'Overdue' : due <= 5 ? 'Due soon' : 'Scheduled'}</span></div>
        </div>`;
    }).join('') : '<div class="empty-state">No recurring payments. Add one to get started.</div>';
}

function renderTaskBoard(tasks) {
    const visible = tasks.filter(task => matchesTaskFilter(task, state.taskFilter));
    const board = document.getElementById('kanbanBoard');
    document.getElementById('taskBoardCount').textContent = `${visible.length} tasks`;
    board.innerHTML = TASK_COLUMNS.map(column => {
        const rows = visible.filter(task => task.status === column.status);
        return `<section class="kanban-column" data-drop-status="${column.status}">
            <div class="kanban-column-heading"><i class="column-dot" style="background:${column.color}"></i><span class="column-heading-name">${column.title}</span><span class="column-count">${rows.length}</span></div>
            <div class="kanban-list">${rows.length ? rows.map(renderTaskCard).join('') : '<div class="empty-state">Nothing here yet</div>'}</div>
        </section>`;
    }).join('');
}

function renderTaskCard(task) {
    const subtasks = task.subtasks || { total: 0, completed: 0 };
    const total = numeric(subtasks.total);
    const completed = Math.min(total, numeric(subtasks.completed));
    const priority = ['high', 'medium', 'low'].includes(String(task.priority).toLowerCase())
        ? String(task.priority).toLowerCase() : 'medium';
    const dueLabel = task.dueDate ? formatDate(task.dueDate) : 'No due date';
    const overdue = task.status !== 'Completed' && isOverdue(task.dueDate);
    const team = Array.isArray(task.team) && task.team.length ? task.team : ['AL'];
    return `<article class="task-card ${overdue ? 'task-overdue' : ''}" draggable="true" data-task-id="${escapeHtml(task.id)}">
        <div class="task-card-top"><span class="priority-tag priority-${priority}">${capitalize(priority)}${priority === 'high' ? ' priority' : ''}</span>
            <div class="task-card-menu"><select aria-label="Change status for ${escapeHtml(task.title)}" data-task-status="${escapeHtml(task.id)}">${TASK_COLUMNS.map(column => `<option value="${column.status}" ${task.status === column.status ? 'selected' : ''}>${column.title}</option>`).join('')}</select><button class="delete-icon" type="button" data-delete-task="${escapeHtml(task.id)}" aria-label="Delete ${escapeHtml(task.title)}">${Utils.icon('trash-2')}</button></div>
        </div>
        <h4>${escapeHtml(task.title)}</h4>
        <div class="task-card-meta"><span>${Utils.icon('calendar-days')}${overdue ? 'Overdue · ' : ''}${escapeHtml(dueLabel)}</span>${task.category ? `<span>${Utils.icon('tag')}${escapeHtml(task.category)}</span>` : ''}</div>
        ${total ? `<button class="subtask-button" type="button" data-toggle-subtask="${escapeHtml(task.id)}" aria-label="Update checklist progress">${completed}/${total} subtasks</button><div class="subtask-progress"><span class="progress-track"><i class="progress-fill" style="width:${Math.round(completed / total * 100)}%"></i></span><span>${Math.round(completed / total * 100)}%</span></div>` : ''}
        <div class="task-card-bottom"><div class="avatar-stack">${team.slice(0, 3).map((initials, index) => `<span class="mini-avatar" style="background:${['#403266','#27455a','#604237'][index % 3]}">${escapeHtml(initials)}</span>`).join('')}</div><span class="task-card-meta">${escapeHtml(task.category || 'Personal')}</span></div>
    </article>`;
}

function matchesTaskFilter(task, filter) {
    if (filter === 'high') return ['High', 'Critical'].includes(task.priority);
    if (filter === 'due') return task.status !== 'Completed' && daysUntil(task.dueDate) <= 7;
    return true;
}

function renderApplicationTable(applications) {
    const normalizedFilter = state.applicationFilter;
    const query = state.applicationSearch.trim().toLowerCase();
    const filtered = applications.filter(application => {
        const status = normalizeApplicationStatus(application.status);
        const matchesStatus = normalizedFilter === 'all' ||
            (normalizedFilter === 'Interview' && ['interview', 'interviewing', 'technical', 'final round'].includes(status)) ||
            status === normalizeApplicationStatus(normalizedFilter);
        const matchesQuery = !query || `${application.company} ${application.role} ${application.location}`.toLowerCase().includes(query);
        return matchesStatus && matchesQuery;
    });
    const counts = {
        total: applications.length,
        applied: countApplicationStatus(applications, 'Applied'),
        interviews: countApplicationStatus(applications, 'Interview'),
        offers: countApplicationStatus(applications, 'Offer')
    };
    document.getElementById('applicationMetrics').innerHTML = [
        ['Total tracked', counts.total], ['Applied', counts.applied], ['Interviews', counts.interviews], ['Offers', counts.offers]
    ].map(([label, value]) => `<div class="small-metric"><span>${label}</span><strong>${value}</strong></div>`).join('');

    const visible = filtered.slice(0, state.applicationLimit);
    document.getElementById('applicationRows').innerHTML = visible.length ? visible.map(application => {
        const status = displayApplicationStatus(application.status);
        const selectedStatus = status === 'Interview' ? 'Interviewing' : status;
        return `<tr>
            <td><div class="company-cell"><span class="company-mark">${escapeHtml(String(application.company || 'C').slice(0, 2).toUpperCase())}</span><strong>${escapeHtml(application.company || 'Company')}</strong></div></td>
            <td>${escapeHtml(application.role || 'Role not specified')}</td>
            <td>${escapeHtml(formatDate(application.appliedDate || application.createdAt))}</td>
            <td><select class="table-select status-badge ${statusClass(status)}" data-application-status="${escapeHtml(application.id)}" aria-label="Update status for ${escapeHtml(application.company)}">${['Applied', 'Interviewing', 'Offer', 'Rejected'].map(option => `<option value="${option}" ${selectedStatus === option ? 'selected' : ''}>${option === 'Interviewing' ? 'Interview' : option}</option>`).join('')}</select></td>
            <td class="salary-cell">${escapeHtml(application.expectedSalary || '—')}</td>
            <td><div class="row-actions"><button class="delete-icon" type="button" data-edit-application="${escapeHtml(application.id)}" aria-label="Edit ${escapeHtml(application.company)}">${Utils.icon('pencil')}</button><button class="delete-icon" type="button" data-delete-application="${escapeHtml(application.id)}" aria-label="Delete ${escapeHtml(application.company)}">${Utils.icon('trash-2')}</button></div></td>
        </tr>`;
    }).join('') : '<tr><td colspan="6"><div class="empty-state">No applications match your filters.</div></td></tr>';
    document.getElementById('applicationTableCount').textContent = `Showing ${visible.length} of ${filtered.length} applications`;
    document.getElementById('loadMoreApplications').hidden = visible.length >= filtered.length;
}

function renderFinance(payments, bills) {
    const currentMonth = payments.filter(payment => isSameMonth(payment.date, new Date()));
    const revenue = currentMonth.filter(payment => payment.type === 'received' && payment.status === 'completed')
        .reduce((sum, payment) => sum + numeric(payment.amount), 0);
    const pending = payments.filter(payment => payment.status === 'pending')
        .reduce((sum, payment) => sum + numeric(payment.amount), 0);
    const recent = payments.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const onTime = recent.length ? Math.round(recent.filter(payment => payment.status === 'completed').length / recent.length * 100) : 100;
    document.getElementById('financeMetrics').innerHTML = [
        ['Monthly revenue', formatMoney(revenue)], ['Pending', formatMoney(pending)], ['On-time rate', `${onTime}%`]
    ].map(([label, value]) => `<div class="small-metric"><span>${label}</span><strong>${value}</strong></div>`).join('');

    const frequencyRows = [
        ['Monthly Fixed', 'monthly', 'calendar-days'],
        ['Weekly Retainer', 'weekly', 'repeat-2'],
        ['Quarterly Contract', 'quarterly', 'briefcase-business']
    ];
    document.getElementById('financeFrequency').innerHTML = frequencyRows.map(([title, frequency, icon]) => {
        const entry = bills.find(bill => String(bill.name || bill.title).toLowerCase() === title.toLowerCase());
        return `<div class="frequency-card"><span class="frequency-icon">${Utils.icon(icon)}</span><span class="frequency-copy"><span>${title}</span><strong>${formatMoney(entry ? entry.amount : 0)}<small>/${frequency === 'weekly' ? 'wk' : frequency === 'quarterly' ? 'qtr' : 'mo'}</small></strong></span></div>`;
    }).join('');

    renderFinanceChart(payments);
    const sortedBills = [...bills].sort((a, b) => String(a.nextDueDate || '').localeCompare(String(b.nextDueDate || '')));
    document.getElementById('recurringRows').innerHTML = sortedBills.length ? sortedBills.map(bill => {
        const due = daysUntil(bill.nextDueDate);
        const paidToday = bill.status === 'Paid' && bill.lastPaidAt === dateKey(new Date());
        const status = paidToday ? 'Paid' : due <= 5 ? 'Pending' : 'Scheduled';
        return `<div class="recurring-row">
            <div class="schedule-main"><span class="schedule-icon">${Utils.iconFor(bill.icon, 'repeat')}</span><span class="schedule-copy"><strong>${escapeHtml(bill.name || bill.title)}</strong><small>${capitalize(bill.frequency || 'Monthly')} · ${dueText(due)}</small></span></div>
            <div class="schedule-meta"><span class="schedule-amount">${formatMoney(bill.amount)}<small>/${frequencyUnit(bill.frequency)}</small></span><span class="status-badge ${status.toLowerCase()}">${status}</span>${status === 'Pending' ? `<button class="mark-paid-button" type="button" data-pay-recurring="${escapeHtml(bill.id)}">Mark paid</button>` : ''}<button class="delete-icon" type="button" data-delete-recurring="${escapeHtml(bill.id)}" aria-label="Delete ${escapeHtml(bill.name || bill.title)}">${Utils.icon('trash-2')}</button></div>
        </div>`;
    }).join('') : '<div class="empty-state">No recurring payments yet.</div>';

    const transactionRows = recent.slice(0, 12);
    document.getElementById('transactionCount').textContent = `${recent.length} transactions`;
    document.getElementById('transactionRows').innerHTML = transactionRows.length ? transactionRows.map(payment => {
        const status = normalizePaymentStatus(payment.status);
        const type = payment.category || (payment.type === 'received' ? 'Milestone' : 'Fixed');
        const detail = payment.party || payment.name || payment.note || 'Payment';
        return `<tr><td>${escapeHtml(formatDate(payment.date))}</td><td>${escapeHtml(String(payment.id || '').slice(0, 9).toUpperCase())}</td><td>${escapeHtml(detail)}</td><td>${escapeHtml(type)}</td><td>${payment.type === 'sent' ? '−' : '+'}${formatMoney(payment.amount)}</td><td><span class="status-badge ${statusClass(status)}">${statusLabel(status)}</span></td><td><div class="row-actions">${status !== 'completed' ? `<button class="mark-paid-button" type="button" data-pay-transaction="${escapeHtml(payment.id)}">Mark paid</button>` : ''}<button class="delete-icon" type="button" data-delete-payment="${escapeHtml(payment.id)}" aria-label="Delete payment">${Utils.icon('trash-2')}</button></div></td></tr>`;
    }).join('') : '<tr><td colspan="7"><div class="empty-state">No transactions yet. Log a payment to get started.</div></td></tr>';
}

function renderFinanceChart(payments) {
    destroyChart('chartFinance');
    if (!window.Chart) return;
    const months = Array.from({ length: 6 }, (_, index) => new Date(new Date().getFullYear(), new Date().getMonth() - 5 + index, 1));
    const values = months.map(month => payments.filter(payment =>
        payment.type === 'received' && payment.status === 'completed' && isSameMonth(payment.date, month))
        .reduce((sum, payment) => sum + numeric(payment.amount), 0));
    state.chartFinance = new Chart(document.getElementById('financeChart').getContext('2d'), {
        type: 'line',
        data: { labels: months.map(month => month.toLocaleDateString('en-US', { month: 'short' })),
            datasets: [{ label: 'Revenue', data: values, borderColor: '#9b79ff', backgroundColor: 'rgba(139,99,255,.13)', fill: true, tension: .36, pointRadius: 3, pointBackgroundColor: '#b8a1ff', pointBorderColor: '#171425' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: item => formatMoney(item.raw) } } },
            scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: '#858094', font: { size: 8 } } },
                y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,.055)' }, border: { display: false }, ticks: { color: '#858094', font: { size: 7 }, callback: compactMoney } } } }
    });
}

function renderCalendar(tasks, applications, bills) {
    const monthDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth(), 1);
    document.getElementById('calendarMonthTitle').textContent = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const firstWeekDay = monthDate.getDay();
    const gridStart = addDays(monthDate, -firstWeekDay);
    const monthKey = `${monthDate.getFullYear()}-${monthDate.getMonth()}`;
    const events = getCalendarEvents(tasks, applications, bills);
    const todayKey = dateKey(new Date());
    const cells = Array.from({ length: 42 }, (_, index) => {
        const date = addDays(gridStart, index);
        const key = dateKey(date);
        const dayEvents = events.filter(event => event.date === key);
        return `<div class="calendar-cell ${`${date.getFullYear()}-${date.getMonth()}` !== monthKey ? 'is-outside' : ''} ${key === todayKey ? 'is-today' : ''}">
            <span class="calendar-day-number">${date.getDate()}</span>
            ${dayEvents.slice(0, 3).map(event => `<span class="calendar-event ${event.type}-event" title="${escapeHtml(event.title)}">${escapeHtml(event.title)}</span>`).join('')}
            ${dayEvents.length > 3 ? `<span class="calendar-event">+${dayEvents.length - 3} more</span>` : ''}
        </div>`;
    });
    document.getElementById('calendarGrid').innerHTML = cells.join('');

    const upcoming = events.filter(event => daysUntil(event.date) >= 0)
        .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 9);
    document.getElementById('upcomingCount').textContent = String(upcoming.length);
    document.getElementById('upcomingTimeline').innerHTML = upcoming.length ? upcoming.map(event => `<div class="timeline-item">
        <span class="timeline-time">${escapeHtml(formatDate(event.date))}</span><span class="timeline-marker ${event.type}"></span>
        <span class="timeline-copy"><strong>${escapeHtml(event.title)}</strong><small>${escapeHtml(event.detail)}</small></span>
    </div>`).join('') : '<div class="empty-state">Your schedule is clear. Add a task, interview, or payment to see it here.</div>';
}

function getCalendarEvents(tasks, applications, bills) {
    const taskEvents = tasks.filter(task => task.status !== 'Completed' && task.dueDate)
        .map(task => ({ date: dateKey(parseDate(task.dueDate)), title: task.title, detail: 'Task deadline', type: 'task' }));
    const applicationEvents = applications.filter(application => application.interviewDate || application.followUpDate)
        .map(application => ({
            date: dateKey(parseDate(application.interviewDate || application.followUpDate)),
            title: `${application.company} · ${application.role || 'Interview'}`,
            detail: 'Interview / follow-up', type: 'interview'
        }));
    const paymentEvents = bills.filter(bill => bill.nextDueDate)
        .map(bill => ({ date: dateKey(parseDate(bill.nextDueDate)), title: bill.name || bill.title, detail: 'Payment due', type: 'payment' }));
    return [...taskEvents, ...applicationEvents, ...paymentEvents].filter(event => event.date && event.date !== 'Invalid Date');
}

function renderSettings() {
    const settings = Storage.getSettings(state.user.id);
    state.settings = settings;
    const name = settings.profileName || state.user.name || '';
    document.getElementById('profileName').value = name;
    document.getElementById('profileEmail').value = settings.profileEmail || state.user.email || '';
    setAvatar(document.getElementById('settingsAvatar'), settings.avatarDataUrl, name);
    setAvatar(document.getElementById('sidebarAvatar'), settings.avatarDataUrl, name);
    document.getElementById('sidebarUserName').textContent = name || 'Your workspace';

    document.querySelectorAll('[data-setting]').forEach(input => {
        const key = input.dataset.setting;
        input.checked = settings[key] !== undefined ? Boolean(settings[key]) : key === 'darkMode' || key === 'autoSave';
    });
    document.querySelectorAll('[data-integration]').forEach(input => {
        input.checked = Boolean(settings.integrations && settings.integrations[input.dataset.integration]);
    });
    document.body.classList.toggle('light-mode', settings.darkMode === false);
}

function renderNotifications(tasks, bills) {
    const notifications = [];
    tasks.filter(task => task.status !== 'Completed' && isOverdue(task.dueDate)).slice(0, 4).forEach(task =>
        notifications.push({ title: `Overdue task: ${task.title}`, detail: `Due ${formatDate(task.dueDate)}` }));
    bills.filter(bill => daysUntil(bill.nextDueDate) <= 5).slice(0, 4).forEach(bill => {
        const days = daysUntil(bill.nextDueDate);
        notifications.push({ title: `${bill.name || bill.title} ${days < 0 ? 'is overdue' : 'is due soon'}`,
            detail: days < 0 ? `${Math.abs(days)} days overdue` : dueText(days) });
    });
    const badge = document.getElementById('notificationBadge');
    badge.textContent = String(notifications.length);
    badge.hidden = notifications.length === 0;
    document.getElementById('notificationPopover').innerHTML = `<h4>Notifications · ${notifications.length}</h4>` +
        (notifications.length ? notifications.map(item => `<div class="notification-item">${escapeHtml(item.title)}<small>${escapeHtml(item.detail)}</small></div>`).join('')
            : '<div class="popover-empty">You are all caught up.</div>');
}

function bindEvents() {
    document.addEventListener('click', handleClick);
    document.addEventListener('change', handleChange);
    document.getElementById('kanbanBoard').addEventListener('dragstart', handleDragStart);
    document.getElementById('kanbanBoard').addEventListener('dragend', handleDragEnd);
    document.getElementById('kanbanBoard').addEventListener('dragover', handleDragOver);
    document.getElementById('kanbanBoard').addEventListener('drop', handleDrop);
    document.getElementById('entryForm').addEventListener('submit', saveEntry);
    document.getElementById('closeEntryModal').addEventListener('click', closeEntryModal);
    document.getElementById('cancelEntry').addEventListener('click', closeEntryModal);
    document.getElementById('entryModal').addEventListener('click', event => {
        if (event.target.id === 'entryModal') closeEntryModal();
    });
    document.getElementById('entryType').addEventListener('change', updateEntryForm);
    document.getElementById('profileForm').addEventListener('submit', saveProfile);
    document.getElementById('avatarUpload').addEventListener('change', loadAvatar);
    document.getElementById('overviewRange').addEventListener('change', () =>
        renderOverviewChart(Storage.getTasks(state.user.id), Storage.getCompanyApplications(state.user.id), Storage.getPayments(state.user.id)));
    document.getElementById('applicationStatusFilter').addEventListener('change', event => {
        state.applicationFilter = event.target.value;
        state.applicationLimit = 12;
        renderApplicationTable(Storage.getCompanyApplications(state.user.id));
    });
    document.getElementById('applicationSearch').addEventListener('input', Utils.debounce(event => {
        state.applicationSearch = event.target.value;
        state.applicationLimit = 12;
        renderApplicationTable(Storage.getCompanyApplications(state.user.id));
    }, 180));
    document.getElementById('taskFilters').addEventListener('click', event => {
        const button = event.target.closest('[data-task-filter]');
        if (!button) return;
        state.taskFilter = button.dataset.taskFilter;
        document.querySelectorAll('[data-task-filter]').forEach(filter => filter.classList.toggle('is-active', filter === button));
        renderTaskBoard(Storage.getTasks(state.user.id));
    });
    document.getElementById('loadMoreApplications').addEventListener('click', () => {
        state.applicationLimit += 12;
        renderApplicationTable(Storage.getCompanyApplications(state.user.id));
    });
    document.getElementById('calendarPrevious').addEventListener('click', () => shiftCalendar(-1));
    document.getElementById('calendarNext').addEventListener('click', () => shiftCalendar(1));
    document.getElementById('calendarToday').addEventListener('click', () => {
        state.calendarDate = new Date();
        renderCalendar(Storage.getTasks(state.user.id), Storage.getCompanyApplications(state.user.id), normalizeRecurringBills());
    });
    document.getElementById('mobileMenuButton').addEventListener('click', toggleSidebar);
    document.getElementById('sidebarScrim').addEventListener('click', closeSidebar);
    document.getElementById('globalSearch').addEventListener('input', event => renderSearch(event.target.value));
    document.getElementById('mobileSearchButton').addEventListener('click', () => {
        if (!window.matchMedia('(max-width: 850px)').matches) {
            document.getElementById('globalSearch').focus();
            return;
        }
        if (document.querySelector('.search-wrap').classList.contains('is-search-open')) closeMobileSearch();
        else openMobileSearch();
    });
    document.addEventListener('pointerdown', event => {
        if (!document.querySelector('.search-wrap').contains(event.target)) closeMobileSearch();
        if (!event.target.closest('.sidebar-user')) closeProfileMenu();
    });
    window.addEventListener('resize', () => {
        if (!window.matchMedia('(max-width: 850px)').matches) closeMobileSearch();
    });
    document.getElementById('notificationButton').addEventListener('click', toggleNotifications);
    document.getElementById('paymentMethodButton').addEventListener('click', () =>
        showToast('No billing provider is connected. Your workspace data stays in this browser.'));
    window.addEventListener('hashchange', () => {
        const view = window.location.hash.slice(1);
        if (isValidView(view)) setView(view, false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeEntryModal();
            closeSidebar();
            closePopovers();
            closeProfileMenu();
        }
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            if (window.matchMedia('(max-width: 850px)').matches) openMobileSearch();
            else document.getElementById('globalSearch').focus();
        }
    });
}

function handleClick(event) {
    const profileMenuToggle = event.target.closest('#sidebarMoreButton');
    if (profileMenuToggle) {
        toggleProfileMenu();
        return;
    }
    const profileAction = event.target.closest('[data-profile-action]');
    if (profileAction) {
        closeProfileMenu();
        if (profileAction.dataset.profileAction === 'settings') {
            setView('settings');
            closeSidebar();
        } else if (profileAction.dataset.profileAction === 'logout') {
            Storage.logout();
            window.location.assign('auth.html?mode=login');
        }
        return;
    }
    const viewButton = event.target.closest('[data-view]');
    if (viewButton) {
        setView(viewButton.dataset.view);
        closeSidebar();
    }
    if (event.target.closest('#newEntryButton')) openEntryModal();
    const newEntry = event.target.closest('[data-new-entry]');
    if (newEntry) openEntryModal(newEntry.dataset.newEntry);

    const statusButton = event.target.closest('[data-dashboard-status]');
    if (statusButton) toggleDashboardApplicationFilter(statusButton.dataset.dashboardStatus);
    const deleteTask = event.target.closest('[data-delete-task]');
    if (deleteTask) deleteTaskRecord(deleteTask.dataset.deleteTask);
    const subtaskButton = event.target.closest('[data-toggle-subtask]');
    if (subtaskButton) advanceSubtask(subtaskButton.dataset.toggleSubtask);
    const deleteApplication = event.target.closest('[data-delete-application]');
    if (deleteApplication) deleteApplicationRecord(deleteApplication.dataset.deleteApplication);
    const editApplication = event.target.closest('[data-edit-application]');
    if (editApplication) editApplicationRecord(editApplication.dataset.editApplication);
    const deletePayment = event.target.closest('[data-delete-payment]');
    if (deletePayment) deletePaymentRecord(deletePayment.dataset.deletePayment);
    const payTransaction = event.target.closest('[data-pay-transaction]');
    if (payTransaction) markTransactionPaid(payTransaction.dataset.payTransaction);
    const payRecurring = event.target.closest('[data-pay-recurring]');
    if (payRecurring) markRecurringPaid(payRecurring.dataset.payRecurring);
    const deleteRecurring = event.target.closest('[data-delete-recurring]');
    if (deleteRecurring) deleteRecurringRecord(deleteRecurring.dataset.deleteRecurring);
}

function handleChange(event) {
    const taskStatus = event.target.closest('[data-task-status]');
    if (taskStatus) updateTaskStatus(taskStatus.dataset.taskStatus, taskStatus.value);
    const applicationStatus = event.target.closest('[data-application-status]');
    if (applicationStatus) updateApplicationStatus(applicationStatus.dataset.applicationStatus, applicationStatus.value);
    if (event.target.matches('[data-setting]')) savePreference(event.target.dataset.setting, event.target.checked);
    if (event.target.matches('[data-integration]')) saveIntegration(event.target.dataset.integration, event.target.checked);
}

function setView(view, updateHash = true) {
    if (!isValidView(view)) return;
    closeProfileMenu();
    state.view = view;
    document.querySelectorAll('[data-view-panel]').forEach(panel => {
        const active = panel.dataset.viewPanel === view;
        panel.classList.toggle('view-active', active);
        panel.hidden = !active;
    });
    document.querySelectorAll('.nav-item[data-view]').forEach(button =>
        button.classList.toggle('is-active', button.dataset.view === view));
    const pageTitles = {
        dashboard: 'Dashboard', tasks: 'Task Board', applications: 'Company Applications',
        finance: 'Payment & Finance', calendar: 'Calendar', settings: 'Settings'
    };
    document.getElementById('pageTitle').textContent = pageTitles[view];
    if (updateHash && window.location.hash !== `#${view}`) window.location.hash = view;
    if (view === 'dashboard' || view === 'finance') renderAll();
}

function isValidView(view) {
    return ['dashboard', 'tasks', 'applications', 'finance', 'calendar', 'settings'].includes(view);
}

function toggleDashboardApplicationFilter(status) {
    state.dashboardApplicationFilter = state.dashboardApplicationFilter === status ? null : status;
    renderApplicationChart(Storage.getCompanyApplications(state.user.id));
}

function updateTaskStatus(taskId, status) {
    const task = Storage.getTasks(state.user.id).find(item => String(item.id) === String(taskId));
    if (!task) return;
    task.status = status;
    if (status === 'Completed') task.completedAt = new Date().toISOString();
    else delete task.completedAt;
    Storage.updateTask(task);
    renderAll();
    showToast('Task status updated.');
}

function deleteTaskRecord(taskId) {
    if (!window.confirm('Delete this task?')) return;
    Storage.deleteTask(taskId);
    renderAll();
    showToast('Task deleted.');
}

function advanceSubtask(taskId) {
    const task = Storage.getTasks(state.user.id).find(item => String(item.id) === String(taskId));
    if (!task) return;
    const current = task.subtasks || { total: 5, completed: 0 };
    const total = Math.max(1, numeric(current.total));
    task.subtasks = { total, completed: (numeric(current.completed) + 1) % (total + 1) };
    Storage.updateTask(task);
    renderAll();
}

function updateApplicationStatus(applicationId, status) {
    const application = Storage.getCompanyApplications(state.user.id).find(item => String(item.id) === String(applicationId));
    if (!application) return;
    application.status = status;
    application.updatedAt = new Date().toISOString();
    Storage.upsertCompanyApplication(state.user.id, application);
    renderAll();
    showToast('Application status updated.');
}

function deleteApplicationRecord(applicationId) {
    if (!window.confirm('Remove this company application?')) return;
    Storage.deleteCompanyApplication(state.user.id, applicationId);
    renderAll();
    showToast('Application removed.');
}

function editApplicationRecord(applicationId) {
    const application = Storage.getCompanyApplications(state.user.id).find(item => String(item.id) === String(applicationId));
    if (!application) return;
    state.editingApplicationId = application.id;
    document.getElementById('entryType').value = 'application';
    updateEntryForm();
    document.getElementById('entryCompany').value = application.company || '';
    document.getElementById('entryRole').value = application.role || '';
    document.getElementById('entryAppliedDate').value = dateKey(parseDate(application.appliedDate || application.createdAt) || new Date());
    document.getElementById('entryAppStatus').value = displayApplicationStatus(application.status) === 'Interview' ? 'Interviewing' : displayApplicationStatus(application.status);
    document.getElementById('entrySalary').value = application.expectedSalary || '';
    document.getElementById('entryModalTitle').textContent = 'Edit application';
    document.getElementById('saveEntryButton').innerHTML = `${Utils.icon('save')}<span>Save changes</span>`;
    openEntryModal('application', true);
}

function deletePaymentRecord(paymentId) {
    if (!window.confirm('Delete this payment record?')) return;
    Storage.deletePayment(state.user.id, paymentId);
    renderAll();
    showToast('Payment record deleted.');
}

function markTransactionPaid(paymentId) {
    const payment = Storage.getPayments(state.user.id).find(item => String(item.id) === String(paymentId));
    if (!payment) return;
    payment.status = 'completed';
    payment.paidAt = new Date().toISOString();
    Storage.upsertPayment(state.user.id, payment);
    renderAll();
    showToast('Payment marked as paid.');
}

function markRecurringPaid(billId) {
    const bills = Storage.getRecurringBills(state.user.id);
    const bill = bills.find(item => String(item.id) === String(billId));
    if (!bill) return;
    const today = new Date();
    Storage.upsertPayment(state.user.id, {
        id: Utils.generateId(),
        userId: state.user.id,
        type: 'sent',
        party: bill.name || bill.title,
        amount: numeric(bill.amount),
        date: dateKey(today),
        category: bill.category || 'Fixed',
        method: 'Manual',
        status: 'completed',
        note: `Recurring payment (${bill.frequency})`,
        createdAt: today.toISOString()
    });
    const due = parseDate(bill.nextDueDate) || today;
    advanceDueDate(due, bill.frequency);
    bill.nextDueDate = dateKey(due);
    bill.status = 'Paid';
    bill.lastPaidAt = dateKey(today);
    Storage.upsertRecurringBill(state.user.id, bill);
    const history = Storage.get('smarttask_finance_history') || {};
    const userHistory = Array.isArray(history[state.user.id]) ? history[state.user.id] : [];
    history[state.user.id] = [Storage.getPayments(state.user.id)[0], ...userHistory];
    Storage.set('smarttask_finance_history', history);
    renderAll();
    showToast(`Payment recorded. Next due ${formatDate(bill.nextDueDate)}.`);
}

function deleteRecurringRecord(billId) {
    if (!window.confirm('Delete this recurring payment?')) return;
    Storage.deleteRecurringBill(state.user.id, billId);
    renderAll();
    showToast('Recurring payment removed.');
}

function openEntryModal(type = null, editing = false) {
    const modal = document.getElementById('entryModal');
    state.editingApplicationId = editing ? state.editingApplicationId : null;
    if (!editing) {
        document.getElementById('entryForm').reset();
        document.getElementById('entryModalTitle').textContent = 'Create a new entry';
        document.getElementById('saveEntryButton').innerHTML = `${Utils.icon('plus')}<span>Add entry</span>`;
        document.getElementById('entryTaskDue').value = dateKey(addDays(new Date(), 1));
        document.getElementById('entryAppliedDate').value = dateKey(new Date());
        document.getElementById('entryPaymentDate').value = dateKey(new Date());
        document.getElementById('entryTaskStatus').value = 'Pending';
        document.getElementById('entryAppStatus').value = 'Applied';
        document.getElementById('entryPaymentStatus').value = 'completed';
        document.getElementById('entryPaymentFrequency').value = 'once';
    }
    const contextType = type || ({ tasks: 'task', applications: 'application', finance: 'payment' }[state.view] || 'task');
    document.getElementById('entryType').value = contextType;
    updateEntryForm();
    modal.hidden = false;
    document.body.classList.add('modal-open');
    state.releaseModalFocus = Utils.trapModalFocus(modal);
}

function closeEntryModal() {
    const modal = document.getElementById('entryModal');
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    state.releaseModalFocus();
    state.editingApplicationId = null;
    document.getElementById('newEntryButton').focus();
}

function updateEntryForm() {
    const type = document.getElementById('entryType').value;
    document.querySelectorAll('[data-form-fields]').forEach(section => {
        const visible = section.dataset.formFields === type;
        section.hidden = !visible;
        section.querySelectorAll('input,select').forEach(input => {
            input.required = visible && ['entryTaskTitle', 'entryTaskDue', 'entryCompany', 'entryRole',
                'entryAppliedDate', 'entryPaymentName', 'entryPaymentAmount', 'entryPaymentDate'].includes(input.id);
        });
    });
}

function saveEntry(event) {
    event.preventDefault();
    const type = document.getElementById('entryType').value;
    const now = new Date();
    if (type === 'task') {
        const task = {
            id: Utils.generateId(),
            userId: state.user.id,
            title: document.getElementById('entryTaskTitle').value.trim(),
            description: '',
            category: 'General',
            dueDate: document.getElementById('entryTaskDue').value,
            priority: document.getElementById('entryTaskPriority').value,
            status: document.getElementById('entryTaskStatus').value,
            subtasks: { total: 0, completed: 0 },
            createdAt: now.toISOString()
        };
        Storage.addTask(task);
    } else if (type === 'application') {
        const application = {
            id: state.editingApplicationId || Utils.generateId(),
            company: document.getElementById('entryCompany').value.trim(),
            role: document.getElementById('entryRole').value.trim(),
            appliedDate: document.getElementById('entryAppliedDate').value,
            status: document.getElementById('entryAppStatus').value,
            expectedSalary: document.getElementById('entrySalary').value.trim(),
            location: 'Remote',
            createdAt: now.toISOString(),
            updatedAt: now.toISOString()
        };
        Storage.upsertCompanyApplication(state.user.id, application);
    } else {
        const frequency = document.getElementById('entryPaymentFrequency').value;
        const title = document.getElementById('entryPaymentName').value.trim();
        const amount = Number(document.getElementById('entryPaymentAmount').value);
        const date = document.getElementById('entryPaymentDate').value;
        const typeValue = document.getElementById('entryPaymentType').value;
        const status = document.getElementById('entryPaymentStatus').value;
        if (frequency === 'once') {
            Storage.upsertPayment(state.user.id, {
                id: Utils.generateId(),
                userId: state.user.id,
                party: title,
                amount,
                type: typeValue,
                date,
                category: document.getElementById('entryPaymentType').value === 'received' ? 'Milestone' : 'Fixed',
                method: 'Manual',
                status,
                note: title,
                createdAt: now.toISOString()
            });
        } else {
            const frequencyName = capitalize(frequency);
            Storage.upsertRecurringBill(state.user.id, {
                id: Utils.generateId(),
                userId: state.user.id,
                name: title,
                title,
                amount,
                frequency: frequencyName,
                startDate: dateKey(now),
                nextDueDate: date,
                status: daysUntil(date) <= 5 ? 'Pending' : 'Scheduled',
                category: 'Fixed'
            });
        }
    }
    closeEntryModal();
    document.getElementById('entryForm').reset();
    state.settings = Storage.getSettings(state.user.id);
    renderAll();
    showToast(`${type === 'task' ? 'Task' : type === 'application' ? 'Application' : 'Payment'} saved.`);
}

function saveProfile(event) {
    event.preventDefault();
    const name = document.getElementById('profileName').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    if (!name) return;
    const settings = Storage.getSettings(state.user.id);
    Storage.saveSettings(state.user.id, { ...settings, profileName: name, profileEmail: email });
    state.user = { ...state.user, name, email };
    if (!Storage.isGuestUser(state.user)) {
        Storage.setCurrentUser(state.user);
        const users = Storage.getUsers();
        const index = users.findIndex(item => item.id === state.user.id);
        if (index >= 0) {
            users[index] = { ...users[index], name, email: Storage.normalizeEmail(email) };
            Storage.set(Storage.KEYS.USERS, users);
        }
    }
    document.getElementById('profileSaveStatus').textContent = 'Saved just now';
    updateIdentity();
    renderSettings();
    showToast('Profile saved.');
}

function loadAvatar(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 1024 * 1024) {
        showToast('Choose a PNG, JPG, or WEBP image under 1 MB.', true);
        event.target.value = '';
        return;
    }
    const reader = new FileReader();
    reader.addEventListener('load', () => {
        const settings = Storage.getSettings(state.user.id);
        Storage.saveSettings(state.user.id, { ...settings, avatarDataUrl: String(reader.result) });
        renderSettings();
        updateIdentity();
        showToast('Avatar updated.');
    });
    reader.addEventListener('error', () => showToast('The avatar could not be loaded.', true));
    reader.readAsDataURL(file);
}

function savePreference(key, value) {
    const settings = Storage.getSettings(state.user.id);
    Storage.saveSettings(state.user.id, { ...settings, [key]: value });
    state.settings = Storage.getSettings(state.user.id);
    document.body.classList.toggle('light-mode', key === 'darkMode' ? !value : state.settings.darkMode === false);
    showToast('Preference saved.');
}

function saveIntegration(name, connected) {
    const settings = Storage.getSettings(state.user.id);
    const integrations = { ...(settings.integrations || {}), [name]: connected };
    Storage.saveSettings(state.user.id, { ...settings, integrations });
    showToast(`${capitalize(name)} ${connected ? 'enabled' : 'disabled'} for this workspace.`);
}

function setAvatar(container, imageData, name) {
    if (imageData) {
        container.innerHTML = `<img src="${escapeHtml(imageData)}" alt="">`;
        return;
    }
    container.textContent = String(name || 'U').trim().charAt(0).toUpperCase() || 'U';
}

function renderSearch(query) {
    const popover = document.getElementById('searchPopover');
    const value = query.trim().toLowerCase();
    if (!value) { popover.hidden = true; return; }
    const results = [
        ...Storage.getTasks(state.user.id).map(item => ({ title: item.title, detail: `Task · ${item.status}`, view: 'tasks' })),
        ...Storage.getCompanyApplications(state.user.id).map(item => ({ title: item.company, detail: `Application · ${item.role || item.status}`, view: 'applications' })),
        ...Storage.getPayments(state.user.id).map(item => ({ title: item.party || item.note || 'Payment', detail: `Payment · ${formatMoney(item.amount)}`, view: 'finance' }))
    ].filter(item => `${item.title} ${item.detail}`.toLowerCase().includes(value)).slice(0, 8);
    popover.innerHTML = results.length
        ? results.map(item => `<button class="search-result" type="button" role="option" data-search-view="${item.view}">${escapeHtml(item.title)}<small>${escapeHtml(item.detail)}</small></button>`).join('')
        : '<div class="popover-empty">No matching entries found.</div>';
    popover.hidden = false;
    popover.querySelectorAll('[data-search-view]').forEach(button => button.addEventListener('click', () => {
        setView(button.dataset.searchView);
        popover.hidden = true;
        document.getElementById('globalSearch').value = '';
        closeMobileSearch();
    }, { once: true }));
}

function toggleNotifications() {
    const popover = document.getElementById('notificationPopover');
    popover.hidden = !popover.hidden;
    document.getElementById('notificationButton').setAttribute('aria-expanded', String(!popover.hidden));
}

function closePopovers() {
    document.getElementById('notificationPopover').hidden = true;
    document.getElementById('notificationButton').setAttribute('aria-expanded', 'false');
    document.getElementById('searchPopover').hidden = true;
    closeMobileSearch();
}

function openMobileSearch() {
    document.querySelector('.search-wrap').classList.add('is-search-open');
    document.getElementById('mobileSearchButton').setAttribute('aria-label', 'Close search');
    document.getElementById('globalSearch').focus();
}

function closeMobileSearch() {
    const searchWrap = document.querySelector('.search-wrap');
    if (!searchWrap.classList.contains('is-search-open')) return;
    searchWrap.classList.remove('is-search-open');
    document.getElementById('mobileSearchButton').setAttribute('aria-label', 'Search');
    document.getElementById('globalSearch').blur();
    document.getElementById('searchPopover').hidden = true;
}

function toggleSidebar() {
    const open = document.body.classList.toggle('sidebar-open');
    document.getElementById('sidebarScrim').hidden = !open;
    document.getElementById('mobileMenuButton').setAttribute('aria-expanded', String(open));
    document.getElementById('mobileMenuButton').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function closeSidebar() {
    document.body.classList.remove('sidebar-open');
    document.getElementById('sidebarScrim').hidden = true;
    document.getElementById('mobileMenuButton').setAttribute('aria-expanded', 'false');
}

function shiftCalendar(step) {
    state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() + step, 1);
    renderCalendar(Storage.getTasks(state.user.id), Storage.getCompanyApplications(state.user.id), normalizeRecurringBills());
}

function handleDragStart(event) {
    const card = event.target.closest('.task-card');
    if (!card) return;
    event.dataTransfer.setData('text/plain', card.dataset.taskId);
    event.dataTransfer.effectAllowed = 'move';
    card.classList.add('is-dragging');
}

function handleDragEnd(event) {
    const card = event.target.closest('.task-card');
    if (card) card.classList.remove('is-dragging');
    document.querySelectorAll('.kanban-column.is-drop-target').forEach(column => column.classList.remove('is-drop-target'));
}

function handleDragOver(event) {
    const column = event.target.closest('.kanban-column');
    if (!column) return;
    event.preventDefault();
    column.classList.add('is-drop-target');
}

function handleDrop(event) {
    const column = event.target.closest('.kanban-column');
    if (!column) return;
    event.preventDefault();
    const taskId = event.dataTransfer.getData('text/plain');
    const task = Storage.getTasks(state.user.id).find(item => String(item.id) === String(taskId));
    if (task) updateTaskStatus(task.id, column.dataset.dropStatus);
}

function destroyChart(chartName) {
    if (state[chartName]) {
        state[chartName].destroy();
        state[chartName] = null;
    }
}

function showToast(message, isError = false) {
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    if (isError) {
        toast.style.borderColor = 'rgba(239,106,117,.3)';
        toast.style.color = '#ffe5e7';
        toast.style.background = '#2a191f';
    }
    toast.textContent = message;
    document.getElementById('toastRegion').appendChild(toast);
    window.setTimeout(() => toast.remove(), 3200);
}

function advanceDueDate(date, frequency) {
    const normalized = String(frequency || '').toLowerCase();
    if (normalized.includes('week')) { date.setDate(date.getDate() + 7); return; }
    const months = normalized.includes('quarter') ? 3 : normalized.includes('year') ? 12 : 1;
    const day = date.getDate();
    date.setDate(1);
    date.setMonth(date.getMonth() + months);
    date.setDate(Math.min(day, new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()));
}

function countApplicationStatus(applications, statusName) {
    const group = APPLICATION_STATUSES.find(status => status.name === statusName);
    return group ? applications.filter(item => group.aliases.includes(normalizeApplicationStatus(item.status))).length : 0;
}

function normalizeApplicationStatus(value) {
    const normalized = String(value || '').trim().toLowerCase();
    return normalized === 'final round' || normalized === 'technical' ? normalized :
        normalized === 'interviewing' ? 'interviewing' :
            normalized === 'screening' ? 'screening' :
                normalized;
}

function displayApplicationStatus(value) {
    const normalized = String(value || '').toLowerCase();
    const group = APPLICATION_STATUSES.find(status => status.aliases.includes(normalized));
    return group ? group.name : 'Applied';
}

function statusClass(status) {
    const normalized = String(status || '').toLowerCase();
    if (normalized === 'interview' || normalized === 'interviewing') return 'due-later';
    if (normalized === 'completed' || normalized === 'paid') return 'paid';
    if (normalized === 'failed') return 'rejected';
    return normalized;
}

function statusLabel(status) {
    const labels = { completed: 'Paid', pending: 'Pending', scheduled: 'Scheduled', failed: 'Failed' };
    return labels[status] || capitalize(status);
}

function normalizePaymentStatus(status) {
    const normalized = String(status || '').toLowerCase();
    return normalized === 'paid' ? 'completed' : normalized;
}

function frequencyUnit(frequency) {
    const value = String(frequency || '').toLowerCase();
    return value.includes('week') ? 'wk' : value.includes('quarter') ? 'qtr' : value.includes('year') ? 'yr' : 'mo';
}

function dueText(days) {
    if (!Number.isFinite(days)) return 'Date unavailable';
    if (days < 0) return `${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'} overdue`;
    if (days === 0) return 'Due today';
    return `Due in ${days} days`;
}

function isSameMonth(value, reference) {
    const date = parseDate(value);
    return Boolean(date && date.getFullYear() === reference.getFullYear() && date.getMonth() === reference.getMonth());
}

function isOverdue(value) {
    return daysUntil(value) < 0;
}

function daysUntil(value) {
    const date = parseDate(value);
    if (!date) return Infinity;
    const today = parseDate(dateKey(new Date()));
    return Math.round((date.getTime() - today.getTime()) / 86400000);
}

function parseDate(value) {
    if (!value) return null;
    const date = new Date(String(value).includes('T') ? value : `${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? null : date;
}

function dateKey(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function addDays(date, amount) {
    const result = new Date(date);
    result.setDate(result.getDate() + amount);
    return result;
}

function formatDate(value) {
    const date = parseDate(value);
    return date ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
}

function formatMoney(value) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(numeric(value));
}

function compactMoney(value) {
    const amount = numeric(value);
    return amount >= 1000 ? `$${(amount / 1000).toFixed(amount >= 10000 ? 0 : 1)}k` : `$${amount}`;
}

function numeric(value) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
}

function capitalize(value) {
    const text = String(value || '');
    return text ? text.charAt(0).toUpperCase() + text.slice(1).toLowerCase() : '';
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
}
