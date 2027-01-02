# SmartTask Manager

SmartTask Manager is a browser-based workspace for tasks, job applications, interview preparation, schedules, and personal finance. The project has two retained interfaces: a six-view single-page dashboard and a separate multi-page workspace with login and registration.

## Start the app

Serve the project directory over HTTP so ES modules, local assets, and browser storage work as expected. For example:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000`. The default page is the guest-accessible single-page dashboard. You can also open `auth.html` to sign in or register, then use the multi-page workspace.

For development and regression tests:

```powershell
npm install
npm test
```

The app uses native HTML, CSS, and JavaScript modules. Chart.js and spreadsheet parsing use CDN fallbacks in the browser, so those features need an internet connection when their libraries are not already available. Shared UI icons are local SVG symbols in `assets/icons.svg`.

## Main pages

| Page | Purpose |
| --- | --- |
| `index.html` | Single-page dashboard with Dashboard, Task Board, Company Applications, Payment & Finance, Calendar, and Settings views. It supports guest browsing. |
| `auth.html` | Login and registration screen for the multi-page workspace. |
| `dashboard.html` | Multi-page workspace dashboard. |
| `tasks.html` | Task board and task-file import/history views. |
| `companies.html` | Company application pipeline and interview-preparation workbook tracker. |
| `career-focus.html` | Career-site directory and saved company links. |
| `payments.html` | Transactions, budgets, savings goals, recurring bills, and financial reports. |
| `calendar.html` | Task calendar and schedule. |
| `settings.html` | Profile, appearance, currency, preferences, and feedback. |
| `privacy.html`, `terms.html` | Privacy and terms information. |

`login.html` and `register.html` redirect to the matching mode in `auth.html`. `import.html` and `tracker.html` remain compatibility routes that redirect to the import and tracker sections of their consolidated pages.

## Features

- Responsive dark-mode interfaces with shared layouts, reusable utilities, and local SVG icons.
- Task creation, editing, status and priority filters, due dates, and calendar scheduling.
- Imports for CSV, TXT, JSON, XLSX, and XLS task data, with previews and import history.
- Company applications with status, role, location, dates, salary expectations, and career links.
- Interview-preparation workbook import and progress tracking.
- Transactions, category budgets, savings goals, recurring bills, multi-currency display, and CSV/JSON exports.
- Dashboard metrics, activity charts, application-status charts, and finance summaries.
- Guest browsing and locally persisted workspaces, with registration, sign-in, and sign-out actions in the profile menu.
- A service worker for caching the core pages and assets.

## Data and security

Application data is stored in the current browser's `localStorage`; it does not sync between browsers or devices. Guest data is separate from account data. Export data before clearing browser storage.

Registration stores a SHA-256 password hash rather than the original password. Existing legacy accounts are migrated when they next sign in. This is still a frontend-only demo: a client-side hash and local storage do not provide server authentication, account recovery, secure multi-device sessions, or protection from someone with access to the browser profile. Do not use sensitive or reused passwords.

The app does not process real payments. Financial entries are local records only.

## Project layout

- `index.html`, `auth.html`, and the other root HTML files are the application entry points.
- `css/` contains shared styles and page-specific stylesheets.
- `js/` contains the storage, authentication, import, and page/view modules.
- `assets/icons.svg` is the shared icon sprite; `assets/favicon.svg` and `assets/social-preview.svg` are used by page metadata.
- `test/` contains Node.js regression and quality tests.
- `scripts/generate-sitemap.js` generates deployment-specific sitemap URLs.

## Sitemap generation

The sitemap generator requires the public HTTPS site URL:

```powershell
$env:SITE_URL = "https://www.example.com"
npm run generate:sitemap
```

Run it again if the production domain changes. Configure HTTPS redirects and security headers at the hosting provider; this static frontend cannot enforce them before it is served.

## License

No license file is currently included. Contact the project owner for permission before redistributing or reusing the project.
