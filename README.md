# Post Composer

Frontend module implementing platform-aware post composition and draft
management (React + Vite).

## Features
- Controlled-component post composer with live character counting
- Platform selection (Twitter, LinkedIn, Instagram) with per-platform limits
- Strategy Design Pattern for validation (`src/utils/validationStrategies.js`)
- Custom hooks: `useForm` (controlled input logic), `useDrafts` (localStorage CRUD)
- Mock API layer with simulated network delay + retry-on-failure logic (`src/utils/mockApi.js`)
- Toast notifications (react-toastify) for save/update/delete/error events
- Draft persistence via `localStorage` — save, edit, delete

## Setup
```bash
npm install
npm run dev
```
Then open the printed local URL (typically http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## Project Structure
```
src/
  hooks/
    useForm.js        # controlled input state abstraction
    useDrafts.js       # localStorage-backed CRUD for drafts
  utils/
    validationStrategies.js  # Strategy pattern per-platform validation
    mockApi.js                # simulated backend + retry logic
  components/
    PlatformSelector.jsx
    PostComposer.jsx
    DraftManager.jsx
  App.jsx
  main.jsx
  index.css
```
