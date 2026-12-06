# Iteration log - Part C

## Iteration 1 - Project review and plan for Part C (C1)

Model: Used Claude.

### Summary of the prompts sent

Guidance to build Part C of the project: a review of the whole project (the Practice 2 brief, the files of the project, the repository and the work of Parts A and B) and a plan to rebuild the pages as a React application with Vite.

### Summary of the response

Claude reviewed Parts A and B and the Practice 1 pages in public/, and found what Part C needed that the backend did not have yet:
- No endpoint returned the fixed lists (categories, sizes, statuses...), but the brief asks every select to be filled from the API.
- The image paths stored in the database (images/...) point to public/images, which has to be removed.
- express.static had to be removed from app.js.
- The README still said that the front-end integration was pending.

It delivered a ready-made client/ folder (Vite + React), the new GET /api/lists endpoint and a step-by-step guide.

### Decisions made

- Work on a separate branch (part-c-react).
- Keep the original styles.css and the same markup, so the site looks the same as in Practice 1.
- Use one generic Crud component instead of ten copies of the same list and form code.
- Keep the customers CRUD on the login page and add real login and sign-up forms (users) above it.
- Only garments are protected in the interface (admin only), matching the authorization rule of Part B.

### Verification

- Read the guide and the files before copying them.
- Everything was checked afterwards with the manual test list (iteration 6).

## Iteration 2 - GET /api/lists and removing express.static (C2)

Model: Used Claude.

### Summary of the prompts sent

Questions about where exactly to put the new lines in app.js and how to remove express.static.

### Decisions made

- Create src/routes/lists.js, which imports the constants from the validators, so the lists have a single source of truth and the page and the server cannot disagree.
- Add the require line and the app.use("/api/lists", ...) line to app.js.
- Remove express.static and the path import from app.js.

### Verification

- grep on app.js: the two lines for the lists are there and no static line is left.
- Opened http://localhost:3000/api/lists in the browser: it returns a JSON with eight lists.
- Commit: "Add GET /api/lists and remove express.static".

## Iteration 3 - Environment problems on Windows (C3)

Model: Used Claude.

### Summary of the prompts sent

A screenshot of the error "node: .env: not found" when running npm start, and the error log of npm install, where node-gyp could not find Visual Studio.

### Summary of the response

- The .env file is not stored in Git. It is created from .env.example, and JWT_SECRET must be a long random string.
- better-sqlite3 contains C++ code. When npm does not find a precompiled binary for the machine, it compiles the package and needs the Visual Studio Build Tools.

### Decisions made

- Create .env with cp .env.example .env and generate the secret with Node's crypto module.
- First attempt: install Node 22 LTS. The installer first failed (it ended prematurely over the installed Node 24), and once Node 22 was installed, npm install still tried to compile the package, so this did not solve the problem.
- Final fix: install the Visual Studio Build Tools with the "Desktop development with C++" workload, restart, delete node_modules and run npm install again.
- Checked the course material: the course uses Node 24 LTS and better-sqlite3 in its SQLite example, and it does not mention the Build Tools.

### Verification

- npm install finished without errors.
- npm run db:reset printed "Database rebuilt".
- npm start printed "JAPS running at http://localhost:3000".

## Iteration 4 - Vite app and moving the assets (C4)

Model: Used Claude.

### Summary of the prompts sent

Questions about where to type the git mv commands and in which order to do the steps.

### Decisions made

- Create the app with npm create vite@latest client -- --template react and install react-router-dom.
- Delete the template files (App.css, index.css and the assets folder).
- Move the images, the logo and styles.css with git mv, so Git keeps their history.
- A first attempt pasted several commands at once and Vite started its development server in the middle of them. We stopped it with Ctrl+C and ran the commands one by one.

### Verification

- ls client/public and ls client/src showed images, japs-logo.svg and styles.css.
- git ls-files listed the 25 images, the logo, styles.css and lists.js.

## Iteration 5 - Layout route with Outlet (C5)

Model: Used Claude.

### Summary of the prompts sent

After reading the course labs, we asked Claude to change its first version (a Page component wrapped around every page) into a layout route with <Outlet />, as taught in the routing lab.

### Decisions made

- Layout.jsx holds the header, the nav, the footer and the cart toast, and renders the page of the current route where <Outlet /> is.
- The title and the tagline of each page come from an object (PAGES) that is searched with the current path from useLocation.
- The pages only return their own sections.

### Verification

- Ran the application again after the change and repeated the manual tests of iteration 6.

## Iteration 6 - Copying the code and manual tests (C6)

Model: Used Claude.

### Summary of the prompts sent

Questions about which files to copy from the zip and how to open the browser console (F12 opened the calculator on the laptop).

### Decisions made

- Copy index.html, vite.config.js and the src/ folder. Do not copy package.json, because ours already had react-router-dom.
- Run two terminals: npm start for the API and npm run dev inside client/ for Vite.

### Verification

Manual test list, all passed:
- Home, Collections, Lookbook, Stores, Workshop and Cart load their data from the API.
- The search box and the category filter work (the request carries the query string).
- Without login there is no form for garments; as admin there is one, and create, edit and delete work.
- A wrong password gives "Invalid credentials"; a correct login shows the user in the menu and survives a page reload.
- Sign-up creates a customer account and logs in; logout works.
- Cart: add, change quantity, remove, and it survives a reload.
- All selects are filled from the API.

## Iteration 7 - Cleaning up and Git (C7)

Model: Used Claude.

### Summary of the prompts sent

Questions about what to check before the commit and how to open the Pull Request.

### Decisions made

- Remove public/ with git rm -r public, and update the README and the .gitignore.
- Check git status and git ls-files: no .env, no .db file, no node_modules and no dist folder in the commit.
- Push the branch part-c-react and open a Pull Request to main.

### Verification

- git status and git ls-files were reviewed before the commit, and the push finished without errors.

## Errors of the AI that we caught

- The first answer did not foresee the Windows build problem of better-sqlite3, and its first fix (Node 22) did not solve it.
- Step 0 of the guide said what had to be done but not how; we asked for it to be explained step by step.
- The first version of the front end used a Page component instead of the layout route with Outlet taught in class, so we asked for it to be changed.
- Some commands were given in a block that was pasted all at once and ran in the wrong order (the Vite development server started in the middle).

## New hooks explored (for Part D)

| Hook | Where we use it | What it improved |
|---|---|---|
| useReducer | components/Crud.jsx (form state: values, field errors, id being edited and message) | The four pieces of the form change together, so one reducer describes every change in a single place |
| Custom hook useFetch | hooks/useFetch.js | Loading, error and data are written once instead of in every page that only reads data |
| Custom hook useDebounce | hooks/useDebounce.js (search box of Collections) | The server receives one request when the user stops typing, not one per key |