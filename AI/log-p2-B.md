# Log de iteraciones - Parte B

## Iteración 1 - Environment setup and dependencies (B1)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Ayuda para actualizar el proyecto con la Parte A, configurar el entorno de desarrollo e instalar las dependencias necesarias para la autenticación, mediante explicaciones paso a paso.

### Resumen de la respuesta

- Git and GitHub workflow.
- Node.js and npm configuration.
- Troubleshooting better-sqlite3 installation.
- Environment variables and JWT secret configuration.
- Database migration and server startup.
- Installation of bcryptjs and jsonwebtoken.
- Explanation of authentication, authorization and password hashing.

### Decisiones tomadas

- Continue working on main.
- Preserve the existing project architecture.
- Use bcryptjs to avoid native compilation requirements.
- Keep the JWT secret outside the repository.

### Verificación

- SQLite connection: successful.
- Initial migration: successful.
- Website navigation: successful.
- bcryptjs and jsonwebtoken: successfully installed.

## Iteración 2 - Users table (B2)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Guidance on creating the users table, understanding SQL constraints, password hashing and the differences between users and customers.

### Decisiones tomadas

- Create a separate migration named `002_users.sql`.
- Follow the SQL conventions established in Part A.
- Store password hashes instead of plain-text passwords.
- Restrict roles to admin and customer.
- Assign customer as the default role.
- Generate the creation date automatically.

### Verificación

Executed `npm run db:migrate` successfully.

Result: Applied 002_users.sql.

## Iteración 3 - Users model (B3)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Step-by-step guidance on creating the users model, using customersModel.js as a reference and understanding prepared SQL statements, JavaScript functions and CommonJS modules.

### Decisiones tomadas

- Follow the existing model structure from Part A.
- Use prepared SQL statements with parameter placeholders.
- Implement findById, findByEmail and create.
- Return null when a user is not found.
- Store only the password hash.
- Use the default customer role when creating accounts.
- Import and export the users model in models/index.js.

### Verificación

- Server startup using npm start: successful.
- Individual authentication endpoint tests: pending.

## Iteración 4 - Authentication validators (B4)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Guidance on implementing authentication validators using customersValidator.js and customersController.js as references.

### Decisiones tomadas

- Implement separate validateSignup and validateLogin functions.
- Reuse the existing email regular expression.
- Validate the name and email according to the database constraints.
- Require passwords to contain at least 8 characters.
- Preserve the original password without trimming it.
- Follow the existing validation result and HTTP 400 error format.

### Verificación

- Validation logic reviewed.
- Existing HTTP 400 response format identified in customersController.js.
- HTTP endpoint tests pending.

## Iteración 5 - Authentication controller (B5)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Step-by-step guidance on implementing signup, login and me functions, understanding asynchronous functions, password hashing, password comparison and JWT generation.

### Decisiones tomadas

- Follow the existing controller structure from Part A.
- Validate request data before accessing the database.
- Normalize email addresses before storing them.
- Return HTTP 409 when an email is already registered.
- Hash passwords using bcryptjs with 10 salt rounds.
- Compare passwords using bcrypt.compare.
- Generate JWT tokens containing the user ID and role.
- Set JWT expiration to one hour.
- Never include passwords or password hashes in API responses.

### Verificación

- Successful signup: HTTP 201.
- Successful login: HTTP 200.
- Incorrect password: HTTP 401.
- Duplicate email: HTTP 409.
- Invalid signup data: HTTP 400.


## Iteración 6 - Authentication routes (B6)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Guidance on creating the authentication router and connecting it to app.js, following the existing Express routing structure.

### Decisiones tomadas

- Create src/routes/auth.js.
- Implement POST /signup, POST /login and GET /me.
- Mount the authentication router under /api/auth.
- Keep the existing application architecture.
- Register the router before the 404 handler.

### Verificación

- Server startup: successful.
- Authentication endpoints accessible through Postman.


## Iteración 7 - Authentication middleware (B7)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Explanation of Express middleware, Authorization headers, Bearer tokens, JWT verification and the difference between HTTP 401 and HTTP 403.

### Decisiones tomadas

- Create src/middleware/auth.js.
- Implement requireAuth to verify JWT tokens.
- Store the decoded token in req.user.
- Implement requireRole to check user permissions.
- Return HTTP 401 for missing or invalid tokens.
- Return HTTP 403 when an authenticated user lacks permissions.
- Use next() to continue the request when authorization succeeds.

### Verificación

- Profile request with valid token: HTTP 200.
- Profile request without token: HTTP 401.
- Profile request with invalid token: HTTP 401.


## Iteración 8 - Role-based authorization (B8)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Guidance on applying authentication and authorization middleware to the garments router and understanding the order of middleware execution.

### Decisiones tomadas

- Keep GET requests public.
- Protect POST, PUT and DELETE garment operations.
- Require the admin role for garment modifications.
- Apply requireAuth before requireRole("admin").
- Preserve the existing garment controllers.

### Verificación

- Public garment list: HTTP 200.
- Customer creating a garment: HTTP 403.
- Admin creating a garment: HTTP 201.
- Admin deleting a garment: HTTP 204.
- Creating a garment without a token: HTTP 401.


## Iteración 9 - Demo users and database seed (B9)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Guidance on generating password hashes, creating demo accounts and adding them to the existing database seed.

### Decisiones tomadas

- Create a script to generate bcrypt password hashes.
- Add an admin and a customer demo account.
- Store only password hashes in seed.sql.
- Preserve the existing demo data from Part A.
- Use demo credentials for local testing only.

### Verificación

- Password hash generation: successful.
- Database reset and migrations: successful.
- Demo data restored successfully.
- Admin and customer login: successful.


## Iteración 10 - API testing and debugging (B10)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Step-by-step assistance with manual API testing using the Postman extension for Visual Studio Code, including request configuration, JSON bodies, Bearer tokens and HTTP response interpretation.

### Problemas encontrados y soluciones

- The signup endpoint initially returned HTTP 500 because validateSignup did not return its validation result. The missing return statement was added and the endpoint was tested again successfully.
- Postman collection import failed in the VS Code extension. The existing collection JSON file was updated manually instead.
- Additional characters appeared when pasting a command into the terminal. The command was entered again correctly.

### Decisiones tomadas

- Preserve the Postman collection from Part A.
- Add a folder for authentication and authorization tests.
- Add adminToken and customerToken collection variables.
- Save JWT tokens automatically after successful login.
- Include the admin token in protected garment requests.
- Test both successful and unsuccessful authentication requests.

### Verificación

- All 15 documented manual tests passed.
- HTTP status codes 200, 201, 204, 400, 401, 403 and 409 verified.
- Postman collection JSON syntax: valid.
- Automated collection execution: pending.


## Iteración 11 - Test matrix and documentation (B11)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Assistance with documenting the manual test results and updating README.md to reflect the authentication and authorization implementation.

### Decisiones tomadas

- Document the test matrix in README.md.
- Include expected and actual HTTP status codes.
- Update the existing garment endpoints.
- Document the three new authentication endpoints.
- Explain password hashing, JWT expiration and user roles.
- Include local demo account credentials.
- Update Postman execution instructions.
- Update outdated authentication information.
- Preserve the documentation developed by the other team members.
- Distinguish manual test results from pending automated tests.

### Verificación

- All 15 manual test results documented.
- Authentication endpoints documented.
- Role permissions documented.
- Demo accounts documented.
- Markdown table preview checked.
- README content reviewed.


## Iteración 12 - AI usage documentation (B12)

Model: Used ChatGPT.

### Resumen de los prompts enviados

Assistance with documenting the development process, technical decisions, errors, corrections and verification results from Part B.

### Decisiones tomadas

- Summarize the actual interactions instead of reproducing entire conversations.
- Organize the log according to the development stages.
- Document errors and their solutions transparently.
- Distinguish verified results from pending tasks.
- Use AI as a learning and development support tool.

### Verificación

- Development iterations B1-B12 documented.
- Decisions and manual testing results recorded.
- Automated testing and final repository review remain pending.

## Iteración 13 - Final code review

- Added header comments to the new source files.
- Corrected the maximum name length from 80 to 60 characters to match the database constraint.
- Tested signup with a 61-character name.
- Expected and actual response: HTTP 400.
- All 16 documented manual tests passed.

## Iteración 14 - Automated collection verification

Model: Used ChatGPT.

### Problemas encontrados y soluciones

- The Postman collection could not be imported through the VS Code extension.
- The problem was resolved by importing the JSON content directly into the Postman desktop application.

### Verificación

- Collection imported successfully.
- 23 requests executed.
- 39 automated tests passed.
- 0 failed tests.
- 0 errors.
- 0 skipped tests.
- Total execution time: 1.833 seconds.
- Average response time: 19 ms.