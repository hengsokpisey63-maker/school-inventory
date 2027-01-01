# School Inventory Management System — API Documentation

## 1. Project Overview

This document describes the backend API for the School Inventory Management System.

**Backend technologies:**
- Node.js
- Express.js
- PostgreSQL
- JSON Web Token (JWT) authentication
- bcryptjs for password hashing

**Base URL (local development):**

`http://localhost:3000`

All API request and response bodies use JSON unless otherwise specified.

## 2. Running the Backend

Open a terminal and run:

```bash
cd backend
npm install
npm run dev
```

The backend runs at:

`http://localhost:3000`

Check whether the API is running:

- `GET /` — Returns a plain-text server message.
- `GET /api` — Returns the API welcome message.

## 3. Authentication

### Login

**POST** `/api/auth/login`

Request body:

```json
{
  "email": "student01@example.com",
  "password": "your_password"
}
```

Success response (`200`):

```json
{
  "status": "success",
  "message": "Login successful",
  "token": "JWT_TOKEN",
  "data": {
    "id": 1,
    "full_name": "Test Student",
    "email": "student01@example.com",
    "role": "student"
  }
}
```

Possible errors:
- `400` — Email or password is missing.
- `401` — Invalid email or password.
- `403` — Account is inactive.

### Get Current User

**GET** `/api/auth/me`

Authentication required.

Returns the currently authenticated user's information.

### Finance Test Endpoint

**GET** `/api/auth/finance-test`

Role: Finance only.

This is a temporary Finance access-testing endpoint.

### JWT Authorization

After a successful login, the frontend must store the returned token and include it in every protected API request.

Request header:

```http
Authorization: Bearer JWT_TOKEN
```

The frontend should use the `data.role` value returned by login to determine the user's role and display the appropriate dashboard.

**Important:** There is no public registration endpoint. Admin creates user accounts.

## 4. User Roles

The system supports five roles:

| Role | Main responsibility |
|---|---|
| Student | Submit money and material requests; view own requests |
| Teacher | Submit money and material requests directly to Finance |
| Education | Review Student requests and forward or reject them |
| Finance | Final approval/rejection, payments, materials and stock |
| Admin | Manage user accounts |

## 5. Materials API

Base path: `/api/materials`

All endpoints require authentication.

### 5.1 Get All Materials

**GET** `/api/materials`

Access: All authenticated roles.

Success: `200`

Returns the materials list.

### 5.2 Get Material by ID

**GET** `/api/materials/:id`

Access: All authenticated roles.

Example:

`GET /api/materials/1`

Responses:
- `200` — Material retrieved.
- `400` — Invalid material ID.
- `404` — Material not found.

### 5.3 Create Material

**POST** `/api/materials`

Access: Finance only.

Request body:

```json
{
  "name": "Notebook",
  "quantity_on_hand": 100,
  "description": "Student notebooks",
  "minimum_stock": 10,
  "unit": "pieces"
}
```

Fields:
- `name` — Required, non-empty string.
- `quantity_on_hand` — Required, non-negative integer.
- `description` — Optional.
- `minimum_stock` — Optional; defaults to `5`.
- `unit` — Optional; defaults to `"pieces"`.

Responses:
- `201` — Material added.
- `400` — Invalid input.
- `409` — Duplicate material name.

### 5.4 Update Material

**PUT** `/api/materials/:id`

Access: Finance only.

Example:

`PUT /api/materials/1`

Request body:

```json
{
  "name": "Notebook",
  "quantity_on_hand": 120,
  "description": "Updated notebook description",
  "minimum_stock": 15,
  "unit": "pieces"
}
```

The frontend should send all fields when updating a material. If `minimum_stock` is omitted, the controller defaults it to `5`.

Responses:
- `200` — Material updated.
- `400` — Invalid input.
- `404` — Material not found.
- `409` — Duplicate material name.

## 6. Requests API

Base path: `/api/requests`

All endpoints require authentication.

### 6.1 Submit Money Request

**POST** `/api/requests/money`

Access: Student and Teacher.

Request body:

```json
{
  "purpose": "Purchase classroom learning materials",
  "amount": 50
}
```

Fields:
- `purpose` — Required, non-empty string.
- `amount` — Required, numeric value greater than zero.

The backend automatically assigns the requester ID and initial status.

Initial status:
- Student: `pending_education`
- Teacher: `pending_finance`

Success: `201`

### 6.2 Get My Money Requests

**GET** `/api/requests/my-money`

Access: Student and Teacher.

Returns only the logged-in user's money requests.

Success: `200`

### 6.3 Get All Money Requests

**GET** `/api/requests/money`

Access: Education and Finance.

Returns money requests for review.

Success: `200`

### 6.4 Submit Material Request

**POST** `/api/requests/material`

Access: Student and Teacher.

Request body:

```json
{
  "purpose": "Request classroom supplies",
  "items": [
    {
      "material_id": 1,
      "quantity": 5
    },
    {
      "material_id": 2,
      "quantity": 10
    }
  ]
}
```

Fields:
- `purpose` — Required, non-empty string.
- `items` — Required, non-empty array.
- `material_id` — Positive integer.
- `quantity` — Positive integer.

Do not send duplicate material IDs in the same request.

The backend checks material availability.

Initial status:
- Student: `pending_education`
- Teacher: `pending_finance`

Success: `201`

Possible errors:
- `400` — Invalid input or insufficient material availability.
- `500` — Server error.

### 6.5 Get My Material Requests

**GET** `/api/requests/my-material`

Access: Student and Teacher.

Returns only the logged-in user's material requests.

Success: `200`

## 7. Approval Workflow API

Base path: `/api/approvals`

All endpoints require authentication.

### 7.1 Get Education Pending Requests

**GET** `/api/approvals/education`

Access: Education only.

Returns requests with status `pending_education`.

Success: `200`

### 7.2 Get Finance Pending Requests

**GET** `/api/approvals/finance`

Access: Finance only.

Returns requests with status `pending_finance`.

This includes Student requests forwarded by Education and Teacher requests submitted directly.

Success: `200`

### 7.3 Education Decision

**PATCH** `/api/approvals/education/:id`

Access: Education only.

Forward a Student request to Finance:

```json
{
  "decision": "approved",
  "comment": "Request is appropriate and forwarded to Finance."
}
```

Reject a Student request:

```json
{
  "decision": "rejected",
  "comment": "The requested amount is not justified."
}
```

Fields:
- `decision` — Required; `approved` or `rejected`.
- `comment` — Optional when approving; required when rejecting.

Status changes:
- `approved` → `pending_finance`
- `rejected` → `rejected_education`

Responses:
- `200` — Decision processed.
- `400` — Invalid decision, missing rejection reason, or request cannot be reviewed.
- `404` — Request not found.
- `500` — Server error.

### 7.4 Finance Decision

**PATCH** `/api/approvals/finance/:id`

Access: Finance only.

Approve:

```json
{
  "decision": "approved",
  "comment": "Approved for payment."
}
```

Reject:

```json
{
  "decision": "rejected",
  "comment": "Insufficient budget."
}
```

Fields:
- `decision` — Required; `approved` or `rejected`.
- `comment` — Optional when approving; required when rejecting.

Status changes:
- `approved` → `approved`
- `rejected` → `rejected_finance`

Responses:
- `200` — Decision processed.
- `400` — Invalid decision, missing rejection reason, or request cannot be reviewed.
- `404` — Request not found.
- `500` — Server error.

### 7.5 Get Approval History

**GET** `/api/approvals/history/:id`

Access: Education, Finance, Admin.

Returns the approval history for the specified request.

Responses:
- `200` — History retrieved.
- `400` — Invalid request ID.
- `404` — Request not found.
- `500` — Server error.

## 8. Payment API

Base path: `/api/payments`

Access: Finance only.

### 8.1 Record Payment

**POST** `/api/payments/:id`

Example:

`POST /api/payments/4`

Request body:

```json
{
  "note": "Payment completed"
}
```

The `note` field is optional.

The request ID identifies the money request being paid. The Finance user's ID is taken from the authentication token.

Success: `201`

Possible errors:
- `400` — Invalid request ID or payment error.
- `404` — Request not found.

## 9. Stock Management API

Base path: `/api/stock`

Access: Finance only.

### 9.1 Stock In — Add Stock

**POST** `/api/stock/in/:id`

Example:

`POST /api/stock/in/1`

Request body:

```json
{
  "quantity": 10,
  "note": "Purchased 10 new items"
}
```

Fields:
- `quantity` — Required, positive integer.
- `note` — Optional.

Responses:
- `200` — Stock added.
- `400` — Invalid input or stock error.
- `404` — Material not found or inactive.

### 9.2 Stock Out — Issue Materials

**POST** `/api/stock/issue/:id`

Example:

`POST /api/stock/issue/6`

Request body:

```json
{
  "note": "Issued materials for approved request"
}
```

The ID represents the material request ID.

Responses:
- `200` — Materials issued.
- `400` — Invalid request ID or issue error.
- `404` — Request not found.

### 9.3 Get Stock History

**GET** `/api/stock/history`

Access: Finance only.

Returns stock movement history.

Success: `200`

Error: `500`

## 10. Admin User Management API

Base path: `/api/users`

Access: Admin only.

All endpoints require an authenticated Admin token.

### 10.1 Get All Users

**GET** `/api/users`

Returns all users.

Success: `200`

### 10.2 Get User by ID

**GET** `/api/users/:id`

Example:

`GET /api/users/10`

Responses:
- `200` — User retrieved.
- `400` — Invalid user ID.
- `404` — User not found.

### 10.3 Create User

**POST** `/api/users`

Request body:

```json
{
  "full_name": "New Student",
  "email": "new.student@fellow.passerellesnumeriques.org",
  "password": "Student123",
  "role": "student"
}
```

All fields are required.

Requirements:
- Email must use `@fellow.passerellesnumeriques.org`.
- Password must contain at least 8 characters.
- Allowed roles: `student`, `teacher`, `education`, `finance`, `admin`.

The backend hashes the password before saving it.

Responses:
- `201` — User created.
- `400` — Invalid input, email format, or role.
- `409` — Email already exists.
- `500` — Server error.

### 10.4 Update User

**PUT** `/api/users/:id`

Request body:

```json
{
  "full_name": "Updated Student",
  "email": "updated.student@fellow.passerellesnumeriques.org",
  "role": "student"
}
```

All three fields are required.

Responses:
- `200` — User updated.
- `400` — Invalid input.
- `404` — User not found.
- `409` — Email already exists.
- `500` — Server error.

### 10.5 Activate or Deactivate User

**PATCH** `/api/users/:id/status`

Request body:

```json
{
  "is_active": false
}
```

Values:
- `true` — Active account.
- `false` — Inactive account.

Responses:
- `200` — User status updated.
- `400` — Invalid ID or `is_active` value.
- `404` — User not found.
- `500` — Server error.

## 11. Main Request Workflow

### Student workflow

1. Student logs in.
2. Student submits a money or material request.
3. The request receives status `pending_education`.
4. Education reviews the request.
5. Education forwards it to Finance or rejects it.
6. If forwarded, Finance makes the final decision.
7. If approved, Finance can record payment or issue materials as appropriate.

### Teacher workflow

1. Teacher logs in.
2. Teacher submits a money or material request.
3. The request receives status `pending_finance`.
4. Finance reviews the request directly.
5. Finance approves or rejects it.
6. If approved, Finance can record payment or issue materials as appropriate.

### Finance workflow

Finance is responsible for:
- Reviewing pending requests.
- Final approval or rejection.
- Recording payments.
- Managing materials.
- Adding stock.
- Issuing materials.
- Viewing stock movement history.

### Admin workflow

Admin is responsible for:
- Viewing users.
- Creating user accounts.
- Updating user information.
- Activating or deactivating accounts.
- Viewing approval history.

## 12. Frontend Integration Notes

1. Use `POST /api/auth/login` to authenticate.
2. Store the returned JWT token securely.
3. Read the actual role from `data.role`.
4. Send `Authorization: Bearer <token>` with protected API requests.
5. Use the role to control dashboard navigation and visible features.
6. Use the backend response as the source of truth for request status.
7. Handle HTTP error codes and display the returned `message` to users.
8. Do not send requester IDs or approval status when creating requests; the backend determines them.
9. Do not expose passwords or password hashes in the frontend.
10. Use the Stock API for Stock In and Stock Out operations.

## 13. Important Notes

- Public registration is not available through the current API routes.
- User accounts are created by Admin.
- All protected endpoints require JWT authentication.
- Role permissions are enforced by backend middleware.
- CORS is currently enabled in the backend for frontend communication during development.
- The local API base URL must be changed when deploying the backend to a server.

---

**End of API Documentation**