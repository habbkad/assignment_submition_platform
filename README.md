# Assignment Submission Platform

A course and assignment workspace for students and tutors. The project is split into two repositories in this workspace:

- `assignment_submition_platform/`: React, TypeScript, Chakra UI, Redux Toolkit, and React Router frontend.
- `Student-Assignment-Submition-Platform/`: Express and MongoDB backend API.

See the backend [README](../Student-Assignment-Submition-Platform/README.md) for database configuration, API setup, and server-side behavior.

## What the Project Includes

### Student workflows

- Sign in and complete a student profile.
- Browse courses, subscribe to a course, and select it to view its modules.
- Open module resources and notes, with an assignment attached to each module.
- Submit assignment details and an uploaded image, and check submission completeness with AI guidance.
- Review submitted, reviewed, and missed assignment history, along with courses taken.

### Tutor workflows

- Sign in and manage course content.
- Create courses and add modules with resources and notes.
- Review student submissions and use AI-generated feedback drafts as editable assistance.
- Track the tutor review queue and published course content.

### Interface

- Student and tutor workspaces share a dark academic visual system with deep blue surfaces and cyan accents.
- Navigation, dashboards, course/module views, auth screens, profile, submission, and review screens are designed for responsive use.
- Redux contains sample frontend data for development and previews. The current app routes require login before opening the student or tutor workspace.

## Frontend Setup

Requirements: Node.js 22 and npm (or Yarn).

```bash
cd assignment_submition_platform
npm install
cp .env.example .env
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000). Set `REACT_APP_API_BASE_URL` and `REACT_APP_UPLOADS_URL` in `.env` to the backend origin when it is not running on `http://localhost:5002`.

Useful commands:

```bash
npm start
npm run build
npm test
```

## Authentication and Demo

The frontend supports student and tutor account roles. Backend sample credentials are created by the backend seed routine after a successful database connection:

- Student: `student1@example.com` / `password123`
- Tutor: `tutor1@example.com` / `password123`

Change or remove these sample accounts before deploying a public or production environment.

## AI Features

AI requests go through the backend so provider credentials are not exposed in the browser. The frontend exposes submission pre-checks, assignment coaching, resource Q&A, and tutor feedback drafts. Configure the provider on the backend; without a provider key, the backend uses its local fallback behavior.

## Validation

Build the frontend with `npm run build`. Backend setup and validation details are in the backend README.
