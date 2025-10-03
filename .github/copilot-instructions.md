# Copilot Instructions for wine-website

## Project Overview
This is a React web application for discovering wines, bootstrapped with Create React App. The codebase is organized for modularity and maintainability, with clear separation between components, pages, services, and styles.

## Key Architecture & Patterns
- **Pages** (`src/pages/`): Top-level views (e.g., `Home.js`, `DiscoverWines.js`, `WineDetail.js`) that compose the main routes.
- **Components** (`src/components/`): Reusable UI elements, grouped by domain (e.g., `wine/`, `layout/`).
  - `wine/`: Handles wine-specific UI (e.g., `WineCard`, `WineFilter`).
  - `layout/`: Shared layout elements (`Header`, `Footer`).
- **Services** (`src/services/`): Data access and business logic. Example: `wineData.js` for fetching/managing wine data.
- **Styles** (`src/styles/`): CSS modules for each major component/page. Use the matching CSS file for each React file (e.g., `WineCard.js` ↔ `WineCard.css`).
- **Assets** (`src/assets/`): Images and static files, referenced in components/pages as needed.

## Developer Workflows
- **Start Development Server:**
  ```shell
  npm start
  ```
  Runs on [http://localhost:3000](http://localhost:3000).
- **Run Tests:**
  ```shell
  npm test
  ```
- **Build for Production:**
  ```shell
  npm run build
  ```
- **No custom scripts or build steps** beyond Create React App defaults.

## Project-Specific Conventions
- **Component Structure:**
  - Use function components and React hooks (no class components).
  - Group related files (JS + CSS) together by feature.
- **Data Flow:**
  - Data is fetched via service files (e.g., `wineData.js`).
  - Pass data and callbacks via props; avoid global state unless necessary.
- **Routing:**
  - Page components represent routes; navigation is handled at the page level.
- **Styling:**
  - Use CSS modules in `src/styles/` for scoped styles.
  - Reference images from `src/assets/images/`.

## Integration Points
- **No backend integration** is present; all data is local or static.
- **No custom middleware or API clients** detected.
- **No environment variable usage** beyond Create React App defaults.

## Examples
- To add a new wine card, update `WineCard.js` and its CSS in `src/components/wine/`.
- To add a new page, create a JS file in `src/pages/` and a matching CSS file in `src/styles/`.
- For new data logic, extend `src/services/wineData.js`.

## References
- `src/pages/` — Main app views
- `src/components/` — UI building blocks
- `src/services/wineData.js` — Data logic
- `src/styles/` — CSS modules
- `src/assets/images/` — Static images

---
For more details, see `README.md` or the Create React App documentation.
