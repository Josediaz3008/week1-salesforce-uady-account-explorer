# Week 1 Salesforce UADY - Account Explorer

## Description

This project contains two Account Explorer applications. The Salesforce Lightning Web Component displays real Account records from a connected Salesforce org. The React application displays the same kind of information from a local JSON file only.

## Technologies

- Salesforce DX and Salesforce CLI
- Apex, SOQL, and Lightning Web Components
- React, Vite, JavaScript, Node.js, and npm
- Git

## Project structure

- `salesforce/` - standalone Salesforce DX project with `force-app/`, `config/`, `manifest/`, `.forceignore`, and `sfdx-project.json`.
- `react/` - local React Account Explorer.
- `screenshots/` - real verification screenshots.
- `react/src/data/Account_Sample_Data.json` - the provided data source used only by React.

## Requirements

- Salesforce CLI 2.148.3 or later
- An authenticated Salesforce org (this project uses alias `jDiaz`)
- Node.js 24 and npm 11 or compatible versions

## Salesforce setup and verification

Run Salesforce commands from the Salesforce DX project directory. Check the authenticated org and retrieve Accounts:

```powershell
Set-Location salesforce
sf org display --target-org jDiaz
sf data query --target-org jDiaz --query "SELECT Id, Name, Industry, Phone FROM Account ORDER BY Name LIMIT 10"
```

Validate and deploy the Salesforce metadata:

```powershell
sf project deploy validate --source-dir force-app --target-org jDiaz --test-level RunLocalTests
sf project deploy start --source-dir force-app --target-org jDiaz --test-level RunLocalTests
```

After deployment, open **Account Explorer** from the App Launcher. The component displays real Account records, supports a search across name, industry, and phone, and includes loading, error, and empty states.

## React application

Run React commands from the repository root:

```powershell
Set-Location react
npm install
npm run dev
```

Open the local URL printed by Vite: [http://localhost:5173/](http://localhost:5173/).

Build and lint the app:

```powershell
npm run build
npm run lint
```

React imports `src/data/Account_Sample_Data.json`; it does not connect to Salesforce or any live API.

## Evidence

The `screenshots/` folder contains only genuine captures produced during verification. See `SCREENSHOTS_TODO.md` for the remaining React interface capture.

- `01-connected-org.png`
- `02-account-query.png`
- `03-deployment.png`
- `04-lwc.png`
- `05-react-running.png`

## What we built

- An Apex-backed LWC with Account Name, Industry, Phone, and search.
- A reusable React `AccountCard` component with equivalent local-data search and empty state.
- Deployment-ready Salesforce metadata and a Lightning App Page.
- Installation and verification instructions for both applications.
