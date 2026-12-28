# Product Roadmap

This roadmap describes intended work. Items are not complete unless explicitly marked as shipped in the repository.

## Phase 0 — Project foundation
- [ ] Confirm project ownership and maintainers.
- [ ] Add a package manifest and reproducible local setup instructions.
- [ ] Add linting, formatting, and automated checks.
- [ ] Choose and add an open-source license.
- [ ] Document supported browsers and accessibility targets.

**Acceptance:** a new contributor can clone the repository, install dependencies, run the application, and run checks using documented commands.

## Phase 1 — Resume editor
- [ ] Create structured sections for contact details, summary, experience, education, skills, and projects.
- [ ] Add form validation and clear error states.
- [ ] Add a live preview.
- [ ] Support saving and restoring a resume draft.

**Acceptance:** a user can create, edit, preview, and recover a resume draft without losing entered content.

## Phase 2 — Templates and export
- [ ] Build accessible, print-friendly templates.
- [ ] Test long names, dates, and multilingual text.
- [ ] Add PDF export and verify output across supported browsers.

**Acceptance:** exported documents preserve content order, readable typography, and selectable text.

## Phase 3 — Job-description analysis
- [ ] Allow users to paste a job description.
- [ ] Compare job requirements with resume evidence.
- [ ] Explain matched, missing, and unclear keywords.
- [ ] Avoid presenting a score as a prediction of hiring outcomes.

**Acceptance:** recommendations are traceable to the supplied resume and job-description text.

## Phase 4 — Optional AI assistance
- [ ] Define provider, cost, privacy, and retention requirements.
- [ ] Add opt-in rewriting and suggestion workflows.
- [ ] Preserve original wording and require user review before applying changes.
- [ ] Prevent unsupported qualifications, employers, dates, and achievements from being invented.

**Acceptance:** AI suggestions are labeled, editable, and never silently add unsupported claims.

## Phase 5 — Trust, privacy, and accessibility
- [ ] Publish a privacy notice before collecting personal documents.
- [ ] Implement retention and deletion controls if accounts or cloud storage are introduced.
- [ ] Conduct keyboard, screen-reader, and mobile testing.
- [ ] Add localization based on community needs.
