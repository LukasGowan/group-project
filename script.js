
document.addEventListener('DOMContentLoaded', () => {

    // Switch between the Dashboard and Employees views.
    const dashboardButton = document.querySelector(
        '[data-page="dashboard"]'
    );
    const employeesButton = document.querySelector(
        '[data-page="employees"]'
    );

    function showPage(page) {
        const pageName = page === 'employees' ? 'employees' : 'dashboard';

        document.querySelectorAll('.page').forEach(section => {
            section.classList.toggle(
                'active',
                section.id === `${pageName}Page`
            );
        });

        document.getElementById('pageCrumb')
            .textContent = pageName === 'employees' ? 'Employees' : 'Dashboard';

        document.querySelectorAll('.nav-link[data-page]')
            .forEach(button => {
                button.classList.toggle('active', button.dataset.page === pageName);
            });

        if (pageName === 'employees') {
            loadEmployees();
        }
    }

    async function loadDashboardStats() {
        try {
            const response = await fetch('/api/payroll/estimate');

            if (!response.ok) {
                throw new Error('Unable to load dashboard statistics.');
            }

            const stats = await response.json();
            const totalEmployees = Number(stats.total_employees);
            const grossPayroll = Number(stats.estimated_amount);
            const totalDeductions = Number(stats.total_deductions);
            const estimatedNetPay = Number(stats.estimated_net_pay);

            if (
                !Number.isSafeInteger(totalEmployees) ||
                totalEmployees < 0 ||
                !Number.isFinite(grossPayroll) ||
                !Number.isFinite(totalDeductions) ||
                !Number.isFinite(estimatedNetPay)
            ) {
                throw new Error('Dashboard statistics response was invalid.');
            }

            const currency = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            });

            document.getElementById('statEmployees').textContent =
                String(totalEmployees);
            document.getElementById('statGross').textContent =
                currency.format(grossPayroll);
            document.getElementById('statDeductions').textContent =
                currency.format(totalDeductions);
            document.getElementById('statNet').textContent =
                currency.format(estimatedNetPay);
            document.getElementById('statEmployeesNote').textContent =
                'Employees in your directory';
            document.getElementById('statGrossNote').textContent =
                'Latest saved payroll period';
            document.getElementById('statDeductionsNote').textContent =
                'Latest saved payroll period';
            document.getElementById('statNetNote').textContent =
                'Latest saved payroll period';
        } catch (error) {
            console.error('Dashboard statistics loading error:', error);
            document.getElementById('statEmployeesNote').textContent =
                'Database unavailable; showing SQL seed data';
            document.getElementById('statGrossNote').textContent =
                'Database unavailable; showing SQL seed data';
            document.getElementById('statDeductionsNote').textContent =
                'Database unavailable; showing SQL seed data';
            document.getElementById('statNetNote').textContent =
                'Database unavailable; showing SQL seed data';
        }
    }

    dashboardButton.addEventListener('click', () => {
        showPage('dashboard');
        loadDashboardStats();
        history.replaceState(null, '', window.location.pathname + window.location.search);
    });

    employeesButton.addEventListener('click', () => {
        showPage('employees');
        history.replaceState(null, '', '#employees');
    });

    window.addEventListener('hashchange', () => {
        if (window.location.hash === '#employees') {
            showPage('employees');
        } else if (!window.location.hash || window.location.hash === '#dashboard') {
            showPage('dashboard');
            loadDashboardStats();
        }
    });

    loadDashboardStats();

    if (window.location.hash === '#employees') {
        showPage('employees');
    }

    // Retrieve employee records from MySQL
    async function loadEmployees() {
        try {
            const response = await fetch('/api/employees');

            if (!response.ok) {
                throw new Error('Unable to load employees');
            }

            const employees = await response.json();

            const table = document.getElementById(
                'employeeTable'
            );

            table.replaceChildren();
            document.querySelector('.table-note').textContent = '';

            // Display each employee in the table
            employees.forEach(employee => {
                const row = table.insertRow();

                row.dataset.employeeId = String(employee.employee_id);

                const values = [
                    `${employee.first_name} ${employee.last_name}`,
                    employee.department_name,
                    employee.job_title,
                    employee.hourly_rate != null
                        ? `$${Number(employee.hourly_rate).toFixed(2)}`
                        : '—',
                    employee.employment_status || 'Unknown',
                    ''
                ];

                values.forEach(value => {
                    const cell = row.insertCell();
                    cell.textContent = value ?? '—';
                });

        // Create an Edit button for this employee
        const actionsCell = row.cells[5];

        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.textContent = 'Edit';
        editButton.className = 'secondary-button';

        // Remember which employee was selected
        editButton.dataset.employeeId = employee.employee_id;


editButton.addEventListener('click', () => {
    // Remember which employee is being edited
    document.getElementById('editEmployeeId').value =
        employee.employee_id;

    // Update the form title
    document.getElementById('dialogTitle').textContent =
        'Edit employee';

    // Fill the form with existing employee information
    document.getElementById('employeeName').value =
        `${employee.first_name} ${employee.last_name}`;

    document.getElementById('employeeEmail').value =
        employee.email;

    document.getElementById('employeeHireDate').value =
        employee.hire_date;

    document.getElementById('employeeDepartment').value =
        String(employee.department_id);

    document.getElementById('employeePosition').value =
        employee.job_title;

    // We will load the hourly rate in a later step
    document.getElementById('employeeHourlyRate').value =
        employee.hourly_rate ?? '';

    // Prevent saving until the Update API is connected
    employeeForm.querySelector('button[type="submit"]').disabled = false;

    // Open the employee form
    employeeDialog.showModal();
});


        actionsCell.appendChild(editButton);

        // Add a Deactivate button for active employees
        if (employee.employment_status === 'Active') {
            const deactivateButton = document.createElement('button');

            deactivateButton.type = 'button';
            deactivateButton.textContent = 'Deactivate';
            deactivateButton.className = 'secondary-button';
            deactivateButton.style.marginLeft = '8px';

            deactivateButton.addEventListener('click', async () => {
                // Confirm before changing employee status
                const confirmed = confirm(
                    `Are you sure you want to deactivate ` +
                    `${employee.first_name} ${employee.last_name}?`
                );

                if (!confirmed) {
                    return;
                }

                try {
                    const response = await fetch(
                        `/api/employees/${employee.employee_id}/deactivate`,
                        { method: 'PATCH' }
                    );

                    const result = await response.json();

                    if (!response.ok) {
                        throw new Error(
                            result.error || 'Unable to deactivate employee.'
                        );
                    }

                    await loadEmployees();

                    alert('Employee deactivated successfully!');

                } catch (error) {
                    console.error('Deactivation error:', error);
                    alert(error.message);
                }
            });

            actionsCell.appendChild(deactivateButton);
        }


            });

            document.getElementById('employeeCount')
                .textContent =
                `${employees.length} employees`;

            document.getElementById('employeeSearch')
                .dispatchEvent(new Event('input'));

            console.log('Employees loaded from MySQL!');

        } catch (error) {
            console.error('Employee loading error:', error);
            const sqlExamples = [
                {
                    employee_id: 1,
                    first_name: 'Jordan',
                    last_name: 'Smith',
                    email: 'jordan@example.com',
                    hire_date: '2025-01-15',
                    department_id: 1,
                    department_name: 'IT',
                    job_title: 'IT Technician',
                    hourly_rate: 25,
                    employment_status: 'Active'
                },
                {
                    employee_id: 2,
                    first_name: 'Sarah',
                    last_name: 'Johnson',
                    email: 'sarah@example.com',
                    hire_date: '2025-03-10',
                    department_id: 2,
                    department_name: 'Sales',
                    job_title: 'Senior Sales Associate',
                    hourly_rate: 18.5,
                    employment_status: 'Active'
                },
                {
                    employee_id: 3,
                    first_name: 'Michael',
                    last_name: 'Brown',
                    email: 'michael@example.com',
                    hire_date: '2024-06-20',
                    department_id: 3,
                    department_name: 'Human Resources',
                    job_title: 'HR Manager',
                    hourly_rate: 30,
                    employment_status: 'Active'
                }
            ];
            const table = document.getElementById('employeeTable');
            table.replaceChildren();

            sqlExamples.forEach(employee => {
                const row = table.insertRow();
                row.dataset.employeeId = String(employee.employee_id);

                const values = [
                    `${employee.first_name} ${employee.last_name}`,
                    employee.department_name,
                    employee.job_title,
                    `$${employee.hourly_rate.toFixed(2)}`,
                    employee.employment_status,
                    ''
                ];

                values.forEach(value => {
                    row.insertCell().textContent = value;
                });

                const editButton = document.createElement('button');
                editButton.type = 'button';
                editButton.textContent = 'Edit';
                editButton.className = 'secondary-button';
                editButton.addEventListener('click', () => {
                    document.getElementById('editEmployeeId').value =
                        String(employee.employee_id);
                    document.getElementById('dialogTitle').textContent =
                        'Edit employee';
                    document.getElementById('employeeName').value =
                        `${employee.first_name} ${employee.last_name}`;
                    document.getElementById('employeeEmail').value =
                        employee.email;
                    document.getElementById('employeeHireDate').value =
                        employee.hire_date;
                    document.getElementById('employeeDepartment').value =
                        String(employee.department_id);
                    document.getElementById('employeePosition').value =
                        employee.job_title;
                    document.getElementById('employeeHourlyRate').value =
                        employee.hourly_rate;
                    employeeDialog.showModal();
                });
                row.cells[5].appendChild(editButton);

                const deactivateButton = document.createElement('button');
                deactivateButton.type = 'button';
                deactivateButton.textContent = 'Deactivate';
                deactivateButton.className = 'secondary-button';
                deactivateButton.style.marginLeft = '8px';
                deactivateButton.addEventListener('click', async () => {
                    if (!confirm(
                        `Are you sure you want to deactivate ` +
                        `${employee.first_name} ${employee.last_name}?`
                    )) {
                        return;
                    }

                    try {
                        const response = await fetch(
                            `/api/employees/${employee.employee_id}/deactivate`,
                            { method: 'PATCH' }
                        );
                        const result = await response.json();

                        if (!response.ok) {
                            throw new Error(
                                result.error || 'Unable to deactivate employee.'
                            );
                        }

                        await loadEmployees();
                    } catch (deactivationError) {
                        console.error(
                            'Deactivation error:',
                            deactivationError
                        );
                        alert(deactivationError.message);
                    }
                });
                row.cells[5].appendChild(deactivateButton);
            });

            document.getElementById('employeeCount').textContent =
                `${sqlExamples.length} employees`;
            document.querySelector('.table-note').textContent =
                'Showing SQL example records because the database is unavailable.';
            document.getElementById('employeeSearch')
                .dispatchEvent(new Event('input'));
        }
    }

    // Load departments from MySQL
    async function loadDepartments() {
        try {
            const response = await fetch('/api/departments');

            if (!response.ok) {
                throw new Error('Unable to load departments');
            }

            const departments = await response.json();

            // Find the Department dropdown
            const departmentSelect =
                document.getElementById('employeeDepartment');

            // Replace fallback choices with departments from MySQL.
            departmentSelect.querySelectorAll('[data-fallback]')
                .forEach(option => option.remove());

            departments.forEach(department => {
                const option = new Option(
                    department.department_name,
                    String(department.department_id)
                );

                departmentSelect.add(option);
            });

            console.log('Departments loaded from MySQL!');

        } catch (error) {
            console.error('Department loading error:', error);
        }
    }

    // Load departments when the website opens
    loadDepartments();

    // Open the Add Employee form
    const addEmployeeButton =
        document.getElementById('addEmployeeButton');

    const employeeDialog =
        document.getElementById('employeeDialog');

    const employeeForm =
        document.getElementById('employeeForm');

    addEmployeeButton.addEventListener('click', () => {
        // Reset the form for a new employee
        employeeForm.reset();
        employeeForm.querySelector('button[type="submit"]').disabled = false;

        document.getElementById('editEmployeeId').value = '';
        document.getElementById('dialogTitle').textContent =
            'Add employee';

        // Open the employee form
        employeeDialog.showModal();
    });

    // Close the form using the X button
    document.getElementById('closeDialog')
        .addEventListener('click', () => {
            employeeDialog.close();
        });

    // Close the form using Cancel
    document.getElementById('cancelDialog')
        .addEventListener('click', () => {
            employeeDialog.close();
        });


    // Save a new employee to MySQL
    employeeForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Collect employee information from the form
        const fullName = document
            .getElementById('employeeName')
            .value.trim();

        const nameParts = fullName.split(/\s+/);

        if (nameParts.length < 2) {
            alert('Please enter a first and last name.');
            return;
        }

        const firstName = nameParts.shift();
        const lastName = nameParts.join(' ');

        const employeeData = {
            first_name: firstName,
            last_name: lastName,
            email: document
                .getElementById('employeeEmail').value.trim(),
            hire_date: document
                .getElementById('employeeHireDate').value,
            department_id: Number(document
                .getElementById('employeeDepartment').value),
            job_title: document
                .getElementById('employeePosition').value.trim(),
            hourly_rate: Number(document
                .getElementById('employeeHourlyRate').value)
        };

        try {
            // Send employee information to the backend

            const employeeId =
                document.getElementById('editEmployeeId').value;

            const response = await fetch(
                employeeId ? `/api/employees/${employeeId}` : '/api/employees',
                {
                method: employeeId ? 'PUT' : 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(employeeData)
            });

            const text = await response.text();
            let result = {};

            if (text) {
                try {
                    result = JSON.parse(text);
                } catch {
                    throw new Error(
                        text.trim() || 'The server returned an invalid response.'
                    );
                }
            }

            if (!response.ok) {
                throw new Error(
                    result.error || 'Unable to save employee.'
                );
            }

            // Close the form and refresh the roster
            employeeDialog.close();
            employeeForm.reset();

            await loadEmployees();

            alert(
                employeeId
                    ? 'Employee updated successfully!'
                    : 'Employee added successfully!'
            );

        } catch (error) {
            console.error('Employee saving error:', error);
            alert(error.message);
        }
    });

    // Search employees by name, department, or ID
    const employeeSearch =
        document.getElementById('employeeSearch');

    employeeSearch.addEventListener('input', () => {
        // Get the text entered in the search box
        const searchText = employeeSearch.value
            .trim()
            .toLowerCase();

        // Find the employee roster
        const rows = document.getElementById('employeeTable').rows;

        // Check each employee
        for (const row of rows) {
            const employeeName =
                row.cells[0].textContent.toLowerCase();

            const department =
                row.cells[1].textContent.toLowerCase();

            const employeeId =
                row.dataset.employeeId || '';

            // Match the name, department, or ID
            const matches =
                employeeName.includes(searchText) ||
                department.includes(searchText) ||
                employeeId.includes(searchText);

            // Show matching employees and hide others
            row.style.display = matches ? '' : 'none';
        }

        // Count how many employees match the search
        const visibleCount = Array.from(rows).filter(
            row => row.style.display !== 'none'
        ).length;

        // Update the employee count
        document.getElementById('employeeCount').textContent =
            `${visibleCount} employee${visibleCount === 1 ? '' : 's'}`;

    });

});