# Suricata EVE Log Viewer

A browser-based network security log analyzer built with React and JavaScript. It allows users to upload Suricata EVE JSONL log files, explore network security events, filter and sort records, and inspect raw event data through an interactive dashboard.

## Features

- **JSONL File Upload:** Upload Suricata EVE log files directly from your local machine.
- **Event Parsing:** Parse JSONL records individually and report malformed lines without stopping the entire import.
- **Event Dashboard:** View event statistics, including total events, alerts, critical alerts, and invalid records.
- **Event Classification:** Identify different event types, including Alert, DNS, HTTP, Flow, SSH, Fileinfo, and Anomaly.
- **Filtering:** Filter events by event type and alert severity.
- **Sorting:** Sort events by timestamp in ascending or descending order.
- **Severity Indicators:** Visually distinguish alert severity levels.
- **Event Details:** Expand individual records to inspect their original JSON data.
- **Analytics:** Visualize event distribution, alert severity, and event timelines.
- **Responsive UI:** Dashboard layout adapts to different screen sizes.

## Application Preview

### Main Screen
![Home](screenshots/main.png?v=2)

### Dashboard
![Dashboard](screenshots/dashboard.png?v=2)

### Working Demo

[Watch Application Demo](demo/application-demo.mp4?v=2)

## Sample Data

A sample Suricata EVE JSONL file is available in the `sample-data/` folder.

You can use this file to test the application's log parsing,
filtering, event details and analytics features.

## Technology Stack

- React
- JavaScript (ES6+)
- Vite
- Bootstrap 5
- Bootstrap Icons
- Recharts
- Vitest

## Prerequisites

- Node.js (>=22.12.0)
- npm

## Installation

Clone the repository:

```bash
git clone https://github.com/d-verma-tech/suricata-log-viewer.git
```

Navigate to the project directory:

```bash
cd suricata-log-viewer
```

Install dependencies:

```bash
npm install
```

## Run the Application

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## Production Build

Generate an optimized production build:

```bash
npm run build
```

The production-ready static files will be generated inside the `dist/` directory.

To test the production build locally:

```bash
npm run preview
```

## Running Tests

Run tests in watch mode:

```bash
npm test
```

Run all tests once:

```bash
npm run test:run
```

The project uses Vitest to test JSONL parsing and utility functions, including timestamp formatting, endpoint formatting, event summaries, and severity classification.

## Supported Log Handling

The application processes JSONL files line by line.

- Valid JSON event objects are displayed.
- Malformed JSON lines are reported separately.
- Empty lines are ignored.
- Invalid JSON values that are not event objects are reported as parsing errors.
- Missing event properties are handled with fallback values where applicable.
- Original event data is preserved for raw JSON inspection.

The application also handles mixed Unix timestamp formats (seconds and milliseconds), IPv4 and IPv6 addresses, and events with missing severity information.

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── DashboardStats.jsx
│   ├── EventToolbar.jsx
│   ├── EventList.jsx
│   ├── EventRow.jsx
│   ├── ParseErrors.jsx
│   ├── Footer.jsx
│   └── AnalyticsDashboard.jsx
│
├── utils/
│   ├── parseEveLogs.js
│   ├── formatTimestamp.js
│   ├── formatEndpoint.js
│   ├── formatEventSummary.js
│   └── getSeverityInfo.js
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Design Decisions

- **Client-side processing:** Files are processed directly in the browser without requiring a backend server or database.
- **Resilient parsing:** Each JSONL line is parsed independently so one malformed record does not prevent other valid events from being displayed.
- **Separation of concerns:** UI components and utility functions are organized separately for maintainability.
- **Data preservation:** Parsed records retain their original event data for inspection.
- **Automated testing:** Vitest is used to validate core parsing and formatting behavior.

## Limitations

- The application currently processes uploaded files locally in the browser.
- No server-side storage or user authentication is implemented.
- The application is intended for viewing and analyzing Suricata EVE JSONL logs, not replacing a full SIEM platform.

## AI Assistance Disclosure

AI tools were used as development assistants during different stages of this project:

- **GitHub Copilot Chat** – Development-related discussions and code review assistance.
- **ChatGPT** – Understanding the sample data, planning the implementation and discussing technical approaches.
- **Claude** – UI review and improvement suggestions.

I reviewed the suggestions, made the implementation decisions, and tested the application during development. AI tools were used to assist my workflow, not as a replacement for understanding and validating the implementation.

### Supporting Documents

The following documents provide additional context on how AI tools were used during development:

- [Copilot Chat](submission-docs/Copilot-Chat.pdf)
- [Implementation Plan – ChatGPT](submission-docs/Implementation-plan-Chatgpt.docx)
- [Log Viewer UI Improvements – Claude](submission-docs/Log-viewer-UI-improvement-Claude.pdf)