# SmartTask Manager

SmartTask Manager is a browser-based workspace for tasks, job applications, schedules, and personal finance. The six-view single-page dashboard is the primary application interface; legacy page URLs redirect to the matching view.

## Start the app

Serve the project directory over HTTP so ES modules, local assets, and browser storage work as expected. For example:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000`. The default page is the guest-accessible single-page dashboard. You can also open `auth.html` to sign in or register.

For development and regression tests:

```powershell
npm install
npm test
```

The app uses native HTML, CSS, and JavaScript modules. Chart.js and spreadsheet parsing use CDN fallbacks in the browser, so those features need an internet connection when their libraries are not already available. Shared UI icons are local SVG symbols in `assets/icons.svg`.

## Main pages

| Page | Purpose |
| --- | --- |
| `index.html` | Primary single-page dashboard with Dashboard, Task Board, Company Applications, Payment & Finance, Calendar, and Settings views. It supports guest browsing. |
| `auth.html` | Login and registration screen. |
| `dashboard.html`, `tasks.html`, `companies.html` | Compatibility routes to Dashboard, Tasks, and Company Applications in the primary UI. |
| `payments.html`, `calendar.html`, `settings.html` | Compatibility routes to Finance, Calendar, and Settings in the primary UI. |
| `career-focus.html`, `tracker.html`, `import.html` | Compatibility routes to the nearest primary UI view. |
| `privacy.html`, `terms.html` | Privacy and terms information. |

`login.html` and `register.html` redirect to the matching mode in `auth.html`; successful sign-in and registration open the primary single-page dashboard. Legacy app URLs redirect to the matching view. Standalone-only tools such as interview-workbook tracking, career directories, and spreadsheet imports are not available in the primary UI.

## Features

- Responsive dark-mode interfaces with shared layouts, reusable utilities, and local SVG icons.
- Task creation, editing, status and priority filters, due dates, and calendar scheduling.
- Tasks with status, priority, due dates, and calendar scheduling.
- Company applications with status, role, follow-up, and salary details.
- Payment and recurring-bill tracking with finance summaries.
- Dashboard metrics, activity charts, application-status charts, and calendar views.
- Download a local JSON backup of browser workspace data; passwords and sessions are excluded.
- Guest browsing and locally persisted workspaces, with registration, sign-in, and sign-out actions in the profile menu.
- A service worker for caching the core pages and assets.

## Data and security

Application data is stored in the current browser's `localStorage`; it does not sync between browsers or devices. Guest data is separate from account data. Clearing browser storage removes locally saved data.

Registration stores a SHA-256 password hash rather than the original password. Existing legacy accounts are migrated when they next sign in. This is still a frontend-only demo: a client-side hash and local storage do not provide server authentication, verified account recovery, secure multi-device sessions, or protection from someone with access to the browser profile. Do not use sensitive or reused passwords.

Forgot Password can update the credentials saved in this browser, but does not send or verify an email; anyone with access to the browser can reset a local account. The login screen can download workspace data as a JSON backup, but the backup does not contain credentials and cannot reset an account password.

The app does not process real payments. Financial entries are local records only.

## Project layout

- `index.html` is the application entry point; `auth.html` handles login and registration; legacy root HTML files redirect to the primary views.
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
