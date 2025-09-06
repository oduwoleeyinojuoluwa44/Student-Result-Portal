# Student Result Portal Backend

This repository contains a production‑ready RESTful API for a **Student Result Portal** built with **Node.js** and **Express**.  It is designed to handle user management, course and session metadata, grade entry and approval, and real time GPA/CGPA calculation.  The project uses **PostgreSQL** as the data store and **Sequelize** as its ORM.  JSON Web Tokens (JWT) are used for authentication and **Joi** is used for request validation.  API documentation is automatically generated via **Swagger/OpenAPI**.

## Features

* **User roles** — supports `student`, `lecturer` and `admin` roles with role‑based route protection.
* **Authentication** — login via JWT; tokens must be included in the `Authorization` header for protected routes.
* **Result management**
  * Students can view their results and transcripts (GPA/CGPA is calculated on the fly).
  * Lecturers can create or update result entries for their courses.
  * Admins can approve results and manage users.
* **Audit logging** — every mutating operation (creating/updating results, approving results) is logged to the `audit_logs` table.
* **Validation** — all incoming payloads are validated using Joi to prevent malformed data.
* **Testing** — includes unit tests for the GPA/CGPA calculator using Jest.
* **Documentation** — fully documented endpoints via Swagger, accessible at `/api/docs` when the server is running.

## Project Structure

```
student-portal/
├── .env.example            # Environment variable definitions (copy to `.env` for local use)
├── README.md               # This file
├── package.json            # Project metadata and dependencies
├── migrations/             # SQL migration scripts (schema creation)
├── src/
│   ├── app.js             # Express application bootstrap
│   ├── config/            # Database and other configuration files
│   ├── controllers/       # Request handlers
│   ├── routes/            # Route definitions grouped by domain
│   ├── models/            # Sequelize models and associations
│   ├── middlewares/       # Authentication, authorization, validation and error handling
│   ├── services/          # Business logic (e.g. GPA calculation)
│   ├── utils/             # Utility helpers (JWT handling, password hashing)
│   └── docs/              # Swagger/OpenAPI configuration
└── tests/                 # Unit tests
```

## Getting Started

### Prerequisites

* Node.js v18 or later
* PostgreSQL 14 or later
* npm or yarn (for dependency management)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repo-url>
   cd student-portal
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment variables**

   Copy the provided `.env.example` to `.env` and fill in the appropriate values.  At minimum, you must set the PostgreSQL credentials and a `JWT_SECRET`.

   ```bash
   cp .env.example .env
   # then edit .env
   ```

4. **Create the database**

   Ensure that your PostgreSQL server is running and create a database matching the value of `DB_NAME` in your `.env` file.  You can then run the migration script in `migrations/` to set up the schema:

   ```bash
   psql -U <your_db_user> -d <your_db_name> -f migrations/001-create-schema.sql
   ```

   Alternatively, you can let Sequelize create the tables automatically by calling `sequelize.sync()` on application start; this is enabled by default in development mode.

5. **Run the server**

   ```bash
   npm start
   ```

   The API will start on the port specified in `APP_PORT` (default is `3000`).  Swagger documentation will be available at `http://localhost:3000/api/docs`.

### Running Tests

Unit tests are written with [Jest](https://jestjs.io/).  To execute the test suite, run:

```bash
npm test
```

### API Endpoints

Below is a high‑level overview of some of the available endpoints.  Consult the Swagger documentation (`/api/docs`) for complete details.

| Method | Endpoint                         | Description                                        |
|-------:|----------------------------------|----------------------------------------------------|
| POST   | `/api/auth/register`            | Register a new user (student, lecturer or admin)   |
| POST   | `/api/auth/login`               | Authenticate a user and obtain a JWT               |
| GET    | `/api/students/:id/results`     | Get all approved results for a given student       |
| POST   | `/api/lecturers/results`        | Lecturer adds or updates a student's result        |
| PUT    | `/api/results/:id/approve`      | Admin approves a pending result                    |
| GET    | `/api/transcripts/:student_id`  | Get a student's complete transcript and CGPA       |
| GET    | `/api/audit-logs`               | Admin can view audit trail of data modifications   |

## Development Notes

* Passwords are never stored in plain text.  They are salted and hashed using the `bcrypt` algorithm.
* JWT tokens are signed with a secret defined in `.env`.  Expiration time is controlled via `JWT_EXPIRES_IN`.
* Requests that mutate data (e.g. creating or updating results) automatically create entries in the `audit_logs` table, capturing who performed the action and when.
* GPA and CGPA calculations are computed on the fly using the credit units and grade point values stored on each result.
* Tests focus primarily on the correctness of the GPA/CGPA calculation logic found in `src/services/gpaCalculator.js`.

## Contribution

Feel free to open issues or submit pull requests for improvements or bug fixes.  All contributions are welcome!

## License

This project is licensed under the MIT License.