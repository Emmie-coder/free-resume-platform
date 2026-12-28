# Free Resume Platform

A free, early-stage resume builder designed to make practical career-document tools more accessible.

**Repository:** https://github.com/Emmie-coder/free-resume-platform

## Current release: first functional builder

The application now includes:
- A responsive resume editor for contact details, professional summary, work experience, education, skills, and projects.
- Live resume preview while editing.
- Add/remove controls for work, education, and project entries.
- Automatic draft saving in the current browser using local storage.
- JSON export of resume data.
- Print-friendly A4 layout that can be saved as PDF through the browser print dialog.

**Data handling:** this version stores the draft locally in the browser on the current device. It does not upload resume content to a server. Avoid using the app for sensitive information on a shared device.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Current limitations

- No account system or cloud synchronization.
- No DOCX export yet; use the browser's print dialog to save a PDF.
- No AI rewriting or ATS scoring yet.
- No file upload or parsing.
- Local browser storage is not a substitute for encrypted server-side storage or a backup.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned milestones. Next priorities include automated tests, stronger resume templates, DOCX export, transparent job-description analysis, and optional AI assistance with safeguards against fabricated qualifications.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes. For security-sensitive reports, see [SECURITY.md](SECURITY.md).

## Project principles

- Keep useful core functionality free.
- Distinguish implemented features from planned work.
- Never fabricate qualifications, employers, dates, or achievements.
- Keep users in control of AI-generated suggestions.
- Design for accessibility and mobile use.
- Minimize collection of personal information.

## License

No open-source license has been added yet. Until the project owner selects and adds one, public visibility does not grant permission to reuse, modify, or distribute this code.
