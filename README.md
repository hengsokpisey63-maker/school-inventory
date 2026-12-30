# School Inventory Management System – Backend

## 1. Project Overview

The School Inventory Management System is a web-based application designed to manage school materials, money requests, approvals, payments, and stock.

The backend provides APIs that connect the frontend to the PostgreSQL database. It handles user authentication, role permissions, request processing, and inventory management.

## 2. Backend Objectives

- Provide RESTful APIs for the frontend.
- Manage user accounts and authentication.
- Protect private routes using JWT.
- Control access based on user roles.
- Manage school materials and inventory.
- Process money and material requests.
- Handle education and finance approvals.
- Record payments, receipts, and stock movements.
- Provide system administration functions.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| PostgreSQL | Database |
| pg | PostgreSQL connection |
| bcryptjs | Password hashing |
| jsonwebtoken | Authentication tokens |
| dotenv | Environment configuration |
| Nodemon | Development server |

## 4. User Roles

The system has four main user roles:

| Role | Responsibilities |
|---|---|
| Student | Submit money and material requests |
| Teacher | Submit money and material requests |
| Education | Review student requests and forward or reject them |
| Finance | Make final decisions, manage payments, receipts, and stock |

**System Administrator:** Additional functionality to be designed for managing the overall system, users, and administrative operations. Its permissions and role structure must be confirmed before implementation.

## 5. Main Backend Modules

### 5.1 Authentication
- User login
- Password verification
- JWT token generation
- Authentication middleware
- Role-based authorization
- Get current user information

### 5.2 User Management
- Create user accounts
- Retrieve user information
- Update user information
- Activate and deactivate accounts
- Manage user roles

### 5.3 Material Management
- Add new materials
- View all materials
- View material details
- Update material information
- Manage available quantities
- Monitor low-stock materials

### 5.4 Request Management
- Create money requests
- Create material requests
- View personal requests
- View requests by authorized staff
- Track request status
- Upload supporting documents and signatures

### 5.5 Approval Workflow
- Education reviews student requests.
- Education can approve for forwarding or reject with a reason.
- Teacher requests go directly to Finance.
- Finance makes the final approval or rejection decision.
- Save approval history.

### 5.6 Payment and Stock Management
- Record approved money payments.
- Manage payment receipts.
- Record stock received.
- Record stock issued.
- Update available stock quantities.
- Maintain stock movement history.

### 5.7 System Administration
- Manage user accounts.
- Manage system roles and permissions.
- Monitor system activities.
- Manage administrative settings.

## 6. Planned Feature Branches

Backend development will be organized into separate Git feature branches.

| No. | Branch | Main Task |
|---|---|---|
| 1 | `feature/backend-setup` | Backend configuration and project structure |
| 2 | `feature/auth-api` | Login, JWT, authentication and authorization |
| 3 | `feature/user-management` | User accounts and role management |
| 4 | `feature/material-api` | Material management APIs |
| 5 | `feature/request-api` | Money and material request APIs |
| 6 | `feature/approval-workflow` | Education and Finance approval APIs |
| 7 | `feature/payment-stock` | Payments, receipts and stock management |
| 8 | `feature/admin-management` | System administrator functionality |

Each feature should be implemented, tested, committed, and pushed separately.

## 7. Backend Project Structure

```text
backend/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── material.controller.js
│   │   └── request.controller.js
│   │
│   ├── middleware/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │   ├── auth.model.js
│   │   ├── material.model.js
│   │   └── request.model.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── material.routes.js
│   │   └── request.routes.js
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

Main API groups:

| API Group | Base URL |
|---|---|
| Authentication | `/api/auth` |
| Materials | `/api/materials` |
| Requests | `/api/requests` |

Test the following:
- Successful and unsuccessful login.
- Invalid or expired JWT tokens.
- Role-based access restrictions.
- Creating and retrieving materials.
- Creating and retrieving requests.
- Request approval and rejection.
- Payment and stock updates.

## 10. Git Workflow

Create a feature branch before working on a new module.

Example:

```bash
git switch main
git pull origin main
git switch -c feature/auth-api
```

After completing and testing your work:

```bash
git add backend/
git commit -m "Implement authentication API"
git push -u origin feature/auth-api
```

Only commit backend files to backend feature branches. Do not commit `.env` or `node_modules`.

## 11. Development Rules

1. Keep the backend code organized into routes, controllers, models, middleware, and configuration.
2. Use parameterized SQL queries to prevent SQL injection.
3. Hash passwords before storing them.
4. Never expose passwords or sensitive information in API responses.
5. Validate incoming request data.
6. Protect private APIs with authentication middleware.
7. Apply role-based authorization.
8. Handle errors consistently.
9. Test APIs with Postman.
10. Update this README when new backend functionality is completed.
# School Inventory and Request Management System

A responsive front-end prototype for managing school materials and material or money requests.

## Features

- Role-based login routing for Student, Teacher, Education, Office admin (Finance), and System Admin users
- System Admin request submission and read-only request history; approvals remain with Education and Finance
- Student dashboard with request summaries and request filtering
- Material and money request form
- Teacher dashboard for reviewing requests and viewing submitted-request history
- Education dashboard for reviewing student requests and forwarding them to Finance
- Office admin dashboard with approval, delivery, and stock workflows
- Material and stock management page
- Add materials to the materials and stock tables, saved in browser Local Storage
- Editable user profile with profile photo upload
- Session-based user information and shared browser storage for requests
- Responsive navigation and dashboard layouts

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Login page |
| `student.html` | Student dashboard |
| `new-request.html` | Material or money request form |
| `teacher.html` | Teacher request dashboard |
| `education.html` | Student request review and forwarding dashboard |
| `finance.html` | Office admin dashboard for approvals, deliveries, and request history |
| `system admin.html` | User and email administration, plus request submission and personal request tracking |
| `stock.html` | Materials and stock management |
| `profile.html` | User profile settings |

## Technologies

- HTML5
- CSS3
- JavaScript
- Express.js
- Browser Session Storage for user information
- Browser Local Storage for materials and requests shared across roles and browser tabs

## Requirements

- Node.js 18 or newer
- npm
- A modern web browser

## Installation

```bash
git clone https://github.com/hengsokpisey63-maker/school-inventory.git
cd school-inventory
npm install
```

## Run the Project

If a local server is configured:

```bash
npm start
```

Open <http://localhost:3000>.

You can also open `index.html` directly in a modern browser.

## Demo Login

The project does not currently use password verification or a backend account database. The login page provides demo account buttons for each role; they fill in the account and demo password.

Use password `demo1234` with one of these demo accounts:

- `student@school.edu`
- `teacher@school.edu`
- `education@school.edu`
- `finance@school.edu`
- `admin@school.edu`

The identifier also determines the role when entering a different account:

- Identifiers containing `teacher` open the Teacher Dashboard
- Identifiers containing `education` open the Education Dashboard
- Identifiers containing `finance` open the Office admin Dashboard
- Identifiers containing `admin` open the System Admin Dashboard
- Other identifiers open the Student Dashboard

Student requests move from Education to Finance after review. Teacher-submitted requests go directly to Finance.
System Admin requests go directly to Finance and can be tracked from the System Admin dashboard; the System Admin has no request approval controls.

## Project Structure

```text
.
|-- index.html          # Login page
|-- student.html        # Student dashboard
|-- new-request.html    # Request form
|-- teacher.html        # Teacher dashboard
|-- education.html      # Education student request review
|-- finance.html        # Office admin dashboard
|-- stock.html          # Stock management
|-- profile.html        # Profile page
|-- style.css           # Main styles
|-- assets.css          # Icons and visual assets
|-- script.js           # Server or JavaScript entry
|-- image/
|   `-- image.png       # Login image
`-- package.json
```

## Development Status

This is a front-end prototype. Authentication and database integration are not implemented. Requests are stored in browser Local Storage and shared across role dashboards in the same browser and origin. Student requests appear in the Education review queue and move to Finance when forwarded; teacher-submitted requests go directly to Finance. Stock data and some example dashboard requests remain static.

## License

Licensed under the ISC License.



