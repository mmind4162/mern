# Requirements Document

## Introduction

This feature adds user authentication to the existing MERN Student CRUD application. Currently, the app allows anyone to access the Student Management dashboard without any identity verification. This feature introduces a Signup page, a Login page, JWT-based session management, and protected routes so that only authenticated users can access student data. Passwords are stored securely using bcrypt hashing.

## Glossary

- **Auth_Service**: The Express backend module responsible for handling registration, login, and token validation.
- **Auth_Client**: The React frontend module responsible for rendering login/signup forms, storing tokens, and enforcing protected routes.
- **User**: A person who registers and logs in to access the Student Management dashboard.
- **JWT**: JSON Web Token — a signed, stateless token issued by the Auth_Service upon successful login and used to authorize subsequent requests.
- **Token**: A JWT stored in the browser's localStorage, representing an authenticated session.
- **Protected_Route**: A React component that checks for a valid Token before rendering the Student Management dashboard; redirects unauthenticated users to the Login page.
- **Dashboard**: The existing Student Management System (CRUD) page, accessible only to authenticated Users.

---

## Requirements

### Requirement 1: User Registration

**User Story:** As a new user, I want to register with a username, email, and password, so that I can create an account and access the Student Management dashboard.

#### Acceptance Criteria

1. THE Auth_Service SHALL expose a `POST /auth/register` endpoint that accepts a username, email, and password.
2. WHEN a registration request is received, THE Auth_Service SHALL hash the password using bcrypt before storing the User record in MongoDB.
3. WHEN a registration request is received with an email that already exists in the database, THE Auth_Service SHALL return a 409 status code with a descriptive error message.
4. WHEN a registration request is received with a missing username, email, or password field, THE Auth_Service SHALL return a 400 status code with a descriptive error message.
5. WHEN a valid registration request is received, THE Auth_Service SHALL return a 201 status code and a JWT signed with a secret key.
6. THE Auth_Client SHALL render a Signup page containing input fields for username, email, and password, and a submit button.
7. WHEN the Signup form is submitted, THE Auth_Client SHALL send the registration data to `POST /auth/register` and store the returned Token in localStorage.
8. WHEN registration succeeds, THE Auth_Client SHALL redirect the User to the Dashboard.
9. WHEN registration fails, THE Auth_Client SHALL display the error message returned by the Auth_Service.

---

### Requirement 2: User Login

**User Story:** As a registered user, I want to log in with my email and password, so that I can access the Student Management dashboard.

#### Acceptance Criteria

1. THE Auth_Service SHALL expose a `POST /auth/login` endpoint that accepts an email and password.
2. WHEN a login request is received with an email that does not exist in the database, THE Auth_Service SHALL return a 401 status code with a descriptive error message.
3. WHEN a login request is received with a password that does not match the stored hash, THE Auth_Service SHALL return a 401 status code with a descriptive error message.
4. WHEN a valid login request is received, THE Auth_Service SHALL return a 200 status code and a JWT signed with a secret key and an expiry of 7 days.
5. WHEN a login request is received with a missing email or password field, THE Auth_Service SHALL return a 400 status code with a descriptive error message.
6. THE Auth_Client SHALL render a Login page containing input fields for email and password, and a submit button.
7. WHEN the Login form is submitted, THE Auth_Client SHALL send the credentials to `POST /auth/login` and store the returned Token in localStorage.
8. WHEN login succeeds, THE Auth_Client SHALL redirect the User to the Dashboard.
9. WHEN login fails, THE Auth_Client SHALL display the error message returned by the Auth_Service.

---

### Requirement 3: Protected Routes

**User Story:** As the system, I want unauthenticated users to be redirected to the Login page, so that student data is only accessible to authenticated users.

#### Acceptance Criteria

1. THE Auth_Client SHALL wrap the Dashboard in a Protected_Route component.
2. WHEN a User navigates to the Dashboard without a Token present in localStorage, THE Protected_Route SHALL redirect the User to the Login page.
3. WHILE a Token is present in localStorage, THE Protected_Route SHALL render the Dashboard without redirecting.
4. THE Auth_Client SHALL redirect Users who navigate to the Login or Signup page while already holding a valid Token directly to the Dashboard.

---

### Requirement 4: Logout

**User Story:** As an authenticated user, I want to log out, so that my session is cleared and no one else can access my account from this browser.

#### Acceptance Criteria

1. THE Auth_Client SHALL render a Logout button on the Dashboard that is visible to authenticated Users.
2. WHEN the Logout button is clicked, THE Auth_Client SHALL remove the Token from localStorage.
3. WHEN the Token is removed, THE Auth_Client SHALL redirect the User to the Login page.

---

### Requirement 5: JWT Verification Middleware

**User Story:** As the system, I want all protected API endpoints to verify the JWT on every request, so that only authenticated users can read or modify student data.

#### Acceptance Criteria

1. THE Auth_Service SHALL provide a middleware function that reads the `Authorization` header and validates the JWT signature and expiry.
2. WHEN a request to a protected endpoint is received without an `Authorization` header, THE Auth_Service SHALL return a 401 status code with a descriptive error message.
3. WHEN a request to a protected endpoint is received with an expired or invalid JWT, THE Auth_Service SHALL return a 401 status code with a descriptive error message.
4. WHEN a request to a protected endpoint is received with a valid JWT, THE Auth_Service SHALL call the next middleware and allow the request to proceed.
5. THE Auth_Service SHALL apply the JWT verification middleware to all existing `/students` routes.
6. WHEN the Auth_Client sends a request to a `/students` endpoint, THE Auth_Client SHALL include the Token from localStorage in the `Authorization` header as a Bearer token.
