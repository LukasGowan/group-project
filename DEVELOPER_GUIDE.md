
# Payroll Management System
## Developer Guide


## 1. Project Overview

The Payroll Management System is a web-based application
designed to help manage employee information, work schedules,
hourly pay rates, and payroll-related records.

The application uses HTML, CSS, and JavaScript for the
frontend, Node.js and Express for the backend, and MySQL
for database management.

The system allows users to add, view, edit, search, and
deactivate employees. It also supports shift scheduling
through a calendar interface and preserves employee
pay-rate history.

The purpose of this Developer Guide is to explain the
project structure, software requirements, database setup,
backend configuration, and testing procedures so that
other developers can understand and maintain the system.


## 2. Software Requirements

The following software is needed to develop and run
the Payroll Management System.

### Required Software

- Visual Studio Code: Used to edit and manage project files.
- Node.js and npm: Used to run the backend server and
  install project dependencies.
- MySQL Server: Stores employee, payroll, and shift data.
- MySQL Workbench: Used to manage the database and execute SQL.
- Git: Used for version control and collaboration.
- Web Browser: Microsoft Edge, Google Chrome, or another
  modern browser for testing the application.

### Backend Dependencies

The backend uses the following npm packages:

- Express: Handles HTTP requests and API routes.
- mysql2: Connects Node.js to the MySQL database.
- dotenv: Loads environment variables from the .env file.
- cors: Supports cross-origin requests when configured.

### Development Environment

The application has been developed and tested locally
using Windows, Visual Studio Code, Node.js, and MySQL.

Developers need a running MySQL server and the appropriate
database credentials to use the database-backed features.


## 2. Software Requirements

The following software is needed to develop and run
the Payroll Management System.

### Required Software

- Visual Studio Code: Used to edit and manage project files.
- Node.js and npm: Used to run the backend server and
  install project dependencies.
- MySQL Server: Stores employee, payroll, and shift data.
- MySQL Workbench: Used to manage the database and execute SQL.
- Git: Used for version control and collaboration.
- Web Browser: Microsoft Edge, Google Chrome, or another
  modern browser for testing the application.

### Backend Dependencies

The backend uses the following npm packages:

- Express: Handles HTTP requests and API routes.
- mysql2: Connects Node.js to the MySQL database.
- dotenv: Loads environment variables from the .env file.
- cors: Supports cross-origin requests when configured.

### Development Environment

The application has been developed and tested locally
using Windows, Visual Studio Code, Node.js, and MySQL.

Developers need a running MySQL server and the appropriate
database credentials to use the database-backed features.


## 3. Project Structure

The Payroll Management System is organized into
frontend files, backend files, database scripts,
and project documentation.

### Backend Files

- backend/server.js:
  Contains the Express server and API routes for
  employee management and shift scheduling.

- backend/db.js:
  Manages the connection between Node.js and MySQL.

- backend/package.json:
  Lists the backend dependencies and project settings.

- backend/package-lock.json:
  Records the installed npm dependency versions.

### Frontend Files

- index.html:
  Contains the main Payroll Management System interface.

- calendar.html:
  Provides the employee shift scheduling interface.

- processing.html:
  Contains the payroll processing page.

- style.css:
  Defines the appearance and layout of the website.

- script.js:
  Handles employee management, searching, and API requests.

- app.js:
  Contains JavaScript functionality for the calendar.

- payroll.js:
  Contains JavaScript for payroll-related features.

### Database Files

- payroll_database.sql:
  Defines the MySQL database tables, primary keys,
  foreign keys, indexes, and constraints.

- payroll_queries.sql:
  Contains SQL queries used to retrieve and analyze
  payroll-related information.

- Payroll_Management_ER_Diagram.mwb:
  Editable database relationship model.

- Payroll_Management_ER_Diagram.png:
  Image of the database relationship diagram.

- database_documentation.md:
  Documents the database design and table relationships.

### Configuration Files

- .gitignore:
  Prevents local configuration files and unnecessary
  dependencies from being committed to Git.

- backend/.env:
  Stores local database connection settings.
  This file must not be uploaded to GitHub.

### Project Documentation

- README.md:
  Provides general project information.

- DEVELOPER_GUIDE.md:
  Explains how developers can set up, run, and
  maintain the application.


## 4. Installation and Setup

Follow these steps to download and prepare the Payroll
Management System for local development.

### Step 1: Download the Project

Open a terminal and clone the GitHub repository:

```powershell
git clone https://github.com/LukasGowan/group-project.git
```

Navigate into the project folder:

```powershell
cd group-project
```

Open the project folder in Visual Studio Code.

### Step 2: Install Backend Dependencies

Open the integrated terminal in Visual Studio Code.

Navigate to the backend folder:

```powershell
cd backend
```

Install the required Node.js packages:

```powershell
npm install
```

The npm install command reads package.json and
package-lock.json to install the required dependencies.

### Step 3: Verify the Installation

Check that Node.js and npm are installed:

```powershell
node --version
npm --version
```

Both commands should display version numbers.

The backend folder should also contain a node_modules
directory after npm install completes.

### Important Notes

- Do not upload the node_modules folder to GitHub.
- Do not store database passwords directly in source code.
- A local MySQL database and environment configuration
  are required before starting the backend server.
- The backend currently runs locally and has not been
  configured for public production deployment.


## 5. MySQL Database Setup

The Payroll Management System uses MySQL to store
employee information, hourly pay rates, shifts,
time entries, pay periods, paychecks, and deductions.

### Step 1: Start MySQL

1. Open MySQL Workbench.
2. Connect to a local MySQL server.
3. Make sure the server connection is working.

### Step 2: Create the Database

The project includes a SQL setup file named
`payroll_database.sql`.

For a new, disposable development database:

1. In MySQL Workbench, select File > Open SQL Script.
2. Open `payroll_database.sql` from the project folder.
3. Review the script before executing it.
4. Execute the script using the lightning bolt button.

The script creates a database named:

`payroll_project_dev`

It also creates the tables, indexes, constraints,
foreign keys, and initial sample records.

### Important Database Warning

The setup script contains DROP TABLE statements.

Do not run the complete script against an existing
database containing information that must be preserved.

Running it again can delete existing employee,
shift, payroll, and pay-rate records.

Only use the complete setup script when initializing
a fresh development database. Back up any existing
database before making structural changes.

### Step 3: Verify the Database

After setting up a fresh database, run this query
in MySQL Workbench:

```sql
USE payroll_project_dev;
SHOW TABLES;
```

The database should contain eight tables:

1. departments
2. employees
3. pay_rates
4. shifts
5. time_entries
6. pay_periods
7. paychecks
8. paycheck_deductions

### Step 4: Review the Database Design

Refer to the following project files:

- `Payroll_Management_ER_Diagram.png`
- `Payroll_Management_ER_Diagram.mwb`
- `database_documentation.md`
- `payroll_queries.sql`

These files describe the database relationships,
keys, indexes, and example SQL queries.

The application backend connects to this database
using settings stored in `backend/.env`.


## 6. Backend Configuration

The Payroll Management System uses Node.js,
Express, and the mysql2 package to communicate
with the MySQL database.

Database connection settings are stored in an
environment configuration file.

### Step 1: Create the Environment File

1. Open the backend folder in Visual Studio Code.
2. Create a new file named `.env`.
3. Add the following configuration:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=payroll_project_dev
```

Replace the example username and password with
the credentials for your local MySQL server.

The database name must match the database
created during the MySQL setup process.

### Step 2: Understand the Connection Settings

- DB_HOST: Address of the MySQL server.
- DB_PORT: MySQL server port (typically 3306).
- DB_USER: MySQL database username.
- DB_PASSWORD: MySQL account password.
- DB_NAME: Name of the payroll database.

### Step 3: Understand the Database Connection

The `backend/db.js` file uses mysql2/promise
to create a database connection pool.

The dotenv package loads configuration values
from the `.env` file.

The Express server imports the connection pool
to execute SQL queries and database transactions.

### Step 4: Protect Database Credentials

The `.env` file contains private configuration
information and must not be committed to GitHub.

Developers should verify that `.env` is excluded
by `.gitignore` before committing any changes.

Never place real passwords or database
credentials directly in JavaScript source files.

Each developer should create their own local
`.env` file with their database credentials.


## 7. Running the Application

After installing the dependencies and configuring
the MySQL database, developers can start the application.

### Step 1: Start MySQL

Make sure the local MySQL server is running.

The database named `payroll_project_dev` must exist,
and the credentials in `backend/.env` must be correct.

### Step 2: Start the Backend Server

Open a terminal in Visual Studio Code.

From the main project folder, enter:

```powershell
cd backend
node server.js
```

If the backend starts successfully, the terminal
should display a message similar to:

Payroll server running at http://localhost:3000

Keep this terminal open while using the application.

### Step 3: Open the Website

Open a web browser and navigate to:

http://localhost:3000/index.html

This opens the Payroll Management System interface.

The website communicates with the Node.js backend
to retrieve and update information stored in MySQL.

### Step 4: Test the Database Connection

To verify that the backend can retrieve records,
open these URLs in the browser:

Employees API:
http://localhost:3000/api/employees

Departments API:
http://localhost:3000/api/departments

Both endpoints should return JSON data from MySQL.

If the endpoints fail, check the MySQL server,
database credentials, and Node.js terminal
for error messages.

### Step 5: Test Employee Management

Open the Employees page and verify that:

- Employee records load from MySQL.
- Employee names and hourly rates display correctly.
- The search feature filters employee records.
- New fictional employees can be added.
- Existing fictional employee records can be edited.
- Employees can be deactivated without deleting history.

### Step 6: Test the Calendar

Open the Calendar page and verify that shifts
can be retrieved from the backend.

The application also supports creating, updating,
and canceling shifts through its local API.

### Step 7: Stop the Server

Return to the terminal running the backend.

Press Ctrl + C to stop the Node.js server.

### Important Notes

- The backend must be running for database-backed
  website features to function.
- The GitHub Pages version does not automatically
  connect to a developer's local MySQL server.
- The application has been tested locally and
  is not configured for public production deployment.
- Authentication and permission controls are
  required before using real employee or payroll data.


## 8. API Endpoints

The Payroll Management System uses a REST API built
with Node.js and Express.

These endpoints allow the frontend to communicate
with the MySQL database.

The local API base URL is:

http://localhost:3000

### Employee Management Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/employees | Retrieve employee records, departments, statuses, and hourly rates. |
| POST | /api/employees | Add an employee and initial hourly pay rate. |
| PUT | /api/employees/:id | Update an employee's information and hourly rate. |
| PATCH | /api/employees/:id/deactivate | Mark an employee as Inactive without deleting payroll history. |

Employee creation and updates use JSON containing
the following fields:

- first_name
- last_name
- email
- job_title
- hire_date
- department_id
- hourly_rate

When an hourly rate changes, the backend adds a new
pay-rate record to preserve previous compensation history.

### Department Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/departments | Retrieve departments from MySQL. |

The Employees page uses this endpoint to populate
the department dropdown.

### Shift Management Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/shifts | Retrieve employee shifts. |
| POST | /api/shifts | Create a new shift. |
| PUT | /api/shifts/:id | Update an existing shift. |
| DELETE | /api/shifts/:id | Delete a shift when database relationships allow it. |

Shift creation uses employee_id, shift_start,
shift_end, and break_minutes.

Shift updates use shift_start, shift_end,
break_minutes, and shift_status.

Shift dates use the format YYYY-MM-DD HH:MM:SS.

Supported shift statuses include Scheduled,
Completed, and Canceled.

### Payroll Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/payroll/estimate | Retrieve a payroll summary calculated from the most recent saved payroll period. |

### Health Check Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Confirm the backend server is running. |

### Testing the API

Start the backend using:

    cd backend
    node server.js

Open the following addresses in a browser:

- http://localhost:3000/api/health
- http://localhost:3000/api/employees
- http://localhost:3000/api/departments
- http://localhost:3000/api/shifts
- http://localhost:3000/api/payroll/estimate

These GET endpoints return JSON responses.

POST, PUT, PATCH, and DELETE requests require
the appropriate HTTP method and, where applicable,
JSON request data.

### API Error Handling

The backend uses HTTP status codes to report results.

- 200: Request completed successfully.
- 201: New record created successfully.
- 400: Invalid request information.
- 404: Requested record was not found.
- 409: A database conflict occurred.
- 500: An unexpected server or database error occurred.

Not every endpoint returns every status code.

### Security Notes

The API currently runs on the local development server.

Authentication and authorization are required before
the system can be used with real employee or payroll
information or deployed publicly.


## 9. Testing and Troubleshooting

Developers should test the Payroll Management System
after installation and whenever changes are made.

### 9.1 Backend Connection Testing

Start the backend server from the project folder:

    cd backend
    node server.js

Open the following URL in a browser:

http://localhost:3000/api/health

A successful response indicates that the Express
server is running.

To verify database connectivity, open:

http://localhost:3000/api/employees

The endpoint should return employee records as JSON.

### 9.2 Employee Management Testing

Using fictional employee records:

1. Open the Employees page.
2. Verify employee records load from MySQL.
3. Add a test employee.
4. Confirm the employee appears in the roster.
5. Edit the employee's job title.
6. Verify the updated information appears.
7. Change the employee's hourly rate.
8. Check that previous pay rates remain in MySQL.
9. Test employee searching and the employee count.
10. Deactivate the test employee.
11. Verify the status changes to Inactive.

### 9.3 Calendar Testing

1. Open the Calendar page.
2. Confirm scheduled shifts load.
3. Create a fictional test shift.
4. Edit the shift's scheduled times.
5. Verify the changes are saved in MySQL.
6. Test canceling a shift.

Use fictional employee information when testing.

### 9.4 Common Problems and Solutions

#### Problem: ERR_CONNECTION_REFUSED

Possible cause:
The Node.js server is not running.

Solution:
Open the backend terminal and run:

    node server.js

Keep the terminal open while testing the website.

#### Problem: Database Connection Error

Possible causes:
- MySQL Server is not running.
- The .env credentials are incorrect.
- The database has not been created.

Solution:
Verify the MySQL connection in MySQL Workbench
and check the local backend/.env configuration.

Do not share database passwords in screenshots
or upload them to GitHub.

#### Problem: Employee Records Do Not Display

Possible causes:
- The Employees API is unavailable.
- JavaScript encounters an error.
- The frontend cannot reach the backend.

Solution:
Open /api/employees in the browser to confirm
the endpoint returns JSON.

Use the browser Developer Tools Console to
identify JavaScript errors.

#### Problem: Hourly Rate Formatting Error

MySQL may return DECIMAL values as strings.

JavaScript should convert the value to a number
before using toFixed().

Example:

    Number(employee.hourly_rate).toFixed(2)

#### Problem: Duplicate Pay Rate Error

An outdated unique index may prevent an employee
from having multiple pay-rate records on the
same effective date.

Solution:
Verify that the database schema matches the
current payroll_database.sql file.

The current design uses a non-unique index named
idx_pay_rates_employee_date.

Do not delete database records to resolve
index errors.

#### Problem: Website Loads but Data Does Not

Possible cause:
The frontend was opened directly from a file
or a static website without the backend.

Solution:
Use the locally running application at:

http://localhost:3000/index.html

The GitHub Pages website cannot directly
access a developer's local MySQL database.

### 9.5 Debugging Tools

Developers can use:

- VS Code Terminal to inspect Node.js errors.
- Browser Developer Tools to inspect JavaScript
  errors and failed HTTP requests.
- MySQL Workbench to test SQL queries.
- Git to review changes and recover earlier code.

### 9.6 Testing Precautions

Use fictional employee and payroll records
during development.

Do not execute the full database setup script
against a database containing important data.

Database changes should be reviewed and tested
before being merged into the main GitHub branch.

The current application requires additional
security controls before production use.


## 10. Version Control and Team Collaboration

The Payroll Management System uses Git and GitHub
for version control and team collaboration.

Git allows developers to track changes, maintain
separate branches, and review code before merging
updates into the main project.

### 10.1 GitHub Repository

Project Repository:
https://github.com/LukasGowan/group-project

The main branch contains the team's integrated
project code.

Developers should use separate branches when
working on new features, bug fixes, or documentation.

### 10.2 Creating a New Branch

Before beginning new work, developers should
retrieve the latest changes from GitHub.

    git fetch origin

Create a new branch based on the latest main branch:

    git switch -c feature/example-feature origin/main

Use descriptive branch names that identify
the work being completed.

Examples:

- feature/mysql-backend
- fix/pay-rate-query
- fix/er-diagram-index
- docs/developer-guide

Before switching branches, make sure local changes
are committed or safely preserved.

### 10.3 Saving Changes with Git

After making and testing changes, check which files
have been modified:

    git status

Stage only the files related to the current task:

    git add filename

Commit the changes using a descriptive message:

    git commit -m "Describe the completed changes"

Commit messages should explain the purpose
of the update.

### 10.4 Pushing Changes to GitHub

Push a new branch using:

    git push -u origin branch-name

For later updates to the same branch, use:

    git push origin branch-name

This uploads committed changes to GitHub.

### 10.5 Pull Requests

The team uses GitHub pull requests to review
changes before adding them to the main branch.

To create a pull request:

1. Push the completed feature branch to GitHub.
2. Open the group's GitHub repository.
3. Select Compare & pull request.
4. Set the base branch to main.
5. Set the compare branch to the feature branch.
6. Enter a descriptive title and summary.
7. Explain what was changed and how it was tested.
8. Create the pull request.
9. Request reviews from teammates.

Additional commits pushed to an open pull request's
branch will automatically appear in that pull request.

### 10.6 Code Reviews

Teammates should review pull requests for:

- Correct functionality.
- Database and API compatibility.
- Readable and organized code.
- Accurate documentation.
- Security and credential protection.
- Potential merge conflicts.

Developers should address review comments and
complete necessary testing before merging.

### 10.7 Protecting Sensitive Files

Never commit the following:

- Database passwords.
- Real API credentials or private tokens.
- Local .env files.
- node_modules folders.
- Private employee or payroll information.

Use .gitignore to exclude local configuration
and unnecessary generated files.

### 10.8 Team Responsibilities

Team members collaborate on frontend development,
backend functionality, database design, testing,
documentation, and integration.

Each developer is responsible for testing their
changes and communicating updates through GitHub.

The team should review and coordinate changes
before merging them into the main branch.


## 11. Security and Future Improvements

The Payroll Management System has been developed
and tested as a group programming project.

The application currently runs in a local
development environment and requires additional
security measures before production deployment.

### 11.1 Current Security Measures

The application includes several development
security practices:

- Database credentials are stored in a local
  .env file rather than hardcoded in the backend.
- Git ignores local environment configuration files.
- SQL queries use parameterized statements to
  reduce SQL injection risks.
- Employee input is validated before database updates.
- Database transactions help prevent partial saves.
- Employee deactivation preserves existing
  payroll and employee records.

These measures provide a foundation but do not
make the application production-ready.

### 11.2 Authentication and Authorization

Future development should include secure
user authentication.

The system should verify user identities and
restrict access based on assigned permissions.

Possible roles include:

- Administrator
- Payroll Manager
- Department Manager
- Employee

Only authorized users should be able to view
or modify sensitive employee and payroll data.

### 11.3 Data Protection

Future improvements should include:

- HTTPS for secure communication.
- Strong password hashing for user accounts.
- Secure session management.
- Protection against unauthorized API requests.
- Audit logs for employee and payroll changes.
- Regular database backups.
- Secure storage of production credentials.

### 11.4 Payroll Improvements

Future development may include:

- Automated payroll calculations.
- Overtime calculation rules.
- Tax and deduction processing.
- Paycheck generation.
- Payroll reports.
- More detailed time tracking.
- Historical pay-rate effective timestamps.

Pay-rate effective timestamps would help
distinguish multiple compensation changes
occurring on the same date.

Payroll calculations should also account for
the applicable rate at the time work occurred.

### 11.5 Application Improvements

Possible future enhancements include:

- Improved error messages.
- Automated API and database tests.
- More detailed employee search and sorting.
- Mobile-friendly interface improvements.
- Calendar integration enhancements.
- Role-based dashboards.
- Improved accessibility.
- Secure backend deployment and hosting.

### 11.6 Production Readiness

Before deploying the application publicly,
developers should complete security testing,
validate payroll calculations, and configure
secure database hosting.

The current local development system should
use fictional employee and payroll data only.

The project provides a foundation for a
larger payroll application but is not intended
for processing real payroll without additional
development and verification.
