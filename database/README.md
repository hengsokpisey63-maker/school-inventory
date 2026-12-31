# Database Documentation

## 1. Overview

The School Inventory Management System uses **PostgreSQL** to store and manage application data.

The database stores:
- User accounts and roles.
- School materials and stock quantities.
- Money and material requests.
- Request items and supporting documents.
- Approval records.
- Payment transactions.
- Stock movement records.

The backend connects to PostgreSQL to save, retrieve, and update this information.

## 2. Database Information

| Setting | Value |
|---|---|
| Database name | `school_inventory` |
| Database system | PostgreSQL |
| Host | `localhost` |
| Port | `5432` |
| Schema | `public` |

## 3. Database Tables

The database contains eight main tables.

| No. | Table | Description |
|---|---|---|
| 1 | `users` | Stores user accounts and roles. |
| 2 | `materials` | Stores school materials and available stock quantities. |
| 3 | `requests` | Stores money and material requests. |
| 4 | `request_items` | Stores materials and quantities in each request. |
| 5 | `request_documents` | Stores information about supporting documents. |
| 6 | `approvals` | Stores request review and approval history. |
| 7 | `money_transactions` | Stores money payment records. |
| 8 | `stock_movements` | Records stock received and stock issued. |

### Table Relationships

The tables are connected using primary keys and foreign keys.

- A user can submit multiple requests.
- A request can contain multiple request items.
- Each request item can refer to a material.
- A request can have multiple approval records.
- A request can have supporting documents.
- Payment records are connected to requests and the users who process payments.
- Stock movement records are connected to materials and the users who perform stock operations.

## 4. Database Files

```text
database/
├── README.md
└── schema.sql
```

- `README.md` – Explains the database and how to set it up.
- `schema.sql` – Contains SQL commands to create the database tables and relationships.

**Important:** `schema.sql` contains the database structure only. It does not include existing user accounts, materials, requests, or other records.

## 5. Requirements

Before setting up the database, make sure you have:

- PostgreSQL installed and running.
- PostgreSQL command-line tools (`psql`).
- Access to the project repository.

## 6. Database Setup (First-Time Installation)

Follow these steps when setting up the project on a new computer.

### Step 1: Open the project folder

Open a terminal and move to the project root directory:

```bash
cd school-inventory
```

Make sure the `database` folder is available in this directory.

### Step 2: Create the database

Connect to PostgreSQL:

```bash
psql -U postgres
```

Create the project database:

```sql
CREATE DATABASE school_inventory;
```

Exit PostgreSQL:

```sql
\q
```

If the database already exists, do not create it again.

### Step 3: Import the database structure

Make sure your terminal is in the project root directory.

Run:

```bash
psql -U postgres -d school_inventory -f database/schema.sql
```

Enter your PostgreSQL password when requested.

This command creates the tables and their relationships.

**Important:** Import the schema only into a new, empty database. Do not import it again into a database that already contains the project tables.

### Step 4: Check the database tables

Connect to the project database:

```bash
psql -U postgres -d school_inventory
```

Display the tables:

```sql
\dt
```

You should see these eight tables:

- users
- materials
- requests
- request_items
- request_documents
- approvals
- money_transactions
- stock_movements

Exit PostgreSQL:

```sql
\q
```

## 7. Connect the Backend to the Database

The backend uses environment variables to connect to PostgreSQL.

Create a `.env` file inside the `backend/` folder.

Add the following configuration:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=school_inventory
DB_PASSWORD=your_password
DB_PORT=5432
PORT=3000
```

Replace `your_password` with your own PostgreSQL password.

Make sure the `.env` file is saved inside the backend folder:

```text
backend/
└── .env
```

Never upload `.env` or your database password to GitHub.

## 8. Database Schema Updates

When database tables or relationships change during development, update `schema.sql` so that a new developer can set up the latest database structure.

To export the current database structure, run this command from the project root:

```bash
pg_dump -U postgres -d school_inventory --schema-only --no-owner --no-privileges -f database/schema.sql
```

This exports the database structure without exporting existing records.

## 9. Important Notes

- Start PostgreSQL before running the backend.
- Use the database name `school_inventory`.
- Configure database credentials in `backend/.env`.
- Do not commit `.env` or database passwords.
- `schema.sql` contains database structure, not application data.
- Do not delete or reset the working database during normal development.
- The first-time setup instructions are for a new, empty database.

## 10. Database Summary

The PostgreSQL database supports the main backend functions:

- User authentication and management.
- Material and stock management.
- Money and material request processing.
- Education and Finance approval workflows.
- Payment and stock movement records.

