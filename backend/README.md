# School Inventory Management System – Backend

## 1. Project Overview

The School Inventory Management System is a web-based application designed to manage school materials, money requests, approvals, payments, and inventory.

The backend provides RESTful APIs connecting the frontend to a PostgreSQL database. It handles user authentication, role-based authorization, request processing, approval workflows, payment records, and stock management.

## 2. Backend Objectives

- Provide RESTful APIs for the frontend.
- Manage user authentication using JWT.
- Control access based on user roles.
- Manage school materials and inventory.
- Process money and material requests.
- Handle Education and Finance approval workflows.
- Record payments and stock movements.
- Provide administrator-only user management.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| PostgreSQL | Database |
| pg | PostgreSQL connection |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT authentication |
| dotenv | Environment configuration |
| Nodemon | Development server |

## 4. User Roles

The backend supports five user roles:

| Role | Responsibilities |
|---|---|
| Student | Submit money and material requests. |
| Teacher | Submit money and material requests directly to Finance. |
| Education | Review student requests, forward approved requests to Finance, or reject requests with a reason. |
| Finance | Make final approval decisions, process payments, manage materials, and manage stock. |
| Admin | Manage user accounts and user information through administrator-only APIs. |

**Note:** Additional System Administrator permissions, such as system settings and activity monitoring, require further confirmation.

## 5. Main Backend Modules

### 5.1 Authentication
- User login.
- Password verification.
- JWT token generation.
- Authentication middleware.
- Role-based authorization.
- Retrieve current user information.

### 5.2 User Management
- Create user accounts.
- Retrieve user information.
- Update user information.
- Activate and deactivate accounts.
- Manage user roles.
- Restrict user management APIs to Admin.

### 5.3 Material Management
- Create materials.
- View all materials.
- View material details.
- Update material information.
- Manage material quantities and units.
- Set minimum stock levels.

### 5.4 Request Management
- Create money requests.
- Create material requests.
- View personal requests.
- Retrieve requests for authorized staff.
- Track request statuses.
- Validate requested materials and quantities.

### 5.5 Approval Workflow
- Education reviews student requests.
- Education can forward or reject student requests.
- Teacher requests go directly to Finance.
- Finance makes the final approval or rejection decision.
- Maintain approval history.

### 5.6 Payment Management
- Record payments for approved money requests.
- Prevent duplicate payments.
- Update request payment status.
- Store payment transaction information.

### 5.7 Stock Management
- Record stock received (Stock In).
- Issue stock for approved material requests.
- Update available stock quantities.
- Prevent stock quantities from becoming negative.
- Maintain stock movement history.

## 6. API Groups

| Module | Base URL | Main Purpose |
|---|---|---|
| Authentication | `/api/auth` | Login and current user |
| Materials | `/api/materials` | Material management |
| Requests | `/api/requests` | Money and material requests |
| Approvals | `/api/approvals` | Education and Finance approvals |
| Payments | `/api/payments` | Payment transactions |
| Stock | `/api/stock` | Stock In, stock issue, and history |
| Users | `/api/users` | Administrator user management |

All protected endpoints require a valid JWT token. Access permissions depend on the user's role.

## 7. Backend Project Structure

```text
backend/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── approval.controller.js
│   │   ├── auth.controller.js
│   │   ├── material.controller.js
│   │   ├── payment.controller.js
│   │   ├── request.controller.js
│   │   ├── stock.controller.js
│   │   └── user.controller.js
│   │
│   ├── middleware/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │   ├── approval.model.js
│   │   ├── auth.model.js
│   │   ├── material.model.js
│   │   ├── payment.model.js
│   │   ├── request.model.js
│   │   ├── stock.model.js
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── approval.routes.js
│   │   ├── auth.routes.js
│   │   ├── material.routes.js
│   │   ├── payment.routes.js
│   │   ├── request.routes.js
│   │   ├── stock.routes.js
│   │   └── user.routes.js
│   │
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 8. Installation and Setup

### Step 1: Clone the repository

```bash
git clone https://github.com/hengsokpisey63-maker/school-inventory.git
```

### Step 2: Enter the backend folder

```bash
cd school-inventory/backend
```

### Step 3: Install dependencies

```bash
npm ci
```

### Step 4: Configure environment variables

Create a `.env` file inside the backend folder.

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=school_inventory
DB_PASSWORD=your_password
DB_PORT=5432
PORT=3000
```

Replace `your_password` with your PostgreSQL password.

### Step 5: Start the development server

```bash
npm run dev
```

The backend should run at:

```text
http://localhost:3000
```

## 9. API Testing

Use Postman to test backend APIs.

Main testing areas:

- Successful and unsuccessful login.
- Invalid or expired JWT tokens.
- Role-based access restrictions.
- Creating and retrieving materials.
- Creating money and material requests.
- Education and Finance approval workflows.
- Payment transactions.
- Stock In and stock issuance.
- Administrator user management.
- Stock movement history.

## 10. Git Workflow

Backend development uses feature branches created from the `dev` branch.

### Step 1: Update dev

```bash
git switch dev
git pull origin dev
```

### Step 2: Create a feature branch

```bash
git switch -c feature/your-feature-name
```

### Step 3: Stage backend changes

```bash
git add backend/
```

Run this from the repository root. Only stage the files intended for the feature.

### Step 4: Commit changes

```bash
git commit -m "Describe your changes"
```

### Step 5: Push the feature branch

```bash
git push -u origin feature/your-feature-name
```

### Step 6: Create a Pull Request

- Base branch: `dev`
- Compare branch: your feature branch

Do not merge backend feature branches directly into `main`.

Never commit `.env` or `node_modules`.

## 11. Development Rules

1. Organize backend code into routes, controllers, models, middleware, and configuration.
2. Use parameterized SQL queries.
3. Hash passwords before storing them.
4. Never expose password hashes in API responses.
5. Validate incoming request data.
6. Protect private APIs using authentication middleware.
7. Apply role-based authorization.
8. Handle errors consistently.
9. Test APIs using Postman.
10. Update this README when backend functionality changes.

## 12. Development Progress

- [x] Backend project setup
- [x] PostgreSQL connection
- [x] Authentication and JWT
- [x] Role-based authorization
- [x] User management APIs
- [x] Material management APIs
- [x] Money and material request APIs
- [x] Education and Finance approval workflow
- [x] Payment transaction processing
- [x] Stock In and stock issuance
- [x] Stock movement history
- [ ] Complete end-to-end API testing
- [ ] Frontend and backend integration
- [ ] Confirm and finalize additional System Administrator functionality
- [ ] Confirm whether payment receipt generation is required

---

**Project:** School Inventory Management System  
**Component:** Backend  
**Status:** Core backend modules implemented; integration and final testing ongoing.
