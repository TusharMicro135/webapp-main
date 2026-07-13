# Architecture Inventory

This document inventories **dummy mobile-build fixture data only**. Every record, URL, token-like string, and identifier is a non-production placeholder. No database connection string, signing key, credential, real user, customer record, or live integration is included.

## Tech Stack

- UI: React 18 with small functional components.
- HTTP API: Express 4 routes returning JSON placeholder records.
- Persistence target: PostgreSQL 16 in the conceptual architecture only. The fixture intentionally contains no database connection string and the routes return in-memory placeholder responses.
- API client: the browser `fetch` API with the reserved non-production base URL `https://placeholder.invalid`.

## UI Components

| Component | Purpose | Implemented API call |
| --- | --- | --- |
| `LoginForm` | Captures placeholder credentials and submits a login request. | `login` → `POST /auth/login` |
| `Dashboard` | Loads one placeholder user summary. | `getUser` → `GET /users/:id` |
| `InvoiceList` | Lists placeholder invoice rows. | `getInvoices` → `GET /invoices` |
| `SettingsPanel` | Displays placeholder notification preferences. | `getNotifications` → `GET /notifications` |

The component implementations live under `src/components`; the called functions are implemented under `src/api`.

## Business Logic

1. Login accepts only fixture input and returns a clearly marked non-production placeholder session string.
2. User lookup returns a record whose ID and display name explicitly identify it as placeholder data.
3. Invoice listing returns one dummy invoice with a placeholder identifier and zero-value balance.
4. Notification settings return disabled dummy preferences and do not contact any external service.

## API Endpoints

| Method and endpoint | Placeholder behavior |
| --- | --- |
| `POST /auth/login` | Returns `placeholder-session-token-not-for-production` and a dummy fixture flag. |
| `GET /users/:id` | Returns the supplied placeholder ID and the name `Placeholder User`. |
| `GET /invoices` | Returns a single `placeholder-invoice-001` row. |
| `GET /notifications` | Returns a disabled placeholder notification preference record. |

All four Express routes are implemented in `server/routes/index.js` and mounted at the application root by `server/app.js`.

## Authentication Flow

1. `LoginForm` passes fixture-only values to `login` from `src/api`.
2. `login` sends `POST /auth/login` through the shared API client.
3. The Express route returns a literal placeholder session value; it is not signed, persisted, or suitable for authentication.
4. No database, cookie, storage layer, signing key, OAuth provider, or live identity service is configured.

## Third-Party Integrations

There are no live third-party integrations. PostgreSQL is only named as the intended backing-store technology, and notification or invoice provider connections are intentionally represented as disabled placeholder behavior. No credentials, production URLs, external account identifiers, or customer data are present.

## Mobile Blueprint

**React Native** is the selected mobile framework. A separate repository, `TusharMicro135/webapp-mobile`, holds only a placeholder React Native scaffold on `main`; feature screens are deliberately left for the later mobile-build prompt.
