# KENNIX Real Estate website

The public marketing website of KENNIX Real Estate, a design-and-build company (individual houses and villas, standalone apartments, commercial buildings and KENNIX Circle community developments), with the customers' **Client Portal**.

- **Live:** [kennix.in](https://kennix.in) (Netlify sites `kennix` and `kennix-landing`, deployed from `main`; pull requests get deploy previews).
- **Stack:** React 19 and Vite, plain JSX, Tailwind CSS v4 (`@tailwindcss/vite`), framer-motion, lucide-react, oxlint.

## Pages

There is no router library: `src/App.jsx` switches pages through an `activePage` state value.

- Home (with the FAQ section), Projects, Packages, Community Development, Residential Construction, Commercial Construction, Architecture Design, Interiors & Smart Homes, Why KENNIX, How It Works, Quality Assurance.
- `?page=packages` opens the packages page; `/v2` renders the redesigned home page (light theme only).
- The floating **Enquire Now** button opens the enquiry form (`src/components/EnquiryModal.jsx`).
- Project data lives in `src/data/contractorProjects.js`, the FAQs in `src/data/faqs.js`; images and videos are in `public/`.

## Client Portal

`?portal=login` opens the Client Portal: a customer signs in with a 6-digit code sent to the email KENNIX has on file (no password) and sees each of their journeys: their requirement, where it stands (enquiry → requirement confirmed → meeting → site visit → quotation → booked), meetings and site visits, the land identified, the shared quotation and, once booked, the project. Internal notes, owners, agents and asking prices are never shown.

It runs in one of two modes:

- **API mode** (`VITE_DATA_MODE=api`, `VITE_API_URL` = the backend's `/api/v1`): `src/services/apiClientPortalService.js` uses the KENNIX backend (`/portal/auth/code/`, `/portal/auth/verify/`, `/portal/me/`); the code is emailed through AWS SES.
- **Preview** (the default): `src/services/clientPortalService.js` keeps six demo customers in the browser and shows the code on screen.

`src/services/portal.js` picks the mode. Once a project is booked, the customer's full account (designs and approvals, construction progress, payments, documents, support) is the separate `kennix-customer-portal`.

## Run and check

```bash
npm install
npm run dev
npm run lint && npm run build
```

`public/_redirects` (`/* /index.html 200`) is the SPA fallback on Netlify. There are no tests yet.
