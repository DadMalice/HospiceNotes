# HospiceNotes Prototype

A frontend-only prototype for exploring a hospice nursing visit workflow.
This project is not a clinical system and is not for real patient data.

## Run locally

```powershell
cd frontend
npm install
npm run dev
```

The prototype includes:

- Login/sign-up and logout (visual only; logout resets the demo session)
- Nurse dashboard with patient search and a review queue
- Synthetic patient profile and visit history
- Multi-section routine visit form
- Sample note review with source comparison and review flags
- Sign-confirmation dialog and a simulated signed-note screen

The UI follows the five MagicPatterns screens shared for this project.

## Safety and scope

- Use synthetic data only.
- Do not enter real patient information.
- No backend, persistence, authorization, AI provider, or electronic signature is implemented.
- Note generation and signing are local prototype interactions only.
- Reference files are excluded from Git by the root `.gitignore`.

## Build

```powershell
cd frontend
npm run build
```
