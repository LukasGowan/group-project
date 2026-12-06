
# Payroll Management System

## Project Overview

The Payroll Management System is a web-based application
developed as a group programming project.

The application helps manage employee records, work
schedules, hourly pay rates, and payroll information.

The system uses HTML, CSS, and JavaScript for the
frontend, Node.js and Express for the backend, and
MySQL for database management.

The project includes employee management, shift
scheduling, payroll-related features, and database
integration.

The application has been tested in a local development
environment.


## Project Features

### Employee Management
- Add new employees to the MySQL database.
- View employee information and departments.
- Edit employee details and hourly pay rates.
- Preserve employee pay-rate history.
- Deactivate employees without deleting payroll records.
- Search employees by name, department, or employee ID.

### Employee Scheduling
- View employee shifts through a calendar interface.
- Create and update employee shifts.
- Cancel scheduled shifts.
- Store shift information in MySQL.

### Payroll Features
- Payroll processing interface.
- Payroll estimates and calculations.
- Database tables for pay periods, paychecks,
  time entries, and deductions.

### Database Integration
- MySQL database containing eight related tables.
- Primary and foreign keys to maintain relationships.
- SQL scripts for database setup and queries.
- Node.js and Express API for database communication.


## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creates the structure of the web pages. |
| CSS3 | Styles the application interface. |
| JavaScript | Provides interactive frontend functionality. |
| Node.js | Runs the backend server. |
| Express.js | Handles API requests and responses. |
| MySQL | Stores employee, scheduling, and payroll data. |
| MySQL Workbench | Manages and tests the database. |
| mysql2 | Connects Node.js to MySQL. |
| dotenv | Loads environment configuration settings. |
| Git | Tracks project changes. |
| GitHub | Supports team collaboration and pull requests. |
| Visual Studio Code | Used to develop and edit the application. |


## Installation and Setup

The Payroll Management System can be run locally
using Node.js and MySQL.

### 1. Clone the Repository

Download the project from GitHub:

    git clone https://github.com/LukasGowan/group-project.git

Open the project folder:

    cd group-project

### 2. Install Backend Dependencies

Navigate to the backend directory:

    cd backend

Install the required packages:

    npm install

### 3. Configure MySQL

1. Install and start MySQL Server.
2. Open MySQL Workbench.
3. Use payroll_database.sql to initialize a fresh
   development database.
4. Confirm that payroll_project_dev contains
   the required database tables.

**Warning:** The SQL setup script contains DROP TABLE
statements. Do not run it against a database
containing information you need to preserve.

### 4. Configure Environment Variables

Create a .env file inside the backend folder.

Add the following settings:

    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=your_mysql_username
    DB_PASSWORD=your_mysql_password
    DB_NAME=payroll_project_dev

Replace the example credentials with your own
local MySQL credentials.

Never upload the .env file to GitHub.

### 5. Start the Application

From the backend directory, run:

    node server.js

Open the following URL in a web browser:

http://localhost:3000/index.html

The backend must be running for the website
to communicate with MySQL.

### Additional Setup Information

For detailed installation, configuration,
testing, and troubleshooting instructions,
see DEVELOPER_GUIDE.md.

The application currently runs in a local
development environment and is not configured
for public production deployment.


## Team Collaboration

The Payroll Management System was developed as a
group project using GitHub for version control
and collaboration.

Team members contribute to different areas,
including:

- Frontend development and interface design.
- Backend development and API integration.
- MySQL database design and SQL scripts.
- Employee scheduling and payroll functionality.
- Testing, troubleshooting, and documentation.

The team uses separate Git branches and pull
requests to review changes before merging
them into the main project.

## Project Status

The Payroll Management System is an educational
project developed and tested locally.

The project currently includes:

- A MySQL database with eight related tables.
- Employee creation, viewing, editing, and deactivation.
- Employee searching and hourly pay-rate history.
- Calendar-based employee shift management.
- Payroll-related interfaces and database structures.
- Developer documentation and SQL scripts.

Some features and documentation may still require
team review, integration, or additional testing.

The system is not intended for real payroll
processing without further development,
security measures, and validation.

## Repository

GitHub Repository:
https://github.com/LukasGowan/group-project