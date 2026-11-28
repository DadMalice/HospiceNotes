# HospiceNotes Prototype

A frontend-only prototype for exploring a hospice nursing visit workflow.
This project is not a clinical system and is not for real patient data.

## Run locally

```powershell
cd frontend
npm install
npm run dev
```

The prototype includes a login/sign-up screen and a routine-visit form.
Authentication is visual only; submitting the form opens the visit screen.
The remaining form tabs are placeholders.

## Safety and scope

- Use synthetic data only.
- Do not enter real patient information.
- No backend, persistence, authorization, or AI generation is implemented.
- Reference files are excluded from Git by the root `.gitignore`.

## Build

```powershell
cd frontend
npm run build
```
