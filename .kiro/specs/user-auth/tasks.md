# Implementation Plan: User Authentication (user-auth)

## Overview

Add JWT-based login/signup authentication to the existing MERN Student CRUD app. The backend gains a User model, auth controller, auth routes, and a protect middleware. The frontend gains AuthContext, PrivateRoute, Login/Signup pages, and updated routing and API calls.

## Tasks

- [x] 1. Set up backend auth dependencies and environment config
  - Install `bcryptjs` and `jsonwebtoken` in `Crud_app/backend`
  - Add `JWT_SECRET` variable to `.env` (create if missing) in `Crud_app/backend`
  - _Requirements: 1.5, 2.4_

- [ ] 2. Create the User model
  - [x] 2.1 Create `Crud_app/backend/models/User.js`
    - Define Mongoose schema with `username` (String, required), `email` (String, required, unique), `password` (String, required)
    - Export the model
    - _Requirements: 1.1, 1.2_

- [ ] 3. Implement the auth controller and routes
  - [x] 3.1 Create `Crud_app/backend/controllers/authController.js`
    - Implement `register`: validate required fields (400), check duplicate email (409), hash password with bcryptjs, save User, return 201 + signed JWT
    - Implement `login`: validate required fields (400), find user by email (401 if not found), compare password hash (401 if mismatch), return 200 + signed JWT with 7-day expiry
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5_

  - [ ]* 3.2 Write property test for duplicate email rejection (Property 5)
    - **Property 5: Duplicate email registration is always rejected**
    - **Validates: Requirements 1.3**
    - Use `fast-check` with arbitrary valid email strings; call `register` twice with the same email and assert the second call returns 409
    - Tag: `// Feature: user-auth, Property 5: Duplicate email always rejected`

  - [ ]* 3.3 Write property test for password never stored in plaintext (Property 1)
    - **Property 1: Password is never stored in plaintext**
    - **Validates: Requirements 1.2**
    - Use `fast-check` with arbitrary non-empty password strings; assert `bcrypt.hash(password, 10)` result does not equal the original string
    - Tag: `// Feature: user-auth, Property 1: Password never stored in plaintext`

  - [ ]* 3.4 Write property test for valid credentials producing a verifiable JWT (Property 2)
    - **Property 2: Valid credentials always produce a verifiable JWT**
    - **Validates: Requirements 2.4**
    - Use `fast-check` with arbitrary username/email/password; after registration assert the returned token passes `jwt.verify(token, secret)` and decoded payload contains `id`
    - Tag: `// Feature: user-auth, Property 2: Valid credentials produce a verifiable JWT`

  - [ ]* 3.5 Write unit tests for authController
    - `register` returns 400 when any required field is missing
    - `register` returns 409 when email already exists
    - `register` returns 201 + JWT on valid input
    - `login` returns 401 when email is not found
    - `login` returns 401 when password does not match
    - `login` returns 200 + JWT on valid credentials
    - _Requirements: 1.1, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5_

  - [x] 3.6 Create `Crud_app/backend/routes/authRoutes.js`
    - Mount `POST /register` → `authController.register`
    - Mount `POST /login` → `authController.login`
    - _Requirements: 1.1, 2.1_

- [ ] 4. Implement the JWT protect middleware
  - [x] 4.1 Create `Crud_app/backend/middleware/authMiddleware.js`
    - Export `protect` function: read `Authorization` header, expect `Bearer <token>` format
    - Call `jwt.verify()` with `JWT_SECRET`; on success attach decoded payload to `req.user` and call `next()`
    - Return 401 with descriptive message when header is missing or token is invalid/expired
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [ ]* 4.2 Write property test for invalid token always rejected (Property 3)
    - **Property 3: Invalid or missing token is always rejected**
    - **Validates: Requirements 5.1, 5.2, 5.3**
    - Use `fast-check` with arbitrary strings and tokens signed with wrong secrets; assert `protect` returns 401 and the student controller is NOT called
    - Tag: `// Feature: user-auth, Property 3: Invalid token always rejected`

  - [ ]* 4.3 Write property test for valid token always allows access (Property 4)
    - **Property 4: Valid token always allows access**
    - **Validates: Requirements 5.4**
    - Use `fast-check` with arbitrary MongoDB-style id strings; sign a JWT with the correct secret and future expiry; assert `protect` calls `next()`
    - Tag: `// Feature: user-auth, Property 4: Valid token always allows access`

  - [ ]* 4.4 Write unit tests for protect middleware
    - Returns 401 with no Authorization header
    - Returns 401 with an invalid/expired token
    - Calls `next()` and attaches `req.user` with a valid token
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [ ] 5. Wire auth routes and protect middleware into the Express server
  - [x] 5.1 Update `Crud_app/backend/server.js`
    - Import and mount `authRoutes` at `/auth`
    - _Requirements: 1.1, 2.1_

  - [x] 5.2 Update `Crud_app/backend/routes/studentRoutes.js`
    - Import `protect` from `authMiddleware.js`
    - Apply `protect` middleware to all four student routes (`/add`, `/all`, `/update/:id`, `/delete/:id`)
    - _Requirements: 5.5_

- [ ] 6. Checkpoint — Ensure all backend tests pass
  - Run the backend test suite; ensure all unit and property tests pass. Ask the user if any questions arise.

- [ ] 7. Set up frontend auth dependencies and routing
  - Install `react-router-dom` in `Crud_app/frontend` if not already present
  - _Requirements: 3.1, 3.2_

- [ ] 8. Create AuthContext
  - [x] 8.1 Create `Crud_app/frontend/src/context/AuthContext.jsx`
    - Create a React Context with `token` state (initialised from `localStorage.getItem("token")`)
    - Expose `login(token)` (saves to localStorage + updates state) and `logout()` (removes from localStorage + clears state) via context value
    - Export `AuthProvider` and `useAuth` hook
    - _Requirements: 1.7, 2.7, 4.2_

- [ ] 9. Create PrivateRoute component
  - [x] 9.1 Create `Crud_app/frontend/src/components/PrivateRoute.jsx`
    - Read `token` from `AuthContext`
    - If token exists render children; otherwise redirect to `/login`
    - _Requirements: 3.1, 3.2, 3.3_

- [ ] 10. Create Login and Signup pages
  - [-] 10.1 Create `Crud_app/frontend/src/api/authApi.js`
    - Export `loginUser(email, password)` → `POST /auth/login`
    - Export `registerUser(username, email, password)` → `POST /auth/register`
    - _Requirements: 1.7, 2.7_

  - [ ] 10.2 Create `Crud_app/frontend/src/pages/Login.jsx`
    - Render form with email + password fields and a submit button
    - On submit call `loginUser`, on success call `login(token)` from context and navigate to `/`
    - On error display `err.response.data.message` below the form
    - If token already present in context redirect straight to `/`
    - _Requirements: 2.6, 2.7, 2.8, 2.9, 3.4_

  - [ ] 10.3 Create `Crud_app/frontend/src/pages/Signup.jsx`
    - Render form with username + email + password fields and a submit button
    - On submit call `registerUser`, on success call `login(token)` from context and navigate to `/`
    - On error display `err.response.data.message` below the form
    - If token already present in context redirect straight to `/`
    - _Requirements: 1.6, 1.7, 1.8, 1.9, 3.4_

- [ ] 11. Update studentApi.js and App.jsx
  - [ ] 11.1 Update `Crud_app/frontend/src/api/studentApi.js`
    - Add `authHeader()` helper that reads `localStorage.getItem("token")` and returns `{ headers: { Authorization: \`Bearer \${token}\` } }`
    - Pass `authHeader()` to every Axios call (`getStudents`, `addStudent`, `updateStudent`, `deleteStudent`)
    - _Requirements: 5.6_

  - [ ] 11.2 Update `Crud_app/frontend/src/App.jsx`
    - Wrap the app in `<AuthProvider>` and `<BrowserRouter>`
    - Add a Logout button visible on the Dashboard; on click call `logout()` from context and navigate to `/login`
    - Define routes: `/` → `<PrivateRoute><Dashboard /></PrivateRoute>`, `/login` → `<Login />`, `/signup` → `<Signup />`
    - _Requirements: 3.1, 4.1, 4.2, 4.3_

- [ ] 12. Final checkpoint — Ensure all tests pass
  - Run the full test suite (backend unit, property, and frontend integration tests). Ensure all tests pass. Ask the user if any questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Property tests use `fast-check` with a minimum of 100 iterations each
- Checkpoints ensure incremental validation before moving to the next layer
