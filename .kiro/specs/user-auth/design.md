# Design Document: User Authentication (user-auth)

## Overview

This feature adds JWT-based authentication to the existing MERN Student CRUD app. Currently the app has no access control — anyone can read or modify student data. After this feature is implemented, users must register or log in to receive a JWT, which they then include on every request to the `/students` API. The frontend enforces this with a `PrivateRoute` component that redirects unauthenticated visitors to the Login page.

The design intentionally keeps things simple and readable so students can follow along. No third-party auth libraries are introduced — just `bcryptjs`, `jsonwebtoken`, React Context, and React Router.

---

## Architecture

The feature touches both sides of the MERN stack and introduces a small, self-contained auth layer on each side.

```mermaid
flowchart LR
    subgraph Frontend
        A[Login / Signup Pages] -->|POST /auth/login or /register| B[authApi.js]
        B --> C[AuthContext]
        C --> D[PrivateRoute]
        D --> E[Dashboard / App.jsx]
        E -->|GET/POST/PUT/DELETE + Bearer token| F[studentApi.js]
    end

    subgraph Backend
        G[authRoutes.js] --> H[authController.js]
        H --> I[User.js Model]
        H --> J[bcryptjs]
        H --> K[jsonwebtoken]
        L[authMiddleware.js] --> K
        M[studentRoutes.js] --> L
    end

    F -->|HTTP + Authorization header| M
    B -->|HTTP| G
```

**Request flow for a protected student API call:**

1. User logs in → backend returns a JWT → frontend stores it in `localStorage`.
2. `studentApi.js` reads the token from `localStorage` and attaches it as `Authorization: Bearer <token>`.
3. Express receives the request, runs `authMiddleware` first, which verifies the JWT.
4. If valid, the request continues to the student controller. If not, a 401 is returned.

---

## Components and Interfaces

### Backend

#### `models/User.js`
Mongoose model for a registered user.

```
Fields:
  username  String  required
  email     String  required, unique
  password  String  required  (stored as bcrypt hash)
```

#### `controllers/authController.js`
Two exported functions:

| Function | Route | Description |
|---|---|---|
| `register` | `POST /auth/register` | Validates fields, checks for duplicate email, hashes password, saves user, returns JWT |
| `login` | `POST /auth/login` | Finds user by email, compares password hash, returns JWT |

#### `routes/authRoutes.js`
Mounts the two auth controller functions:
```
POST /auth/register  →  authController.register
POST /auth/login     →  authController.login
```

#### `middleware/authMiddleware.js`
Single exported middleware function `protect`:
- Reads `Authorization` header, expects `Bearer <token>` format.
- Calls `jwt.verify()` with the secret from `.env`.
- On success: attaches decoded payload to `req.user` and calls `next()`.
- On failure: returns `401` with a descriptive message.

#### `server.js` changes
Two additions:
```js
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);
```
And the student routes are wrapped with the middleware (handled inside `studentRoutes.js`).

#### `studentRoutes.js` changes
Import `protect` and apply it to all four routes:
```js
const { protect } = require("../middleware/authMiddleware");
router.post("/add", protect, createStudent);
router.get("/all", protect, getAllStudents);
// etc.
```

---

### Frontend

#### `context/AuthContext.jsx`
React Context that holds the auth state for the whole app.

```
State:
  token   string | null   (read from localStorage on mount)

Functions exposed via context:
  login(token)   → saves token to localStorage, updates state
  logout()       → removes token from localStorage, clears state
```

All components that need to know "is the user logged in?" consume this context.

#### `components/PrivateRoute.jsx`
Wrapper component used in the router. Reads `token` from `AuthContext`:
- If token exists → renders the child component (Dashboard).
- If no token → redirects to `/login`.

#### `pages/Login.jsx`
Form with email + password fields. On submit:
1. Calls `POST /auth/login` via `authApi.js`.
2. On success: calls `login(token)` from context, then navigates to `/`.
3. On error: displays the error message from the API.

If the user already has a token, redirects straight to `/`.

#### `pages/Signup.jsx`
Form with username + email + password fields. On submit:
1. Calls `POST /auth/register` via `authApi.js`.
2. On success: calls `login(token)` from context, then navigates to `/`.
3. On error: displays the error message from the API.

If the user already has a token, redirects straight to `/`.

#### `api/studentApi.js` changes
Each Axios call gets an `Authorization` header helper:

```js
const authHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
});

export const getStudents = () => axios.get(`${BASE_URL}/all`, authHeader());
// same pattern for add, update, delete
```

#### `App.jsx` changes
Wrapped in `AuthProvider` and `BrowserRouter`. Routes added:
```
/          →  PrivateRoute → App (Dashboard)
/login     →  Login
/signup    →  Signup
```

---

## Data Models

### User (MongoDB / Mongoose)

```js
{
  username: { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true }  // bcrypt hash, never plaintext
}
```

### JWT Payload

```json
{
  "id": "<MongoDB _id>",
  "iat": 1700000000,
  "exp": 1700604800
}
```

The token is signed with `process.env.JWT_SECRET` and expires in `7d`.

### localStorage

```
Key:   "token"
Value: "<JWT string>"
```

The token is written on login/register success and deleted on logout.

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Password is never stored in plaintext

*For any* registration request with a valid password, the value stored in the `password` field of the User document in MongoDB SHALL NOT equal the original plaintext password.

**Validates: Requirements 1.2**

---

### Property 2: Valid credentials always produce a verifiable JWT

*For any* registered user, submitting their correct email and password to `POST /auth/login` SHALL return a JWT that can be successfully verified with the application's JWT secret.

**Validates: Requirements 2.4**

---

### Property 3: Invalid or missing token is always rejected

*For any* request to a `/students` endpoint that carries no `Authorization` header, an expired token, or a token signed with a wrong secret, the middleware SHALL return a 401 response and the student controller SHALL NOT be called.

**Validates: Requirements 5.1, 5.2, 5.3**

---

### Property 4: Valid token always allows access

*For any* request to a `/students` endpoint that carries a valid, non-expired JWT signed with the correct secret, the middleware SHALL call `next()` and the student controller SHALL handle the request normally.

**Validates: Requirements 5.4**

---

### Property 5: Duplicate email registration is always rejected

*For any* email address that already exists in the database, a subsequent `POST /auth/register` request using that same email SHALL return a 409 status code regardless of the username or password provided.

**Validates: Requirements 1.3**

---

## Error Handling

| Scenario | HTTP Status | Message |
|---|---|---|
| Missing field on register | 400 | "All fields are required" |
| Missing field on login | 400 | "Email and password are required" |
| Email already registered | 409 | "Email already in use" |
| Email not found on login | 401 | "Invalid credentials" |
| Wrong password on login | 401 | "Invalid credentials" |
| No Authorization header | 401 | "No token provided" |
| Expired or invalid token | 401 | "Invalid or expired token" |

**Frontend error display:** Both Login and Signup pages hold an `error` state string. When the API call fails, the error message from `err.response.data.message` is set and rendered in a visible `<p>` element below the form.

**Note on login errors:** The backend intentionally returns the same message ("Invalid credentials") for both "email not found" and "wrong password" to avoid leaking which emails are registered.

---

## Testing Strategy

### Unit Tests (Backend)

Focus on the pure logic in `authController.js` and `authMiddleware.js` using mocked Mongoose and JWT calls:

- `register` returns 400 when any required field is missing
- `register` returns 409 when email already exists
- `register` hashes the password before saving (bcrypt hash ≠ plaintext)
- `register` returns 201 + JWT on valid input
- `login` returns 401 when email is not found
- `login` returns 401 when password does not match
- `login` returns 200 + JWT on valid credentials
- `protect` middleware returns 401 with no Authorization header
- `protect` middleware returns 401 with an invalid/expired token
- `protect` middleware calls `next()` with a valid token

### Property-Based Tests

The following properties are suitable for property-based testing because they must hold across a wide range of inputs (any email, any password, any token string):

**Property 1 — Password never stored in plaintext**
*For any* non-empty password string, `bcrypt.hash(password, 10)` SHALL produce a value that `bcrypt.compare(password, hash)` confirms as matching, and the hash SHALL NOT equal the original string.
- Library: `fast-check` (Node.js)
- Generator: arbitrary non-empty strings as passwords
- Minimum iterations: 100

**Property 2 — Valid credentials produce a verifiable JWT**
*For any* valid user object (arbitrary username, email, password), after registration the returned token SHALL be verifiable with `jwt.verify(token, secret)` and the decoded payload SHALL contain the user's `id`.
- Library: `fast-check`
- Generator: arbitrary strings for username/email/password (with valid email format)
- Minimum iterations: 100

**Property 3 — Invalid token always rejected**
*For any* string that is not a valid JWT signed with the correct secret (random strings, tokens signed with wrong secrets, expired tokens), the `protect` middleware SHALL return 401.
- Library: `fast-check`
- Generator: arbitrary strings + tokens signed with random wrong secrets
- Minimum iterations: 100

**Property 4 — Valid token always allows access**
*For any* user id, a JWT signed with the correct secret and a future expiry SHALL pass the `protect` middleware and result in `next()` being called.
- Library: `fast-check`
- Generator: arbitrary MongoDB-style id strings
- Minimum iterations: 100

**Property 5 — Duplicate email always rejected**
*For any* email address, registering it twice SHALL result in the second call returning 409.
- Library: `fast-check`
- Generator: arbitrary valid email strings
- Minimum iterations: 100

### Integration Tests (Frontend)

- `PrivateRoute` redirects to `/login` when no token is in localStorage
- `PrivateRoute` renders children when a token is present
- Login page displays error message on failed login
- Signup page displays error message on failed registration
- Logout clears localStorage and redirects to `/login`

### Tag Format

Each property-based test must include a comment:
```
// Feature: user-auth, Property <N>: <property_text>
```
