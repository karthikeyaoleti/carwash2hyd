# CARWASH2HYD

A Next.js website for CARWASH2HYD, presenting its daily car-wash membership in Raidurg and one-time doorstep services in selected Hyderabad areas.

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

On Windows PowerShell, if script execution blocks `npm`, use:

```powershell
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production checks

```bash
npm run lint
npm run build
```

## Business details

Business contact details, service areas, membership prices and service inclusions are maintained in `lib/business.ts`.

The booking form prepares an enquiry in WhatsApp. It does not store appointments or confirm availability; the business confirms requests directly.
