# Codebase Documentation

This document is a focused handoff for the next developer working on the `tobacco-frontend` project. It captures the parts of the system that matter for maintenance, onboarding, and safe changes.

## Documentation Rules

- **Verified Information** contains facts confirmed from this repository.
- **Open Items** contains details that must be filled in from external systems such as the backend repository, service dashboards, or deployment settings.

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Repository Information](#2-repository-information)
3. [Environment Setup](#3-environment-setup)
4. [Architecture Overview](#4-architecture-overview)
5. [Third-Party Services](#5-third-party-services)
6. [API and External Integrations](#6-api-and-external-integrations)
7. [Cron Jobs / Scheduled Tasks](#7-cron-jobs--scheduled-tasks)
8. [Deployment and Infrastructure](#8-deployment-and-infrastructure)
9. [Known Issues and Technical Debt](#9-known-issues-and-technical-debt)
10. [Handoff Notes](#10-handoff-notes)

## 1. Project Overview

### Project Name
- `tobacco-frontend`

### Purpose
- Public-facing marketing and product showcase frontend for a tobacco business.
- Separate admin area for managing products, blogs, gallery assets, hero content, and site data.

### Business Goals
- Present the brand and product catalog clearly.
- Support lead generation through contact and inquiry flows.
- Allow content management through the admin UI backed by the external API.

### Major Features
- User-facing homepage, product pages, blog pages, gallery pages, about page, and contact flow.
- Admin dashboard and CRUD-style management for products, blogs, categories, image gallery, video gallery, hero section, and global reach data.
- Server-side and revalidated data fetching using Next.js App Router patterns.
- Google Analytics integration.

### Tech Stack
- `Next.js 15` App Router
- `React 18`
- `TypeScript`
- `Tailwind CSS v4`
- `SWR`
- `next-auth`
- `jsonwebtoken`
- `jwt-decode`
- `js-cookie`
- `Tiptap`
- `react-quilljs`
- `Leaflet`
- `react-leaflet`

## 2. Repository Information

### Verified Information
- This repository contains the frontend application only.
- The frontend depends on an external backend API through `NEXT_PUBLIC_API_URL`.

### Open Items
- Frontend repository URL: `<fill-in>`
- Backend/API repository URL: `<fill-in>`
- Primary branch: `<fill-in>`
- Staging branch: `<fill-in>`
- Release flow: `<fill-in>`
- Technical owner: `<fill-in>`
- Deployment owner: `<fill-in>`
- Product/contact person: `<fill-in>`

## 3. Environment Setup

### Verified Information

#### Prerequisites
- `Node.js` 18+ recommended
- `npm` available locally
- Running backend API with an accessible base URL

#### Local Development Setup
1. Clone the repository.
2. Install dependencies with `npm install`.
3. Create or update `.env`.
4. Start the development server with `npm run dev`.

#### Available Commands
- `npm run dev` - run local development server
- `npm run build` - create production build
- `npm run start` - run production build locally
- `npm run lint` - lint the codebase

#### Environment Variables
- `NEXT_PUBLIC_API_URL`
  - Purpose: Base URL for the backend API used by both user and admin sections
  - Required: Yes
  - Example: `https://api.example.com`

#### Setup Notes
- The frontend depends heavily on `NEXT_PUBLIC_API_URL`; if it is missing or incorrect, most pages will fail to load data.
- Because `NEXT_PUBLIC_API_URL` is public, secrets must not be stored in it.
- Backend-only secrets belong in the backend repository or deployment environment, not this frontend.

## 4. Architecture Overview

### Verified Information

#### High-Level Design
- This is a `Next.js` App Router frontend.
- The codebase separates public and admin experiences using route groups:
  - `src/app/(user)`
  - `src/app/(admin)`
- Data is fetched directly from an external backend API using `fetch(...)` with `process.env.NEXT_PUBLIC_API_URL`.

#### Important Layout Structure
- Root HTML wrapper: `src/app/layout.tsx`
- User layout shell: `src/app/(user)/layout.tsx`
- Admin layout shell: `src/app/(admin)/admin/layout.tsx`

#### Current Routing Model
- `src/app/(user)` contains public pages.
- `src/app/(admin)/admin` contains admin pages.
- Shared UI components live mainly in `src/components`.

#### Current Data Flow
- Public pages use async page components for server-side data fetching.
- Admin pages fetch from the API directly from client pages and components.
- Media URLs returned by the backend are rendered through `next/image`, `<video>`, and other UI components.

#### Important Structural Notes
- `Navbar` is mounted in `src/app/(user)/layout.tsx`.
- `GoogleAnalytics` is mounted globally from `src/app/layout.tsx`.
- `next.config.ts` allows `res.cloudinary.com` for remote images.

## 5. Third-Party Services

### Verified Information

#### Cloudinary
- Status: Confirmed in use
- Evidence: `next.config.ts` allows `res.cloudinary.com`
- Purpose: Media hosting for images used by the frontend

#### Analytics / Tracking
- Status: Confirmed in use
- Implementation: `src/components/GoogleAnalytics.tsx`

#### Payment Gateway
- Status: No payment integration was found in this frontend repository

#### Email Provider
- Status: No email provider SDK or email delivery integration was found in this frontend repository
- Related behavior: Contact form submissions are sent to `POST /api/contacts`

### Open Items
- Cloudinary dashboard URL: `<fill-in>`
- Cloudinary account owner: `<fill-in>`
- Analytics property ID: `<fill-in>`
- Analytics owner: `<fill-in>`
- Hosting provider: `<fill-in>`
- CDN / DNS provider: `<fill-in>`
- Auth/session provider details: `<fill-in>`

## 6. API and External Integrations

### Verified Information

#### Integration Pattern
- The frontend does not contain a shared API client layer.
- Pages and components call the backend directly using `fetch` and `NEXT_PUBLIC_API_URL`.

#### Frequently Used Backend Areas
- `/api/product`
- `/api/category`
- `/api/blog`
- `/api/image-gallery`
- `/api/video`
- `/api/hero/section`
- `/api/global/reach/stats`
- `/api/admin/login`
- `/api/contacts`

#### Expectations for the Next Developer
- Preserve response shapes when updating backend endpoints.
- Prefer centralizing repeated API calls in helper utilities during future refactors.
- Verify the exact admin authentication mechanism before changing auth flows.

#### Integration Risks
- API URLs are repeated across many files, so endpoint changes can cause widespread breakage.
- Error handling is inconsistent across pages.

## 7. Cron Jobs / Scheduled Tasks

### Verified Information
- No cron jobs or scheduled tasks were found in this frontend repository.

### Open Items
- Check the backend repository for scheduled tasks related to emails, media cleanup, publishing, analytics sync, or cache warming.
- Check the deployment platform for any platform-level scheduled jobs.

## 8. Deployment and Infrastructure

### Verified Information
- This repository is a standard `Next.js` application and can be deployed to any Node-compatible Next.js host.
- Production deployment requires a valid `NEXT_PUBLIC_API_URL`.
- Cloudinary-hosted media is allowed by frontend configuration.
- CORS behavior must be handled by the backend API.

### Open Items
- Production URL: `<fill-in>`
- Staging URL: `<fill-in>`
- Hosting provider: `<fill-in>`
- CI/CD pipeline: `<fill-in>`
- DNS ownership: `<fill-in>`
- Cookie/session domain rules for admin auth: `<fill-in>`

## 9. Known Issues and Technical Debt

### Verified Information
- API calls are spread across many pages and components instead of being centralized.
- Error handling and fallback UX are not standardized.
- Some files contain commented alternative implementations that increase maintenance noise.
- Shared conventions between the public and admin areas are not formally documented inside the codebase.

### Recommended Refactor Targets
- Introduce a lightweight shared API client layer.
- Standardize fetch wrappers, error handling, and revalidation strategy.
- Document the auth flow clearly before changing admin login or session logic.
- Remove dead or obsolete commented code once confirmed safe.

### Open Items
- Backend API documentation location: `<fill-in>`
- Production secret ownership: `<fill-in>`
- Analytics settings ownership: `<fill-in>`
- Staging environment details: `<fill-in>`

## 10. Handoff Notes

### Verified Information

#### What to Verify First
- Confirm `NEXT_PUBLIC_API_URL` for local, staging, and production.
- Confirm admin login flow end-to-end.
- Confirm Cloudinary asset delivery and image/video rendering.
- Confirm Google Analytics is wired to the correct property.

#### High-Risk Areas
- Admin CRUD flows
- Auth and session behavior
- Backend endpoint shape changes
- Media-heavy pages such as galleries and product content

#### Recommended Immediate Improvements
- Add a shared API utility layer.
- Add a short backend contract document or link to one.
- Document deployment ownership and service ownership.
- Add a consistent error and loading pattern across major pages.

### Open Items
- Fill in repository URLs and owner information.
- Document third-party services implemented outside this frontend repository.
- Document backend cron jobs if they exist.
- Update this file whenever architecture, auth, deployment, or integrations change.
