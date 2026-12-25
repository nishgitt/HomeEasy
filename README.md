# Home EZ

Home EZ is a responsive home services booking frontend built with React and Vite. It includes a landing page, service search and details, a booking form, customer and provider dashboards, an admin catalog and booking view, profile editing, and a contact form.

## Run the frontend

Requirements: Node.js 20 or newer.

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`. To preview that build, run `npm run preview`.

## Current data behavior

The frontend saves service edits, bookings, accounts, and profile data in browser local storage. Its service catalog is starter content so the interface can be explored without a backend. Sign-in is a local demo flow and does not protect data or verify credentials. Do not use it for real customer or payment data.

## Backend status

A Spring Boot project is in `backend`. It currently uses an in-memory H2 database and does not include JWT security or a MySQL configuration. The frontend is not yet connected to its REST APIs. A production deployment needs the backend upgraded with secure authentication and authorization, MySQL configuration, and API integration before real bookings or accounts should be used.

## Main paths

- `src/App.jsx`: frontend pages and interactions
- `src/index.css`: responsive visual styles
- `backend/`: existing Spring Boot API project
