# Payroll Management System
## User Guide


## 1. Introduction

The Payroll Management System is a web-based application
designed to help users manage employee information,
work schedules, hourly pay rates, and payroll records.

This User Guide explains how to navigate the application
and use its main features, including viewing employee
records, adding and editing employees, searching for
employees, and managing work schedules.

The application includes an employee management page,
a calendar for scheduling shifts, and a payroll
processing interface.

Employee and scheduling information is stored in a
MySQL database and accessed through a Node.js backend.

The system is currently designed for local development
and testing using fictional employee information.
It is not intended for processing real payroll
without additional security and testing.


## 2. Accessing and Navigating the Application

The Payroll Management System provides a web-based
interface for managing employee and payroll information.

### 2.1 Opening the Application

1. Make sure the local application server is running.
2. Open Microsoft Edge, Google Chrome, or another
   modern web browser.
3. Enter the following address:

   http://localhost:3000/index.html

4. The Payroll Management System dashboard will appear.

The local backend must be running to access
employee and scheduling information from MySQL.

### 2.2 Understanding the Navigation Menu

The application includes a navigation menu that
allows users to access different areas of the system.

- Dashboard: Displays an overview of the payroll workspace.
- Employees: Provides access to employee records,
  hourly pay rates, and employee management tools.
- Payroll: Opens the payroll processing interface.
- Calendar: Opens the employee scheduling calendar.
- Reports: Provides access to the reports section.
- Settings: Provides access to the settings section.

Some sections may still be under development
or require additional integration.

### 2.3 Using the Dashboard

The Dashboard is the main overview page.

It displays summary information and provides
navigation to other parts of the application.

Users can select Employees to view employee
records or use the navigation menu to open
the Calendar and Payroll pages.

### 2.4 Navigating Between Pages

1. Locate the navigation menu on the left side
   of the application.
2. Select the page you want to open.
3. Review the information displayed on that page.
4. Use the navigation menu to move to another section.

On smaller screens, the navigation menu may be
accessible through a menu button.

### 2.5 Important Information

The application is currently configured for
local development and testing.

The database-backed features require the Node.js
backend and MySQL server to be running.

Users should work with fictional employee and
payroll information during testing.


## 3. Viewing and Searching Employees

The Employees page allows users to view employee
information stored in the MySQL database.

### 3.1 Opening the Employee Roster

1. Open the Payroll Management System.
2. Select Employees from the navigation menu.
3. The Employee Roster will appear.
4. Review the employee information displayed
   in the table.

### 3.2 Understanding Employee Information

The Employee Roster displays the following:

- Employee Name: The employee's first and last name.
- Department: The department assigned to the employee.
- Position: The employee's job title.
- Hourly Rate: The employee's current hourly pay rate.
- Status: Indicates whether the employee is
  Active or Inactive.
- Actions: Provides options for managing
  employee records.

Employee information is retrieved from the
MySQL database through the backend API.

### 3.3 Searching for Employees

The Employees page includes a search box.

To search for an employee:

1. Open the Employees page.
2. Locate the employee search box.
3. Enter an employee's name, department,
   or employee ID.
4. The Employee Roster automatically filters
   the displayed records.
5. Clear the search box to display all employees.

### 3.4 Understanding Search Results

The employee count updates automatically
to show how many records match the search.

For example:

- Searching for a name displays matching employees.
- Searching for a department displays employees
  assigned to that department.
- Searching for an employee ID displays
  matching employee records.

If no employees match the search, the table
will not display any matching rows.

### 3.5 Viewing Employee Status

Employees may have an Active or Inactive status.

Active employees are currently designated
as employed in the system.

Inactive employees remain in the database
so their information and payroll history
can be preserved.

Inactive employees can still appear in the
Employee Roster and search results.

### 3.6 Important Notes

Searching and viewing employee records
does not change information in MySQL.

To modify an employee's information,
use the Edit button.

To add a new employee, select
the Add Employee button.


## 4. Adding New Employees

The Payroll Management System allows users to add
new employees through the Employee Roster page.

New employee information is saved to the MySQL
database through the backend API.

### 4.1 Open the Add Employee Form

1. Open the Payroll Management System.
2. Select Employees from the navigation menu.
3. Click the + Add employee button.
4. The Add Employee form will appear.

### 4.2 Enter Employee Information

Complete the following fields:

- Full Name: Enter the employee's first and last name.
- Email Address: Enter the employee's email address.
- Hire Date: Select the employee's starting date.
- Department: Select a department from the dropdown.
- Position: Enter the employee's job title.
- Hourly Pay Rate: Enter the employee's hourly wage.

All required fields must be completed before
the employee can be saved.

### 4.3 Select a Department

The Department dropdown retrieves available
departments from the MySQL database.

Available departments in the development database
include:

- Accounting
- Human Resources
- IT
- Sales

Select the department that matches the
employee's assigned position.

### 4.4 Save the New Employee

1. Review the information entered in the form.
2. Click Save Employee.
3. Wait for the confirmation message.
4. The form will close after a successful save.
5. The Employee Roster will refresh automatically.

A message stating "Employee added successfully!"
indicates the backend accepted the new employee.

### 4.5 Verify the Employee Record

After saving:

1. Locate the new employee in the Employee Roster.
2. Check that the employee's name is correct.
3. Verify the department and position.
4. Confirm the hourly pay rate is displayed.
5. Check that the employment status is Active.

The system stores employee information in the
employees table and the initial hourly rate
in the pay_rates table.

### 4.6 Cancel Adding an Employee

To exit without saving:

1. Click Cancel or the X button.
2. The form will close.
3. No new employee record will be created.

### 4.7 Important Notes

- Use fictional employee information for testing.
- Review all information before saving.
- The application validates submitted information.
- A database error may prevent an employee
  from being saved.
- Do not enter real employee or payroll data
  until appropriate security controls are implemented.


## 5. Editing Employee Information

The Payroll Management System allows users to
update existing employee information through
the Employee Roster.

Changes are saved to the MySQL database using
the backend API.

### 5.1 Open the Edit Employee Form

1. Open the Payroll Management System.
2. Select Employees from the navigation menu.
3. Find the employee you want to update.
4. Click the Edit button beside that employee.
5. The Edit Employee form will open.

The form automatically displays the employee's
existing information.

### 5.2 Update Employee Information

Users can modify the following fields:

- Full Name
- Email Address
- Hire Date
- Department
- Position
- Hourly Pay Rate

Review the information carefully before
saving any changes.

### 5.3 Change an Employee's Hourly Pay Rate

1. Open the employee's Edit form.
2. Locate the Hourly Pay Rate field.
3. Enter the updated hourly rate.
4. Review the remaining employee information.
5. Click Save Employee.

When the hourly rate changes, the system
creates a new record in the pay_rates table.

The previous hourly rate remains stored
in MySQL to preserve the employee's pay history.

For example, an employee's hourly rate may
change from $22.50 to $24.00.

Both rates remain in the database, while
the Employee Roster displays the latest rate.

If the hourly rate has not changed, the system
does not create an additional pay-rate record.

### 5.4 Save Employee Changes

1. Review the updated information.
2. Click Save Employee.
3. Wait for the confirmation message.
4. The form will close after a successful update.
5. The Employee Roster will refresh automatically.

The message "Employee updated successfully!"
confirms that the backend accepted the changes.

### 5.5 Verify the Updated Information

After saving:

1. Locate the employee in the Employee Roster.
2. Verify the updated name, department, or position.
3. Confirm the current hourly rate is correct.
4. Use the search feature if needed.

The employee's information should remain
updated after refreshing the webpage.

### 5.6 Cancel Editing an Employee

To close the form without saving:

1. Click Cancel or the X button.
2. The Edit Employee form will close.
3. Unsaved changes will be discarded.

### 5.7 Important Notes

- Use fictional employee information for testing.
- Updating employee details does not create
  a duplicate employee record.
- Historical hourly rates are preserved
  when compensation changes.
- Employee updates may fail if required
  information is missing or invalid.
- The system is intended for local development
  and testing, not real payroll processing.


## 6. Deactivating Employees

The Payroll Management System allows users to
deactivate employees without permanently deleting
their information from the MySQL database.

This process helps preserve employee records and
historical payroll information.

### 6.1 Open the Employee Roster

1. Open the Payroll Management System.
2. Select Employees from the navigation menu.
3. Locate the employee you want to deactivate.
4. Verify that the employee's status is Active.

### 6.2 Deactivate an Employee

1. Click the Deactivate button beside the employee.
2. A confirmation message will appear.
3. Review the employee's name carefully.
4. Click OK to confirm the deactivation.

The system will send the status change to the
backend and update the employee's record in MySQL.

### 6.3 Confirm the Status Change

After a successful deactivation:

1. A confirmation message will appear.
2. The Employee Roster will refresh.
3. The employee's status will change to Inactive.
4. The Deactivate button will no longer appear
   beside that employee.

The employee's Edit button will remain available.

### 6.4 Cancel a Deactivation

To cancel the process:

1. Click the Deactivate button.
2. When the confirmation message appears,
   select Cancel.
3. The employee's status will remain unchanged.

### 6.5 Employee Record Preservation

Deactivation does not permanently delete an
employee from the MySQL database.

The system preserves:

- Employee information.
- Previous hourly pay rates.
- Existing employee records and payroll history.

Inactive employees may still appear in the
Employee Roster and search results.

### 6.6 Important Notes

- Verify the correct employee before confirming.
- Deactivation is different from permanently
  deleting an employee.
- The current interface does not include
  a Reactivate Employee button.
- Deactivation changes the employee's status,
  but does not automatically remove existing
  shifts or prevent future scheduling.
- Use fictional employee records for testing.


## 7. Managing Employee Schedules

The Payroll Management System includes a calendar
that allows users to view and manage employee shifts.

Employee shift information is retrieved from and
saved to the MySQL database through the backend.

### 7.1 Opening the Calendar

1. Open the Payroll Management System.
2. Select Calendar from the navigation menu.
3. The Payroll Calendar page will appear.
4. Use the calendar to view scheduled employee shifts.

### 7.2 Navigating the Calendar

The calendar provides controls for navigating
between different months.

- Previous Month: Displays the previous month.
- Next Month: Displays the following month.
- Today: Returns to the current date.

Select a date to view its associated employee
shifts and payroll events.

### 7.3 Adding an Employee Shift

To create a new employee shift:

1. Open the Calendar page.
2. Click + Add Employee Shift.
3. Under Edit Existing Shift, select
   Create a New Shift.
4. Enter the employee's ID.
5. Select the shift date.
6. Enter the shift start time.
7. Enter the shift end time.
8. Set Shift Status to Scheduled.
9. Click Save Shift.

After a successful save, the calendar updates
to display the new employee shift.

The shift is also saved in MySQL.

### 7.4 Editing an Existing Shift

To modify a previously scheduled shift:

1. Open the Calendar page.
2. Click + Add Employee Shift.
3. Open the Edit Existing Shift dropdown.
4. Select the shift you want to modify.
5. The form will display the existing information.
6. Change the date, start time, end time,
   or shift status as needed.
7. Click Save Shift.

The updated shift information is saved
to the MySQL database.

The employee ID cannot be changed while editing
an existing shift.

### 7.5 Canceling an Employee Shift

To mark an existing shift as canceled:

1. Open the Calendar page.
2. Click + Add Employee Shift.
3. Select the shift under Edit Existing Shift.
4. Change Shift Status to Cancelled.
5. Click Save Shift.

The system updates the shift's status in MySQL.

A canceled shift is preserved in the database
rather than being permanently deleted.

Important: The Cancel button at the bottom of
the form closes the form without saving changes.
It does not cancel a scheduled shift.

### 7.6 Understanding Shift Statuses

The scheduling form supports three statuses:

- Scheduled: The employee is assigned to work.
- Completed: The shift has been completed.
- Cancelled: The shift has been canceled.

New shifts must initially use Scheduled.

Existing shifts can be updated to another
supported status.

### 7.7 Scheduling Validation

The application checks shift information
before saving.

- Employee IDs must be valid positive numbers.
- Shift dates must be valid.
- Start and end times are required.
- The end time must be later than the start time.
- The current form supports same-day shifts.
- Overlapping shifts for the same employee
  may be rejected.

If a validation message appears, correct
the information and try saving again.

### 7.8 Payroll Events

The calendar also includes an
+ Add payroll event button.

This allows users to add a title and date
for a payroll-related event.

Payroll events are separate from employee shifts.

Calendar payroll events currently use browser
storage, while employee shift changes use
the MySQL backend.

### 7.9 Important Notes

- The local Node.js backend must be running
  for MySQL shift management to work.
- Verify the employee ID before saving a shift.
- Use fictional employee information for testing.
- Canceling a shift preserves its record.
- This system is currently intended for
  development and demonstration purposes.


## 8. Using the Payroll Processing Page

The Payroll Management System includes a Payroll
Processing page that allows users to estimate
employee earnings and deductions.

The payroll calculator is intended for
demonstration and testing purposes.

### 8.1 Opening the Payroll Processing Page

1. Open the Payroll Management System.
2. Select Payroll from the navigation menu.
3. The Payroll Processing page will appear.
4. Locate the Payroll Calculator section.

### 8.2 Selecting an Employee

1. Locate the Employee dropdown.
2. Select an employee from the available options.
3. The selected employee will be used in the
   payroll estimate.

The current calculator uses demonstration
employee options rather than the live MySQL
employee roster.

### 8.3 Entering Payroll Information

Complete the following fields:

- Pay Period Start: Beginning date of the pay period.
- Pay Period End: Ending date of the pay period.
- Regular Hours: Number of regular hours worked.
- Overtime Hours: Number of overtime hours worked.
- Hourly Rate: Employee's hourly wage.
- Other Deductions: Additional deductions entered
  for the estimate.

Review the information before calculating payroll.

### 8.4 Calculating Payroll

1. Select an employee.
2. Enter the pay period dates.
3. Enter the regular hours worked.
4. Enter any overtime hours.
5. Enter the employee's hourly rate.
6. Enter any other deductions.
7. Click Calculate Payroll.

The application calculates an estimated payroll
summary using the entered information.

### 8.5 Understanding Payroll Calculations

The calculator uses the following formulas:

Regular Pay = Regular Hours × Hourly Rate

Overtime Pay = Overtime Hours × Hourly Rate × 1.5

Gross Pay = Regular Pay + Overtime Pay

Estimated Net Pay = Gross Pay - Other Deductions

These formulas are used for the project's
demonstration calculator.

Tax withholding and statutory deductions are
not included in the estimate.

### 8.6 Viewing the Pay Summary

After selecting Calculate Payroll, review
the Pay Summary section.

The summary displays:

- Employee Name
- Pay Period
- Regular Pay
- Overtime Pay
- Gross Pay
- Other Deductions
- Estimated Net Pay

The summary updates based on the information
entered into the calculator.

### 8.7 Printing or Saving a Payslip

1. Complete the payroll calculation.
2. Review the Pay Summary.
3. Click Print / Save Payslip.
4. The browser's print window will open.
5. Select a printer or a Save as PDF option,
   if supported by your browser.
6. Complete the print or save operation.

This creates a printable copy of the
currently displayed payroll information.

### 8.8 Exporting Payroll Information

The Payroll Processing page includes
an Export CSV button.

To export an estimate:

1. Enter the payroll information.
2. Click Calculate Payroll.
3. Review the estimated amounts.
4. Click Export CSV.
5. The browser downloads a CSV file.

The exported file includes the employee,
pay period, gross pay, deductions, and net pay.

CSV files can be opened using spreadsheet
software such as Microsoft Excel.

### 8.9 Viewing Recent Pay History

The page includes a Recent Pay History section.

This section displays the latest payroll
calculation in the current page session.

The current calculator does not automatically
save these estimates to the MySQL paychecks table.

Calculations shown on the page should not be
treated as permanent payroll records.

### 8.10 Important Notes

- Payroll amounts are estimates only.
- The calculator uses manually entered hours,
  hourly rates, and deductions.
- Tax withholding is not automatically calculated.
- The overtime multiplier is a demonstration
  calculation, not a complete payroll rules engine.
- The page does not issue actual payments.
- Use fictional employee information for testing.
- Verify all figures before printing or exporting.
- The application is not ready to process
  real employee payroll.


## 9. Troubleshooting and Common Questions

This section explains common problems users may
encounter while using the Payroll Management System.

### 9.1 The Website Will Not Open

Problem:
The browser displays "ERR_CONNECTION_REFUSED"
or cannot connect to localhost.

Solution:

1. Make sure the Node.js backend is running.
2. Verify the local MySQL server is running.
3. Open http://localhost:3000/index.html.
4. Contact the developer if the problem continues.

### 9.2 Employee Records Are Not Displaying

Problem:
The Employees page appears, but the Employee
Roster is empty or displays an error.

Solution:

1. Refresh the webpage.
2. Check that the backend server is running.
3. Verify the database connection is working.
4. Contact the developer if records still
   cannot be retrieved.

An empty roster does not necessarily mean
employee information has been deleted.

### 9.3 I Cannot Find an Employee

Problem:
An employee does not appear in the roster.

Solution:

1. Open the Employees page.
2. Clear the search box.
3. Search using the employee's name,
   department, or employee ID.
4. Check the employee count and search results.

Inactive employees may still appear
in the roster.

### 9.4 I Cannot Save a New Employee

Problem:
The Add Employee form does not save.

Solution:

1. Make sure all required fields are completed.
2. Check that the email address is valid.
3. Select a department from the dropdown.
4. Verify the hire date.
5. Enter a valid hourly pay rate.
6. Review any error message displayed.

If the problem continues, contact the developer.

### 9.5 Employee Changes Are Not Appearing

Problem:
Updated employee information is not displayed.

Solution:

1. Refresh the Employee Roster.
2. Clear any active search filters.
3. Locate the employee again.
4. Click Edit to review the saved information.

If the changes are missing, contact the developer
before attempting additional updates.

### 9.6 A Shift Will Not Save

Problem:
The calendar rejects a new or updated shift.

Solution:

1. Verify the employee ID.
2. Check the selected date.
3. Make sure the start and end times are valid.
4. Confirm the end time is later than
   the start time.
5. Check for overlapping shifts.
6. Review any validation message.

### 9.7 I Accidentally Clicked Deactivate

Problem:
The Deactivate confirmation appears unexpectedly.

Solution:

Click Cancel in the confirmation message
to leave the employee's status unchanged.

If deactivation has already been confirmed,
contact the developer or project administrator.

The current interface does not include
a Reactivate Employee button.

### 9.8 Payroll Results Look Incorrect

Problem:
The calculated payroll amounts are unexpected.

Solution:

1. Review the regular hours.
2. Check the overtime hours.
3. Verify the hourly rate.
4. Review the entered deductions.
5. Click Calculate Payroll again.

The calculator provides estimates and does not
automatically calculate all taxes or deductions.

### 9.9 Can I Use the System for Real Payroll?

No.

The current Payroll Management System is an
educational project intended for local testing
and demonstration.

It requires additional security, authentication,
payroll validation, and testing before it can
be used with real employee information.

### 9.10 Where Can I Find Technical Assistance?

Developers can refer to the following files:

- DEVELOPER_GUIDE.md
- database_documentation.md
- README.md

Technical issues can also be documented
using the team's GitHub repository.

GitHub Repository:
https://github.com/LukasGowan/group-project


## 10. Safety and Important Reminders

The Payroll Management System was developed as
an educational group programming project.

Users should follow these precautions when
testing or demonstrating the application.

### 10.1 Use Fictional Employee Information

The application should only be used with fictional
employee and payroll information during testing.

Do not enter real employee Social Security numbers,
bank account information, or other sensitive
personal details.

### 10.2 Review Information Before Saving

Before adding or updating employee records:

1. Verify the employee's name.
2. Confirm the department and position.
3. Review the hourly pay rate.
4. Check the hire date and other required fields.
5. Confirm the information is correct before saving.

Incorrect information may affect employee
records and payroll estimates.

### 10.3 Be Careful When Deactivating Employees

Deactivating an employee changes their status
to Inactive but does not delete their records.

Always confirm the correct employee before
selecting OK.

Deactivation does not automatically cancel
existing employee shifts.

### 10.4 Understand Payroll Limitations

The payroll calculator is intended for
demonstration purposes.

Payroll estimates do not include complete
tax withholding, legal deductions, or
all applicable payroll rules.

The calculator does not issue real payments
or automatically save estimates as paychecks.

Do not use its results to process real payroll.

### 10.5 Protect Application Information

Users should avoid sharing employee information
with unauthorized individuals.

The current application does not provide
production-ready authentication or access controls.

Developers must implement appropriate security
measures before using real employee records.

### 10.6 Report Problems

If the application displays incorrect information,
fails to save changes, or produces unexpected
results, stop and report the issue to the
project development team.

Include the page, action performed, and error
message when reporting a problem.

Do not include passwords or sensitive information
in screenshots or error reports.

### 10.7 Final Reminder

The Payroll Management System demonstrates
employee management, scheduling, and payroll
calculation concepts.

It is designed for local development, testing,
and educational demonstrations.

Additional development, security controls,
and testing are required before the system
can be used in a real workplace.