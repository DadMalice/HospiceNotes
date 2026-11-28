# Hospice / Palliative Care AI Nursing Documentation Platform

> **Purpose:** Project context and implementation guidance for Cline and
> other coding agents.
>
> **Project status:** Discovery / MVP planning. This document describes
> the intended direction, not a finalized clinical specification. Do not
> invent clinical requirements or treat this document as authorization
> to process real patient data.

## Confirmed MVP decisions

The following decisions have been confirmed for the initial planning scope:

-   **Organization scope:** Single hospice organization; do not implement
    complex multi-organization tenancy until a later requirement is
    confirmed.
-   **Initial visit type:** Routine visit.
-   **Nurse workflow:** A nurse may create, edit, review, and
    approve/sign notes. The nurse-only workflow is the initial MVP
    assumption; exact signature and audit requirements remain to be
    confirmed.
-   **PDF/print export:** Included in MVP, subject to organizational
    export controls and approval.
-   **EHR/EMR integration:** Undecided and out of scope unless later
    confirmed.
-   **AI provider approval:** Undecided. No real PHI may be sent to an AI
    provider until the organization approves the provider, model,
    account, retention settings, and BAA.

These decisions do not resolve the remaining clinical template,
mandatory-field, patient identifier, data-retention, compliance,
vendor, or pilot-operations requirements below.

## 1. Product overview

Build a secure, responsive web application for hospice and
palliative-care organizations. Visiting nurses use the application to
document patient visits. An AI service transforms nurse-entered
information into a structured, professional nursing visit-note draft.

The AI is a **documentation assistant**, not a clinical decision-maker.
A licensed nurse must review, edit as needed, and approve/sign the note
before it becomes a finalized clinical record.

Initial target is a single organization / pilot. Design the code so
multi-organization support can be added later, but do not implement
complex multi-tenancy until it is confirmed as a requirement.

## 2. Primary user and workflow

### Roles (initial proposal)

-   **Nurse:** View patients assigned/authorized to them, create visit
    records, generate and edit draft notes, submit/approve notes
    according to the organization's workflow.
-   **Administrator:** Manage users, patient access, templates and
    operational settings.
-   **Clinical reviewer (optional; confirm):** Review notes before
    finalization.

Do not assume that every nurse can access every patient. Authorization
must be enforced by the backend on every patient/visit request.

### Core workflow

1.  User signs in.
2.  User opens an authorized patient record.
3.  User starts a new visit and enters visit details, assessment
    findings, vital signs, interventions, and patient/caregiver
    narrative.
4.  User saves a draft visit.
5.  User requests AI note generation.
6.  Backend validates the request and sends only the minimum necessary,
    authorized information to the configured AI provider.
7.  AI returns a structured note draft.
8.  Application displays the draft beside the source information for
    nurse review.
9.  Nurse edits, regenerates if needed, and approves/signs according to
    the finalized workflow.
10. The system stores the note, its status, timestamps, author/reviewer,
    and version/audit history.
11. User can view prior visits and export/print an approved note if
    permitted.

## 3. MVP scope

### In scope

-   Secure login and session handling
-   Role-based access control
-   Patient directory and patient profile
-   Patient history / relevant context
-   New and existing visit records
-   Structured nursing visit form
-   Vital signs and assessment fields
-   Patient and caregiver narrative
-   AI-generated draft nursing note
-   Edit and regenerate draft
-   Nurse review and approval workflow
-   Visit history
-   Audit trail for access and changes
-   PDF/print export, subject to organization requirements
-   Responsive layout suitable for desktop and tablet

### Out of scope for initial MVP

-   AI diagnosis, prognosis, or treatment recommendations
-   Autonomous clinical decisions
-   Automatic signing or finalization by AI
-   Voice transcription
-   Mobile native app
-   EHR/EMR integrations
-   Billing, claims, or scheduling
-   Advanced analytics
-   Multi-organization SaaS billing
-   Fine-tuning a model before prompt/template evaluation proves it
    necessary

Do not add features outside the MVP without confirming with the project
owner.

## 4. Proposed technology stack

Use the following unless the project owner changes the decision:

### Frontend

-   React
-   TypeScript
-   Tailwind CSS
-   shadcn/ui for accessible UI components
-   React Hook Form for forms
-   Zod for client-side schema validation
-   Use a maintainable routing solution and API client

### Backend

-   ASP.NET Core Web API
-   C#
-   REST-style endpoints
-   Server-side validation and authorization
-   Keep AI provider calls on the backend; never expose API keys to the
    browser

### Data

-   PostgreSQL is the preferred initial relational database.
-   Use migrations for schema changes.
-   Store clinical data in normalized tables where appropriate.
-   Store generated note versions and status transitions explicitly.

### AI

-   OpenAI API may be used only after confirming the provider, model,
    account configuration, BAA, data-retention settings, and feature
    eligibility are approved for PHI.
-   Encapsulate the provider behind an `INoteGenerationService`-style
    abstraction so models/providers can be changed.
-   Use structured output / JSON schema where supported.
-   Do not fine-tune initially. Start with carefully designed prompts,
    templates, and evaluation examples.

### Deployment

-   Cloud hosting is not yet selected.
-   Select infrastructure only after the organization reviews
    HIPAA/California privacy requirements, vendor BAAs, access controls,
    logging, backups, and retention.
-   Use environment-specific configuration and secret management.

## 5. Suggested data model

These are starting entities. Confirm fields and retention with the
organization and its clinical/compliance team.

### User

-   `Id`
-   `DisplayName`
-   `Email`
-   `Role`
-   `IsActive`
-   `CreatedAt`

### Patient

-   `Id` (internal identifier; avoid exposing sequential IDs)
-   `OrganizationId` (optional until multi-tenant requirement is
    confirmed)
-   `PatientCode`
-   `Demographics` (only required fields)
-   `RelevantHistory`
-   `Allergies`
-   `MedicationContext` (if approved and needed)
-   `CreatedAt`
-   `UpdatedAt`
-   `IsActive`

### PatientAccess / Assignment

-   `Id`
-   `PatientId`
-   `UserId`
-   `AccessLevel`
-   `CreatedAt`
-   `CreatedBy`

### Visit

-   `Id`
-   `PatientId`
-   `NurseUserId`
-   `VisitDateTime`
-   `VisitType`
-   `Status` (`Draft`, `ReadyForGeneration`, `NoteDrafted`, `InReview`,
    `Approved`, `Amended`, `Cancelled` --- confirm exact lifecycle)
-   `StructuredAssessment`
-   `Narrative`
-   `CreatedAt`
-   `UpdatedAt`

### GeneratedNote

-   `Id`
-   `VisitId`
-   `VersionNumber`
-   `Content` / structured sections
-   `GenerationStatus`
-   `ModelIdentifier`
-   `PromptTemplateVersion`
-   `InputTokenCount` (if available)
-   `OutputTokenCount` (if available)
-   `CreatedAt`
-   `CreatedBy`
-   `ReviewedBy`
-   `ReviewedAt`
-   `ApprovedBy`
-   `ApprovedAt`

### AuditEvent

-   `Id`
-   `ActorUserId`
-   `Action`
-   `ResourceType`
-   `ResourceId`
-   `Timestamp`
-   `Outcome`
-   `CorrelationId`

Audit logs must not contain full patient narratives, note text, API
secrets, or unnecessary PHI.

## 6. Visit form: proposed sections

Clinical staff must confirm the final template and which fields are
mandatory.

-   Visit details: date/time, visit type, nurse
-   Vital signs: blood pressure, heart rate, respiratory rate,
    temperature, SpO2; units and measurement context where applicable
-   General assessment: appearance, alertness, mobility
-   Pain assessment: score, location, characteristics, patient-reported
    details
-   Respiratory assessment
-   Cardiovascular assessment
-   Gastrointestinal / nutrition observations
-   Skin / wound observations, if relevant
-   Functional status / activities of daily living
-   Patient and caregiver statements
-   Interventions performed
-   Education / communication
-   Follow-up and plan as documented by the nurse

Do not present this list as a complete or legally sufficient clinical
assessment. Avoid making fields mandatory until the clinical owner
approves them.

## 7. AI note generation requirements

### Input

The backend should assemble a minimal, validated request containing:

-   Approved note template and instructions
-   Relevant structured visit data
-   Relevant patient context, only when necessary
-   Nurse-entered narrative
-   Output schema and constraints

Do not send unrelated patient history or other patients' information.

### Output

Prefer structured sections, for example:

-   Visit summary
-   Assessment / observations
-   Patient and caregiver statements
-   Interventions
-   Follow-up / plan documented by nurse

The final structure must be based on the organization's actual sample
notes and clinical requirements.

### Safety and quality rules

The prompt and validation layer must instruct the model to:

1.  Use only information supplied in the request.
2.  Never invent vital signs, symptoms, findings, diagnoses,
    medications, interventions, or dates.
3.  Preserve clinically meaningful patient/caregiver statements.
4.  Distinguish patient-reported information from nurse-observed
    information.
5.  Do not infer a diagnosis or recommend treatment.
6.  Do not silently resolve conflicting data; flag the conflict for
    nurse review.
7.  Mark missing information as missing or omit it according to the
    approved template.
8.  Use professional, clear documentation language without changing the
    meaning.
9.  Return a draft only; never sign or finalize the record.
10. Include a generation error or validation status if the response is
    malformed or incomplete.

The application must display the draft as AI-generated and require nurse
review. Do not auto-approve based on confidence scores.

### Evaluation

Before pilot use, compare generated notes against properly de-identified
or synthetic examples reviewed by qualified clinical staff. Evaluate:

-   Factual consistency with source
-   Omission of important details
-   Unsupported additions
-   Correct distinction between reported and observed findings
-   Template adherence
-   Readability
-   Nurse editing burden

Maintain versioned prompts/templates and regression tests. Do not use
production PHI as evaluation data without approved legal, privacy, and
security controls.

## 8. Security, privacy, and compliance gates

This application may handle protected health information (PHI). Treat
security and compliance as product requirements, not later enhancements.

Before real patient data is used, the organization must confirm
applicable HIPAA, California CMIA, contractual, and other requirements
with qualified compliance/legal personnel.

Required engineering safeguards to plan for:

-   TLS for all network traffic
-   Encryption at rest
-   Secure authentication and session expiration
-   Backend-enforced authorization on every resource
-   Least-privilege access and patient assignment checks
-   Secure secret storage; never commit credentials
-   Audit events for access, edits, generation, approval, export, and
    administrative changes
-   No PHI in application logs, telemetry, analytics, crash reports, or
    URLs
-   Controlled export and download behavior
-   Backup, restore, and disaster-recovery procedures
-   Data retention and deletion policy
-   Dependency and vulnerability management
-   Security testing before production

**AI/vendor gate:** Do not transmit PHI to an AI provider until the
organization confirms that the specific API service, account, model,
settings, retention configuration, and BAA cover the intended use. Do
not assume that a consumer chatbot subscription or a general API account
is HIPAA compliant.

Use synthetic data during development. Use properly de-identified
examples for prompt development only after the organization confirms the
de-identification and handling process.

## 9. API design: initial proposal

Use consistent response and error formats. Exact routes may change
during implementation.

-   `POST /api/auth/login`
-   `GET /api/patients`
-   `POST /api/patients`
-   `GET /api/patients/{patientId}`
-   `GET /api/patients/{patientId}/visits`
-   `POST /api/patients/{patientId}/visits`
-   `GET /api/visits/{visitId}`
-   `PUT /api/visits/{visitId}`
-   `POST /api/visits/{visitId}/generate-note`
-   `GET /api/visits/{visitId}/notes`
-   `PUT /api/notes/{noteId}`
-   `POST /api/notes/{noteId}/submit-review`
-   `POST /api/notes/{noteId}/approve` (only after approval/signature
    requirements are confirmed)
-   `GET /api/notes/{noteId}/export`

Every endpoint that accesses patient or visit data must verify the
caller's authorization on the server.

## 10. Frontend UX guidance

-   Use a clear dashboard with patient search and recent visits.
-   Use a sectioned form with save-draft behavior.
-   Show validation errors next to fields.
-   Preserve entered data if AI generation fails.
-   Show generation progress and actionable errors.
-   Display source information and AI draft side by side when practical.
-   Make editing straightforward; do not force regeneration to correct a
    sentence.
-   Show note status and version history.
-   Design for tablet use, accessible controls, and keyboard navigation.
-   Avoid decorative complexity; prioritize speed and reliability during
    a nurse's workflow.

## 11. Coding-agent rules

When working in this repository:

1.  First inspect the existing project structure, package files, and
    current implementation.
2.  Do not overwrite working code or scaffold a new app without checking
    what exists.
3.  Follow established naming, formatting, and architecture conventions.
4.  Keep changes small and explain the files changed.
5.  Add tests for business logic, validation, authorization, and AI
    response handling.
6.  Never use real patient data in fixtures, screenshots, tests, or
    documentation.
7.  Use synthetic patient data only.
8.  Never hardcode secrets, API keys, connection strings, or
    credentials.
9.  Keep AI calls server-side and behind an interface.
10. Do not implement clinical rules or mandatory clinical fields without
    confirmation.
11. Do not claim HIPAA compliance; compliance requires organizational,
    contractual, and technical review.
12. If a requirement is ambiguous or affects clinical workflow, privacy,
    security, or data retention, stop and ask the project owner rather
    than guessing.
13. Update this document when a confirmed architecture or product
    decision changes.
14. Before finishing a task, run relevant tests/builds and report
    failures honestly.

## 12. Development phases

### Phase 1 --- Requirements and UI prototype

-   Review sample note formats (properly de-identified)
-   Confirm user roles and approval workflow
-   Confirm required visit sections
-   Create screen designs and navigation
-   Agree on MVP acceptance criteria

### Phase 2 --- Core application

-   Authentication and authorization
-   Patient directory and profile
-   Visit form and draft persistence
-   Visit history
-   Database migrations and tests

### Phase 3 --- AI documentation

-   AI service abstraction
-   Approved prompt/template
-   Structured output validation
-   Draft generation and editing
-   Versioning and quality evaluation

### Phase 4 --- Security and pilot readiness

-   Compliance/vendor review
-   Security review and testing
-   Audit trail
-   Backup and recovery test
-   User acceptance testing
-   Controlled pilot using approved data

## 13. Open decisions --- do not assume

The project owner / clinical stakeholder must answer:

-   Is this for one hospice organization initially or multiple?
-   What note types are required (routine visit, admission, follow-up,
    etc.)?
-   What exact format or template must be followed?
-   Which fields are mandatory?
-   Who may create, edit, review, approve, and sign notes?
-   Does the organization already have an EHR/EMR? Is integration
    required?
-   Is PDF export sufficient for MVP?
-   What patient identifiers are necessary?
-   What are retention, correction, amendment, and deletion rules?
-   Which cloud provider and AI provider are approved?
-   What BAAs and vendor approvals are required?
-   Who owns the software, source code, and ongoing maintenance?
-   What is the pilot size and expected monthly visit volume?

## 14. Definition of done for the MVP

A feature is not complete merely because the UI works. For each relevant
feature:

-   UI and backend validation are implemented.
-   Authorization is tested server-side.
-   Errors are handled without losing user-entered data.
-   Sensitive information is not exposed in logs or URLs.
-   Automated tests cover important paths.
-   Documentation is updated.
-   The application builds and tests pass.
-   Clinical workflow has been reviewed by the designated stakeholder
    where applicable.

For AI note generation specifically:

-   Output conforms to the approved schema.
-   Unsupported additions are tested for and minimized.
-   Invalid responses fail safely.
-   The draft is clearly labeled.
-   Nurse review is required before finalization.
-   Prompt/model version and generation metadata are recorded where
    appropriate.

------------------------------------------------------------------------

**Current guiding principle:** Build a reliable, secure nursing
documentation workflow first. Add AI as a controlled drafting
capability, with the nurse retaining clinical responsibility and the
organization approving all real-data processing.
