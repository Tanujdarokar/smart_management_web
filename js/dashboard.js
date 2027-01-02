import Storage from './storage.js';
import Utils from './utils.js';

const APPLICATION_STATUSES = [
    { label: 'Applied', color: '#8b65ff', matches: ['applied', 'screening', 'interested'] },
    { label: 'Interview', color: '#38bdf8', matches: ['interviewing', 'technical', 'final round'] },
    { label: 'Offer', color: '#10b981', matches: ['offer', 'accepted'] },
    { label: 'Rejected', color: '#ef4444', matches: ['rejected', 'withdrawn'] }
];

let user;
let overviewChart;
let applicationsChart;
let selectedApplicationStatus = null;
let releaseModalFocus = () => {};

document.addEventListener('DOMContentLoaded', initializeDashboard);

function initializeDashboard() {
    user = Storage.getCurrentUser() || Storage.getGuestUser();
    Utils.renderSidebar('dashboard');
    if (localStorage.getItem('smarttask_sidebar_collapsed') === 'true') {
        document.body.classList.add('sidebar-collapsed');
    }
    updateSidebarToggleLabel();
    seedFirstVisitData();
    updateHeader();
    renderDashboard();
    bindEvents();
}

function seedFirstVisitData() {
    const marker = `smarttask_dashboard_seeded_${user.id}`;
    if (localStorage.getItem(marker)) return;

    const today = dateKey(new Date());
    const ago = days => dateKey(addDays(new Date(), -days));
    const soon = days => dateKey(addDays(new Date(), days));
    const tasks = Storage.getTasks(user.id);
    if (tasks.length === 0) {
        [
            { title: 'Plan the next product sprint', status: 'Completed', dueDate: ago(18), completedAt: ago(18), category: 'Planning' },
            { title: 'Polish the onboarding flow', status: 'Completed', dueDate: ago(12), completedAt: ago(12), category: 'Design' },
            { title: 'Review Q3 project milestones', status: 'Completed', dueDate: ago(7), completedAt: ago(7), category: 'Work' },
            { title: 'Share the weekly progress update', status: 'In Progress', dueDate: soon(2), category: 'Work' },
            { title: 'Prepare customer interview notes', status: 'Pending', dueDate: soon(5), category: 'Research' },
            { title: 'Update the portfolio case study', status: 'Pending', dueDate: soon(1), category: 'Career' }
        ].forEach((task, index) => Storage.addTask({
            ...task,
            id: Utils.generateId(),
            userId: user.id,
            description: '',
            priority: index === 5 ? 'High' : 'Medium',
            tags: '',
            createdAt: new Date(Date.now() - (index + 2) * 86400000).toISOString()
        }));
    }

    const applications = Storage.getCompanyApplications(user.id);
    if (applications.length === 0) {
        [
            ['Northstar Studio', 'Product Designer', 'Applied', 14],
            ['Lumen Labs', 'UX Engineer', 'Interviewing', 9],
            ['Forma', 'Design Systems Lead', 'Offer', 5],
            ['Daybreak', 'Senior Product Designer', 'Rejected', 25]
        ].forEach(([company, role, status, daysAgo]) => {
            Storage.upsertCompanyApplication(user.id, {
                id: Utils.generateId(),
                company,
                role,
                status,
                appliedDate: ago(daysAgo),
                createdAt: new Date(Date.now() - daysAgo * 86400000).toISOString(),
                pinned: false,
                location: 'Remote'
            });
        });
    }

    const payments = Storage.getPayments(user.id);
    if (payments.length === 0) {
        [
            { party: 'Studio retainer', amount: 2450, type: 'received', daysAgo: 4 },
            { party: 'Workspace rent', amount: 1250, type: 'sent', daysAgo: 13 },
            { party: 'Design project', amount: 980, type: 'received', daysAgo: 37 },
            { party: 'Cloud hosting', amount: 84, type: 'sent', daysAgo: 64 },
            { party: 'Consulting project', amount: 1750, type: 'received', daysAgo: 96 }
        ].forEach(payment => Storage.upsertPayment(user.id, {
            id: Utils.generateId(),
            userId: user.id,
            party: payment.party,
            amount: payment.amount,
            type: payment.type,
            date: ago(payment.daysAgo),
            category: payment.type === 'sent' ? 'Subscription' : 'Freelance',
            method: 'Bank Transfer',
            status: 'completed',
            createdAt: new Date(Date.now() - payment.daysAgo * 86400000).toISOString()
        }));
    }

    const bills = Storage.getRecurringBills(user.id);
    if (bills.length === 0) {
        [
            { name: 'Studio rent', amount: 1250, frequency: 'Monthly', dueIn: 2, icon: 'house' },
            { name: 'Design toolkit', amount: 48, frequency: 'Monthly', dueIn: 11, icon: 'palette' },
            { name: 'Cloud infrastructure', amount: 220, frequency: 'Quarterly', dueIn: 19, icon: 'cloud' }
        ].forEach(bill => Storage.upsertRecurringBill(user.id, {
            id: Utils.generateId(),
            name: bill.name,
            amount: bill.amount,
            frequency: bill.frequency,
            startDate: today,
            nextDueDate: soon(bill.dueIn),
            status: bill.dueIn <= 5 ? 'Pending' : 'Scheduled',
            category: 'Subscription',
            icon: bill.icon
        }));
    }

    localStorage.setItem(marker, 'true');
}

function updateHeader() {
    const displayName = user.isGuest || user.guest ? 'Your workspace' : (user.name || 'Your workspace');
    const firstName = displayName.split(/\s+/)[0];
    document.getElementById('profileName').textContent = displayName;
    document.getElementById('profileAvatar').textContent = firstName.charAt(0).toUpperCase() || 'U';

    const now = new Date();
    const dateText = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    document.getElementById('topbarDate').textContent = dateText;
    document.getElementById('welcomeDate').textContent = now.toLocaleDateString('en-US', {
        weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
    }).toUpperCase();
    document.getElementById('footerYear').textContent = `· ${now.getFullYear()}`;
}

function renderDashboard() {
    const tasks = Storage.getTasks(user.id);
    const applications = Storage.getCompanyApplications(user.id);
    const payments = Storage.getPayments(user.id);
    const bills = normalizeRecurringBills(Storage.getRecurringBills(user.id));
    renderKpis(tasks, applications, payments, bills);
    renderOverviewChart(tasks, applications, payments);
    renderApplicationChart(applications);
    renderTaskProgress(tasks);
    renderRecurringPayments(bills);
    renderNotifications(tasks, bills);
}

function renderKpis(tasks, applications, payments, bills) {
    const paidTransactions = payments.filter(payment => payment.status !== 'failed');
    const totalPayments = paidTransactions.reduce((total, payment) => total + (Number(payment.amount) || 0), 0);
    const completed = tasks.filter(task => task.status === 'Completed').length;
    const completionRate = tasks.length ? Math.round(completed / tasks.length * 100) : 0;

    document.getElementById('kpiPayments').textContent = formatMoney(totalPayments);
    document.getElementById('kpiPaymentsCaption').textContent = `${paidTransactions.length} transactions recorded`;
    document.getElementById('kpiTasks').textContent = String(completed);
    document.getElementById('kpiTasksCaption').textContent = `${tasks.length} tasks in your workspace`;
    document.getElementById('kpiApplications').textContent = String(applications.length);
    document.getElementById('kpiApplicationsCaption').textContent = 'Across your career pipeline';
    document.getElementById('kpiCompletion').textContent = `${completionRate}%`;
    document.getElementById('kpiCompletionCaption').textContent = completionRate >= 70 ? 'You are on a roll' : `${tasks.length - completed} tasks still in progress`;

    const overdue = tasks.filter(task => task.status !== 'Completed' && isPast(task.dueDate)).length;
    const dueSoon = bills.filter(bill => dayDifference(bill.nextDueDate) <= 5).length;
    const statusText = overdue ? `${overdue} overdue task${overdue === 1 ? '' : 's'} need attention` :
        dueSoon ? `${dueSoon} payment${dueSoon === 1 ? '' : 's'} coming up soon` :
            tasks.length ? 'You’re right on track' : 'Ready when you are';
    const status = document.getElementById('welcomeStatus');
    status.lastElementChild.textContent = statusText;
    status.classList.toggle('welcome-status-alert', overdue > 0);
}

function renderOverviewChart(tasks, applications, payments) {
    const period = document.getElementById('timeframeSelect').value;
    const buckets = getChartBuckets(period);
    const totals = buckets.map(bucket => ({
        label: bucket.label,
        payments: 0,
        tasks: 0,
        applications: 0
    }));
    const addToBucket = (date, field, amount = 1) => {
        const key = bucketKey(date, period);
        const match = buckets.findIndex(bucket => bucket.key === key);
        if (match !== -1) totals[match][field] += amount;
    };

    payments.filter(payment => payment.status !== 'failed').forEach(payment =>
        addToBucket(payment.date, 'payments', Number(payment.amount) || 0));
    tasks.filter(task => task.status === 'Completed').forEach(task =>
        addToBucket(task.completedAt || task.createdAt || task.dueDate, 'tasks'));
    applications.forEach(application =>
        addToBucket(application.appliedDate || application.createdAt, 'applications'));

    const chartWrap = document.querySelector('.overview-chart-wrap');
    const unavailableMessage = chartWrap.querySelector('.chart-unavailable');
    if (unavailableMessage) unavailableMessage.remove();
    const context = document.getElementById('overviewChart').getContext('2d');
    if (overviewChart) overviewChart.destroy();
    if (typeof Chart === 'undefined') {
        const message = document.createElement('p');
        message.className = 'application-empty chart-unavailable';
        message.textContent = 'Charts are unavailable. Check your connection and reload to try again.';
        chartWrap.appendChild(message);
        return;
    }

    overviewChart = new Chart(context, {
        type: 'bar',
        data: {
            labels: totals.map(item => item.label),
            datasets: [
                { label: 'Payments', data: totals.map(item => Math.round(item.payments)), yAxisID: 'currency', backgroundColor: '#8b65ff', borderRadius: 4, maxBarThickness: 17 },
                { label: 'Tasks completed', data: totals.map(item => item.tasks), yAxisID: 'count', backgroundColor: '#38bdf8', borderRadius: 4, maxBarThickness: 17 },
                { label: 'Applications', data: totals.map(item => item.applications), yAxisID: 'count', backgroundColor: '#ffb347', borderRadius: 4, maxBarThickness: 17 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#201e2c',
                    borderColor: 'rgba(255,255,255,.1)',
                    borderWidth: 1,
                    titleColor: '#f3f0fa',
                    bodyColor: '#c8c4d2',
                    padding: 10,
                    callbacks: { label: item => item.dataset.yAxisID === 'currency'
                        ? `${item.dataset.label}: ${formatMoney(item.raw)}`
                        : `${item.dataset.label}: ${item.raw}` }
                }
            },
            scales: {
                x: { grid: { display: false }, border: { display: false }, ticks: { color: '#817d90', font: { family: 'Inter', size: 9 }, maxRotation: 0 } },
                currency: {
                    type: 'linear', position: 'left', beginAtZero: true,
                    grid: { color: 'rgba(255,255,255,.055)', drawTicks: false },
                    border: { display: false },
                    ticks: { color: '#817d90', padding: 8, font: { family: 'Inter', size: 8 }, callback: value => compactMoney(value) }
                },
                count: {
                    type: 'linear', position: 'right', beginAtZero: true,
                    grid: { drawOnChartArea: false }, border: { display: false },
                    ticks: { color: '#817d90', padding: 7, precision: 0, font: { family: 'Inter', size: 8 } }
                }
            }
        }
    });
}

function getChartBuckets(period) {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (period === 'week') {
        const mondayOffset = (startOfDay.getDay() + 6) % 7;
        const monday = addDays(startOfDay, -mondayOffset);
        return Array.from({ length: 7 }, (_, index) => {
            const day = addDays(monday, index);
            return { key: dateKey(day), label: day.toLocaleDateString('en-US', { weekday: 'short' }) };
        });
    }
    if (period === 'month') {
        const weeks = Math.ceil(new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() / 7);
        return Array.from({ length: weeks }, (_, index) => ({
            key: `${now.getFullYear()}-${now.getMonth()}-${index}`,
            label: `Week ${index + 1}`
        }));
    }
    return Array.from({ length: 6 }, (_, index) => {
        const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
        return {
            key: `${date.getFullYear()}-${date.getMonth()}`,
            label: date.toLocaleDateString('en-US', { month: 'short' })
        };
    });
}

function bucketKey(dateValue, period) {
    const date = parseDate(dateValue);
    if (!date) return '';
    if (period === 'week') return dateKey(date);
    if (period === 'month') return `${date.getFullYear()}-${date.getMonth()}-${Math.floor((date.getDate() - 1) / 7)}`;
    return `${date.getFullYear()}-${date.getMonth()}`;
}

function renderApplicationChart(applications) {
    const counts = APPLICATION_STATUSES.map(status =>
        applications.filter(application => status.matches.includes(String(application.status || '').toLowerCase())).length);
    document.getElementById('donutTotal').textContent = String(applications.length);

    const legend = document.getElementById('applicationLegend');
    legend.innerHTML = APPLICATION_STATUSES.map((status, index) => {
        const percentage = applications.length ? Math.round(counts[index] / applications.length * 100) : 0;
        const selected = selectedApplicationStatus === status.label;
        return `<button type="button" data-application-status="${status.label}" class="${selected ? 'is-selected' : ''}" aria-pressed="${selected}">
            <i class="app-legend-dot" style="background:${status.color}"></i>
            <span class="app-legend-name">${status.label}</span>
            <span class="app-legend-value">${percentage}% <small>(${counts[index]})</small></span>
        </button>`;
    }).join('');

    renderApplicationFocus(applications, counts);
    const canvas = document.getElementById('applicationsChart');
    if (applicationsChart) applicationsChart.destroy();
    if (typeof Chart === 'undefined') return;
    applicationsChart = new Chart(canvas.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: APPLICATION_STATUSES.map(status => status.label),
            datasets: [{
                data: counts,
                backgroundColor: APPLICATION_STATUSES.map(status =>
                    selectedApplicationStatus && selectedApplicationStatus !== status.label ? `${status.color}45` : status.color),
                hoverBackgroundColor: APPLICATION_STATUSES.map(status => status.color),
                borderWidth: 2,
                borderColor: '#171624',
                hoverOffset: 5,
                spacing: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '77%',
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#201e2c',
                    titleColor: '#f3f0fa',
                    bodyColor: '#c8c4d2',
                    callbacks: { label: item => `${item.label}: ${item.raw} (${applications.length ? Math.round(item.raw / applications.length * 100) : 0}%)` }
                }
            },
            onClick: (_event, elements) => {
                if (elements.length) toggleApplicationStatus(APPLICATION_STATUSES[elements[0].index].label);
            }
        }
    });
}

function renderApplicationFocus(applications, counts) {
    const container = document.getElementById('applicationFocus');
    const selected = APPLICATION_STATUSES.find(status => status.label === selectedApplicationStatus);
    const matching = selected
        ? applications.filter(application => selected.matches.includes(String(application.status || '').toLowerCase()))
        : applications;
    const label = selected ? `${selected.label} applications` : 'Recent applications';
    const names = matching.slice(0, 3).map(application => `${application.company || 'Company'} · ${application.role || application.status || 'Application'}`);
    const matchingCount = selected ? counts[APPLICATION_STATUSES.indexOf(selected)] : applications.length;
    container.innerHTML = `<div class="application-focus-title">${label} · ${matchingCount}</div>` +
        (names.length
            ? `<div class="application-focus-list">${names.map(name => `<span title="${escapeHtml(name)}">${escapeHtml(name)}</span>`).join('')}</div>`
            : '<div class="application-empty">No applications in this status yet.</div>');
}

function toggleApplicationStatus(status) {
    selectedApplicationStatus = selectedApplicationStatus === status ? null : status;
    renderApplicationChart(Storage.getCompanyApplications(user.id));
}

function renderTaskProgress(tasks) {
    const completed = tasks.filter(task => task.status === 'Completed').length;
    const pending = tasks.filter(task => task.status === 'Pending').length;
    const inProgress = tasks.filter(task => task.status === 'In Progress').length;
    const overdue = tasks.filter(task => task.status !== 'Completed' && isPast(task.dueDate)).length;
    const total = tasks.length;
    const percent = total ? Math.round(completed / total * 100) : 0;
    document.getElementById('overallProgressPercent').textContent = `${percent}%`;
    document.getElementById('overallProgressBar').setAttribute('aria-valuenow', String(percent));
    document.getElementById('overallProgressFill').style.width = `${percent}%`;
    document.getElementById('completedCount').textContent = String(completed);
    document.getElementById('pendingCount').textContent = String(pending);
    document.getElementById('inProgressCount').textContent = String(inProgress);
    document.getElementById('overdueCount').textContent = overdue ? `· ${overdue} overdue` : '';
    setProgress('completedFill', completed, total);
    setProgress('pendingFill', pending, total);
    setProgress('inProgressFill', inProgress, total);
    document.getElementById('progressFooterText').textContent = total
        ? `${completed} of ${total} tasks completed${overdue ? ` · ${overdue} overdue` : ''}.`
        : 'Every completed task is a win.';
}

function setProgress(id, value, total) {
    document.getElementById(id).style.width = `${total ? value / total * 100 : 0}%`;
}

function renderRecurringPayments(bills) {
    const container = document.getElementById('recurringList');
    const sorted = [...bills].sort((first, second) =>
        (first.nextDueDate || '').localeCompare(second.nextDueDate || ''));
    const total = sorted.reduce((sum, bill) => sum + (Number(bill.amount) || 0), 0);
    document.getElementById('financeTotal').textContent = `${formatMoney(total)} scheduled`;
    document.getElementById('financeSummaryText').textContent = `${sorted.length} recurring ${sorted.length === 1 ? 'payment' : 'payments'}`;
    if (!sorted.length) {
        container.innerHTML = '<div class="recurring-empty">No recurring payments yet. Add one to keep your schedule handy.</div>';
        return;
    }

    container.innerHTML = sorted.map(bill => {
        const dueIn = dayDifference(bill.nextDueDate);
        const dueLabel = dueIn < 0 ? 'Overdue' : dueIn === 0 ? 'Due today' : `Due in ${dueIn} days`;
        const paidToday = bill.status === 'Paid' && bill.lastPaidAt === dateKey(new Date());
        const status = paidToday ? 'Paid' : dueIn <= 5 ? 'Pending' : 'Scheduled';
        const statusClass = `status-${status.toLowerCase()}`;
        const icon = Utils.iconFor(bill.icon || (String(bill.name || '').toLowerCase().includes('rent') ? 'house' : 'repeat'), 'repeat');
        return `<article class="recurring-item">
            <div class="recurring-main">
                <span class="recurring-icon" aria-hidden="true">${icon}</span>
                <div class="recurring-copy">
                    <strong title="${escapeHtml(bill.name || bill.title || 'Recurring payment')}">${escapeHtml(bill.name || bill.title || 'Recurring payment')}</strong>
                    <span>${escapeHtml(capitalize(bill.frequency || 'Monthly'))} · ${dueLabel}</span>
                </div>
            </div>
            <div class="recurring-meta">
                <span class="recurring-amount">${formatMoney(Number(bill.amount) || 0)}<small>/${frequencyUnit(bill.frequency)}</small></span>
                <svg class="sparkline" viewBox="0 0 40 18" aria-hidden="true"><path d="M1 14 7 11 12 13 18 6 24 9 30 4 39 6"/></svg>
                <span class="schedule-status ${statusClass}">${status}</span>
                ${status === 'Pending' ? `<button class="mark-paid-button" type="button" data-pay-bill="${escapeHtml(bill.id)}">Mark paid</button>` : ''}
            </div>
        </article>`;
    }).join('');
}

function normalizeRecurringBills(bills) {
    let changed = false;
    const today = dateKey(new Date());
    const normalized = bills.map(bill => {
        const next = { ...bill };
        if (!next.title) {
            next.title = next.name || 'Recurring payment';
            changed = true;
        }
        if (!next.name) {
            next.name = next.title;
            changed = true;
        }
        if (!next.startDate) {
            next.startDate = next.nextDueDate || today;
            changed = true;
        }
        const dueIn = dayDifference(next.nextDueDate);
        const status = next.status === 'Paid' && next.lastPaidAt === today
            ? 'Paid'
            : dueIn <= 5 ? 'Pending' : 'Scheduled';
        if (next.status !== status) {
            next.status = status;
            changed = true;
        }
        return next;
    });
    if (changed) Storage.saveRecurringBills(user.id, normalized);
    return normalized;
}

function markRecurringPaid(billId) {
    const bills = normalizeRecurringBills(Storage.getRecurringBills(user.id));
    const bill = bills.find(item => String(item.id) === String(billId));
    if (!bill) {
        Utils.showToast('That recurring payment could not be found.', 'error');
        return;
    }

    const now = new Date();
    const payment = {
        id: Utils.generateId(),
        userId: user.id,
        type: 'sent',
        party: bill.name || bill.title || 'Recurring payment',
        amount: Number(bill.amount) || 0,
        date: dateKey(now),
        category: bill.category || 'Subscription',
        method: 'Manual',
        status: 'completed',
        note: `Recurring payment (${bill.frequency || 'Monthly'})`,
        createdAt: now.toISOString()
    };
    Storage.upsertPayment(user.id, payment);

    const nextDue = parseDate(bill.nextDueDate) || now;
    advanceDueDate(nextDue, bill.frequency);
    bill.nextDueDate = dateKey(nextDue);
    bill.status = 'Paid';
    bill.lastPaidAt = dateKey(now);
    bill.startDate = bill.startDate || dateKey(now);
    Storage.upsertRecurringBill(user.id, bill);

    const historyByUser = Storage.get('smarttask_finance_history') || {};
    const userHistory = Array.isArray(historyByUser[user.id]) ? historyByUser[user.id] : [];
    userHistory.unshift(payment);
    historyByUser[user.id] = userHistory;
    Storage.set('smarttask_finance_history', historyByUser);

    renderDashboard();
    Utils.showToast(`Payment recorded. Next due ${formatDate(bill.nextDueDate)}.`, 'success');
}

function advanceDueDate(date, frequency) {
    const normalized = String(frequency || '').toLowerCase();
    if (normalized.includes('week')) {
        date.setDate(date.getDate() + 7);
        return;
    }
    const months = normalized.includes('quarter') ? 3 : normalized.includes('year') ? 12 : 1;
    const day = date.getDate();
    date.setDate(1);
    date.setMonth(date.getMonth() + months);
    const finalDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    date.setDate(Math.min(day, finalDay));
}

function renderNotifications(tasks, bills) {
    const items = [];
    tasks.filter(task => task.status !== 'Completed' && isPast(task.dueDate))
        .slice(0, 3).forEach(task => items.push({
            title: `Task overdue: ${task.title}`,
            detail: task.dueDate ? `Due ${formatDate(task.dueDate)}` : 'Needs attention'
        }));
    bills.filter(bill => dayDifference(bill.nextDueDate) <= 5)
        .slice(0, 3).forEach(bill => {
            const days = dayDifference(bill.nextDueDate);
            items.push({
                title: `${bill.name || 'Payment'} ${days < 0 ? 'is overdue' : days === 0 ? 'is due today' : 'is coming up'}`,
                detail: days < 0 ? `${Math.abs(days)} days overdue` : `Due in ${days} days`
            });
        });

    document.getElementById('notificationDot').hidden = items.length === 0;
    const popover = document.getElementById('notificationPopover');
    popover.innerHTML = `<strong>Notifications ${items.length ? `· ${items.length}` : ''}</strong>` +
        (items.length
            ? items.map(item => `<div class="notification-item">${escapeHtml(item.title)}<span>${escapeHtml(item.detail)}</span></div>`).join('')
            : '<div class="notification-item">All caught up.<span>Nothing needs your attention right now.</span></div>');
}

function bindEvents() {
    document.getElementById('timeframeSelect').addEventListener('change', () => {
        renderOverviewChart(Storage.getTasks(user.id), Storage.getCompanyApplications(user.id), Storage.getPayments(user.id));
    });
    document.getElementById('applicationLegend').addEventListener('click', event => {
        const button = event.target.closest('[data-application-status]');
        if (button) toggleApplicationStatus(button.dataset.applicationStatus);
    });
    document.getElementById('recurringList').addEventListener('click', event => {
        const button = event.target.closest('[data-pay-bill]');
        if (button) markRecurringPaid(button.dataset.payBill);
    });
    document.getElementById('newEntryButton').addEventListener('click', openEntryModal);
    document.getElementById('closeEntryModal').addEventListener('click', closeEntryModal);
    document.getElementById('cancelEntry').addEventListener('click', closeEntryModal);
    document.getElementById('entryModal').addEventListener('click', event => {
        if (event.target.id === 'entryModal') closeEntryModal();
    });
    document.getElementById('entryType').addEventListener('change', updateEntryFields);
    document.getElementById('entryForm').addEventListener('submit', saveEntry);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeEntryModal();
            document.getElementById('searchResults').hidden = true;
            document.getElementById('notificationPopover').hidden = true;
            document.getElementById('notificationButton').setAttribute('aria-expanded', 'false');
            document.body.classList.remove('sidebar-open');
        }
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            document.getElementById('globalSearch').focus();
        }
    });

    const mobileMenuButton = document.getElementById('mobileMenuButton');
    mobileMenuButton.addEventListener('click', () => {
        if (window.matchMedia('(max-width: 640px)').matches) {
            const open = document.body.classList.toggle('sidebar-open');
            mobileMenuButton.setAttribute('aria-expanded', String(open));
            mobileMenuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
            return;
        }
        const collapsed = document.body.classList.toggle('sidebar-collapsed');
        localStorage.setItem('smarttask_sidebar_collapsed', String(collapsed));
        mobileMenuButton.setAttribute('aria-expanded', String(!collapsed));
        mobileMenuButton.setAttribute('aria-label', collapsed ? 'Expand navigation' : 'Collapse navigation');
    });
    document.addEventListener('click', event => {
        if (document.body.classList.contains('sidebar-open') &&
            !event.target.closest('.dashboard-sidebar') && !event.target.closest('#mobileMenuButton')) {
            document.body.classList.remove('sidebar-open');
            mobileMenuButton.setAttribute('aria-expanded', 'false');
        }
        if (!event.target.closest('.notification-wrap')) {
            document.getElementById('notificationPopover').hidden = true;
            document.getElementById('notificationButton').setAttribute('aria-expanded', 'false');
        }
        if (!event.target.closest('.search-box') && !event.target.closest('#searchResults')) {
            document.getElementById('searchResults').hidden = true;
        }
    });
    document.getElementById('notificationButton').addEventListener('click', () => {
        const popover = document.getElementById('notificationPopover');
        popover.hidden = !popover.hidden;
        document.getElementById('notificationButton').setAttribute('aria-expanded', String(!popover.hidden));
    });
    document.getElementById('globalSearch').addEventListener('input', event => renderSearchResults(event.target.value));
}

function updateSidebarToggleLabel() {
    const button = document.getElementById('mobileMenuButton');
    const mobile = window.matchMedia('(max-width: 640px)').matches;
    const collapsed = document.body.classList.contains('sidebar-collapsed');
    button.setAttribute('aria-expanded', mobile ? 'false' : String(!collapsed));
    button.setAttribute('aria-label', mobile ? 'Open navigation' : collapsed ? 'Expand navigation' : 'Collapse navigation');
}

function openEntryModal() {
    const modal = document.getElementById('entryModal');
    modal.hidden = false;
    document.body.classList.add('modal-open');
    updateEntryFields();
    releaseModalFocus = Utils.trapModalFocus(modal);
}

function closeEntryModal() {
    const modal = document.getElementById('entryModal');
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    releaseModalFocus();
    document.getElementById('newEntryButton').focus();
}

function updateEntryFields() {
    const type = document.getElementById('entryType').value;
    document.querySelectorAll('[data-entry-fields]').forEach(section => {
        const visible = section.dataset.entryFields === type;
        section.hidden = !visible;
        section.querySelectorAll('input,select').forEach(field => {
            field.required = visible && (field.id === 'taskTitle' || field.id === 'taskDueDate' ||
                field.id === 'applicationCompany' || field.id === 'applicationRole' ||
                field.id === 'paymentTitle' || field.id === 'paymentAmount' || field.id === 'paymentDueDate');
        });
    });
    const dueInput = document.getElementById('paymentDueDate');
    if (!dueInput.value) dueInput.value = dateKey(addDays(new Date(), 7));
    const taskDateInput = document.getElementById('taskDueDate');
    if (!taskDateInput.value) taskDateInput.value = dateKey(new Date());
}

function saveEntry(event) {
    event.preventDefault();
    const type = document.getElementById('entryType').value;
    const now = new Date();
    if (type === 'task') {
        const task = {
            id: Utils.generateId(),
            userId: user.id,
            title: document.getElementById('taskTitle').value.trim(),
            description: '',
            category: 'General',
            dueDate: document.getElementById('taskDueDate').value,
            priority: document.getElementById('taskPriority').value,
            status: document.getElementById('taskStatus').value,
            tags: '',
            createdAt: now.toISOString()
        };
        Storage.addTask(task);
    } else if (type === 'application') {
        Storage.upsertCompanyApplication(user.id, {
            id: Utils.generateId(),
            company: document.getElementById('applicationCompany').value.trim(),
            role: document.getElementById('applicationRole').value.trim(),
            status: document.getElementById('applicationStatus').value,
            appliedDate: dateKey(now),
            createdAt: now.toISOString(),
            pinned: false,
            location: ''
        });
    } else {
        const bill = {
            id: Utils.generateId(),
            name: document.getElementById('paymentTitle').value.trim(),
            title: document.getElementById('paymentTitle').value.trim(),
            amount: Number(document.getElementById('paymentAmount').value),
            frequency: document.getElementById('paymentFrequency').value,
            startDate: dateKey(now),
            nextDueDate: document.getElementById('paymentDueDate').value,
            status: dayDifference(document.getElementById('paymentDueDate').value) <= 5 ? 'Pending' : 'Scheduled',
            category: 'Subscription'
        };
        Storage.upsertRecurringBill(user.id, bill);
    }

    document.getElementById('entryForm').reset();
    closeEntryModal();
    renderDashboard();
    Utils.showToast(`${type === 'payment' ? 'Recurring payment' : type === 'application' ? 'Application' : 'Task'} added to your workspace.`);
}

function renderSearchResults(query) {
    const container = document.getElementById('searchResults');
    const search = query.trim().toLowerCase();
    if (!search) {
        container.hidden = true;
        return;
    }
    const items = [
        ...Storage.getTasks(user.id).map(task => ({ title: task.title, detail: `Task · ${task.status}`, href: 'tasks.html' })),
        ...Storage.getCompanyApplications(user.id).map(application => ({ title: application.company, detail: `Application · ${application.role || application.status}`, href: 'companies.html' })),
        ...Storage.getRecurringBills(user.id).map(bill => ({ title: bill.name || bill.title, detail: `Payment · ${capitalize(bill.frequency || 'Monthly')}`, href: 'payments.html' }))
    ].filter(item => `${item.title} ${item.detail}`.toLowerCase().includes(search)).slice(0, 7);
    container.innerHTML = items.length
        ? items.map(item => `<a class="search-result" role="option" href="${item.href}">${escapeHtml(item.title)}<small>${escapeHtml(item.detail)}</small></a>`).join('')
        : '<div class="search-empty">No matching workspace entries.</div>';
    container.hidden = false;
}

function formatMoney(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency', currency: 'USD', maximumFractionDigits: 0
    }).format(Number(amount) || 0);
}

function compactMoney(amount) {
    const value = Number(amount) || 0;
    if (value >= 1000) return `$${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k`;
    return `$${value}`;
}

function formatDate(date) {
    const parsed = parseDate(date);
    return parsed ? parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Date unavailable';
}

function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function parseDate(value) {
    if (!value) return null;
    const parsed = new Date(String(value).includes('T') ? value : `${value}T00:00:00`);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function dayDifference(value) {
    const date = parseDate(value);
    if (!date) return Infinity;
    const today = parseDate(dateKey(new Date()));
    return Math.round((date.getTime() - today.getTime()) / 86400000);
}

function isPast(value) {
    return dayDifference(value) < 0;
}

function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

function frequencyUnit(frequency) {
    const normalized = String(frequency || 'monthly').toLowerCase();
    if (normalized.includes('week')) return 'wk';
    if (normalized.includes('quarter')) return 'qtr';
    if (normalized.includes('year')) return 'yr';
    return 'mo';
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
