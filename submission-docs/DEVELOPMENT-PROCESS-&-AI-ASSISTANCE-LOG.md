# Suricata EVE Log Viewer
## Development Process & AI Assistance Log

**Primary technology:** React, Vite, JavaScript, Bootstrap 5, Recharts and Vitest

---

### 1. Initial Data Analysis

I started by sharing the provided `eve-sample.jsonl` file with ChatGPT to understand the structure and contents of Suricata EVE logs.

ChatGPT analysed the sample data and explained the different event types, fields, timestamp formats, network information, severity levels and variations in the JSON structure.

I reviewed the analysis to understand the data before deciding how to structure the application.

**Representative prompt:**

> "I have uploaded a sample Suricata EVE JSONL file. Analyse the file and explain its data structure in detail. Identify the different event types, common and event-specific fields, timestamp formats, IP addresses, ports, severity values and any inconsistencies or optional fields. Also explain how these records should be interpreted by a log viewer application. Do not start implementation yet; I first want to understand the data."

### 2. Implementation Planning

I discussed the implementation strategy with ChatGPT, including the application architecture, component structure, utility functions and technology choices.

After reviewing the proposed approach, I decided on the implementation direction and proceeded with setting up the React application myself.

**Representative prompt:**

> Based on the sample EVE logs you analysed, suggest an implementation strategy for building this Log Viewer using React and JavaScript. Explain the recommended application architecture, data flow, filtering, sorting and dashboard features. Suggest suitable libraries where necessary. I will review the approach before starting implementation.

### 3. React Application and Utility Development

I set up the React application using Vite and started implementing reusable utility functions to handle and standardise the incoming log data.

Some of the utilities included:

- `parseEveLogs` – Parsing JSONL content and handling malformed records.
- `formatEndpoint` – Formatting source and destination IP addresses and ports.
- `formatTimestamp` – Normalising and displaying timestamps.
- `formatEventSummary` – Generating readable summaries for different event types.
- `getSeverityInfo` – Mapping severity values to readable labels and visual classifications.

Once the initial implementation was ready, I used ChatGPT to review the utilities and identify missing cases, potential bugs and improvements.

I reviewed the suggestions and incorporated the changes that were relevant to the application.

**Prompt Used:**

> Review the current implementation and check whether the functions correctly handle the different structures found in the sample data.

> Identify missing edge cases, potential runtime errors and improvements. Pay particular attention to malformed JSON lines, missing fields, mixed timestamp formats, IPv4 and IPv6 addresses, missing ports and different event types. Suggest improvements while keeping the implementation simple and reusable.

### 4. UI Design and Component Development

After completing the initial data-handling utilities, I explored different dashboard layouts and visual designs with ChatGPT.

I shared my design preferences, reviewed the proposed layouts and iterated on the design until I was satisfied with the final direction.

I then implemented the UI using reusable React components, including:

- `Header`
- `DashboardStats`
- `EventToolbar`
- `EventList`
- `EventRow`
- `EventDetails`
- `ParseErrors`
- `Footer`

**Prompt Used:**

> Suggest a modern, professional dashboard design for a Suricata EVE Log Viewer. It should provide a clear overview of security events, severity statistics, filtering controls and an event listing. I want a clean interface suitable for a technical security monitoring tool.

> Explore a few different UI layout approaches for the log viewer. I want the design to be visually appealing, easy to navigate and suitable for displaying large amounts of technical information.

> Refine the selected design with a clear visual hierarchy, appropriate spacing, readable event rows, severity indicators and an expandable event details section. Keep the layout responsive.

After finalising the design, I implemented the individual React components and integrated them into the application.

### 5. Analytics and Charting

For data visualisation, I discussed suitable charting libraries with ChatGPT and selected Recharts.

I then implemented a separate `AnalyticsDashboard` component to display event distribution, severity statistics and event timelines.

**Representative prompt:**

> I want to add an analytics section to the Suricata dashboard. Suggest suitable React charting libraries for displaying event type distribution, severity distribution and event activity over time. Compare the options briefly and recommend one that integrates well with React.

> I have decided to use Recharts. Suggest suitable chart types and an approach for implementing an independent `AnalyticsDashboard` component using the parsed event data.

### 6. Code Review and Optimisation Using Copilot

Once the main application was implemented, I used Copilot through VS Code and its code review capabilities to review the codebase.

The review highlighted potential mistakes, edge cases and optimisation opportunities.

I evaluated the recommendations, decided which changes were appropriate and used the AI coding assistant to help implement selected fixes. I then reviewed the resulting changes.

**Prompt Used:**

> Review the current React application as a senior software engineer. Look for potential bugs, unnecessary complexity, duplicated logic, performance issues, React best-practice violations and opportunities for improvement. Do not make changes immediately; first provide your findings with explanations and priorities.

> Review the identified issues and suggest which ones should be fixed. For the necessary changes, help implement the improvements while preserving the existing application architecture and functionality. Avoid unnecessary refactoring.

### 7. Unit Testing and Validation

I used ChatGPT to help prepare unit test cases for the utility functions and application logic using Vitest.

I ran the tests locally and reviewed the failures rather than blindly accepting the generated results.

When a few tests failed, I investigated the issues, made corrections and discussed the relevant cases with ChatGPT for additional review.

After making the necessary changes, I reran the test suite and verified the results.

I also performed manual testing using the supplied sample file and additional edge cases, followed by a production build and preview.

**Prompt Used:**

> Help me prepare unit tests using Vitest for the utility functions in my Suricata EVE Log Viewer. Cover normal inputs, malformed JSON, missing fields, invalid timestamps, IPv4 and IPv6 endpoints, different event types and severity classifications. Keep the tests aligned with the existing implementation.

> Some of the tests are failing after I ran the test suite locally. Review the failing test cases and the relevant implementation. Help me understand whether the issue is in the test expectation or the application code, and suggest the appropriate correction.

### 8. Security Checks and Manual Testing
During manual testing, I also checked how the application handles unexpected or potentially unsafe file uploads. While testing, I found that users could upload files of any type and there were no proper checks for file type or file size. This could cause unexpected behaviour and affect the application's functionality.

**Prompt Used:**

> Before finalising the application, can you review it from a security perspective? Think about possible misuse or unexpected inputs, and let me know if there are any security gaps or improvements I should consider.

### 9. Documentation and Final Submission

After completing implementation and testing, I used ChatGPT to help prepare the project's README documentation.

I reviewed the documentation, verified the setup instructions and project details, and made the necessary adjustments.

Finally, I committed and pushed the completed application to GitHub.

**Representative prompt:**

> Help me prepare a professional README.md for GitHub repository. Include the project overview, key features, technology stack, installation instructions, development commands, production build instructions, testing instructions, project structure and important implementation decisions. Keep the documentation clear and technically accurate.

---

## AI Tools Used

| Tool | Purpose |
|---|---|
| ChatGPT | Initial data analysis, implementation discussions, UI design exploration, utility code review, charting library selection, test preparation and README assistance |
| Copilot (VS Code) | Codebase review, identifying issues and optimisation opportunities, and assisting with selected fixes |

## Developer Responsibility

The application architecture, implementation decisions, component organisation, integration, review of AI suggestions, debugging and final validation were managed by me.

AI tools were used as development assistants at selected stages. Their suggestions were reviewed and tested before being accepted into the project.

---