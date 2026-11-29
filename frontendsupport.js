const initialEmployees = [
  {id:"EMP001",name:"Jordan Smith",email:"jordan.smith@example.com",phone:"(555) 010-1001",address:"",department:"IT",position:"Developer",hireDate:"2024-03-11",employmentType:"Full-time",salary:4200,paymentMethod:"Direct deposit",status:"Active"},
  {id:"EMP002",name:"Taylor Johnson",email:"taylor.johnson@example.com",phone:"(555) 010-1002",address:"",department:"Human Resources",position:"HR Specialist",hireDate:"2023-08-21",employmentType:"Full-time",salary:3600,paymentMethod:"Direct deposit",status:"Active"},
  {id:"EMP003",name:"Morgan Brown",email:"morgan.brown@example.com",phone:"(555) 010-1003",address:"",department:"Finance",position:"Accountant",hireDate:"2022-05-16",employmentType:"Full-time",salary:3900,paymentMethod:"Check",status:"Active"},
  {id:"EMP004",name:"Casey Davis",email:"casey.davis@example.com",phone:"(555) 010-1004",address:"",department:"Operations",position:"Operations Manager",hireDate:"2021-11-01",employmentType:"Full-time",salary:3400,paymentMethod:"Direct deposit",status:"Active"},
  {id:"EMP005",name:"Riley Wilson",email:"riley.wilson@example.com",phone:"(555) 010-1005",address:"",department:"Marketing",position:"Marketing Specialist",hireDate:"2024-01-08",employmentType:"Part-time",salary:2850,paymentMethod:"Direct deposit",status:"Active"},
  {id:"EMP006",name:"Avery Miller",email:"avery.miller@example.com",phone:"(555) 010-1006",address:"",department:"IT",position:"QA Engineer",hireDate:"2023-02-13",employmentType:"Full-time",salary:2800,paymentMethod:"Check",status:"Active"}
];
const money = value => {
  let currency = "USD";
  try {
    const settings = JSON.parse(localStorage.getItem("paydeskSettings") || "{}");
    if (["USD", "EUR", "GBP", "CAD"].includes(settings.currency)) currency = settings.currency;
  } catch {
    // Fall back to USD when saved preferences cannot be read.
  }
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(Number(value) || 0);
};
const initials = name => name.split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0].toUpperCase()).join("");
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
let employees = loadData("paydeskEmployees", initialEmployees);
let payrollRuns = loadData("paydeskPayroll", []);
let currentCalculation = null;
let toastTimer;

function loadData(key, fallback){try{const stored=localStorage.getItem(key);return stored?JSON.parse(stored):fallback.map(item=>({...item}));}catch{return fallback.map(item=>({...item}));}}
function saveData(){localStorage.setItem("paydeskEmployees",JSON.stringify(employees));localStorage.setItem("paydeskPayroll",JSON.stringify(payrollRuns));}
function showToast(message){const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);}
function employeeRow(employee, compact=false){
  const emp=escapeHtml(employee.name), dept=escapeHtml(employee.department), pos=escapeHtml(employee.position);
  const avatar=`<span class="mini-avatar">${escapeHtml(initials(employee.name))}</span>`;
  const statusClass=employee.status==="Active"?"status-pill":"status-pill inactive-status";
  if(compact)return `<tr><td><div class="employee-cell">${avatar}<div><div class="employee-name">${emp}</div><div class="employee-id">${escapeHtml(employee.id)}</div></div></div></td><td>${dept}</td><td><span class="${statusClass}">${escapeHtml(employee.status||"Active")}</span></td><td>${money(employee.salary)}</td></tr>`;
  return `<tr><td><div class="employee-cell">${avatar}<div><div class="employee-name">${emp}</div><div class="employee-id">${escapeHtml(employee.id)}</div><div class="employee-id">${escapeHtml(employee.email||"No email entered")}</div></div></div></td><td>${dept}</td><td>${pos}</td><td>${money(employee.salary)}</td><td><span class="${statusClass}">${escapeHtml(employee.status||"Active")}</span></td><td><button class="action-button" data-edit="${escapeHtml(employee.id)}" aria-label="Edit ${emp}">Edit</button><button class="action-button delete-button" data-delete="${escapeHtml(employee.id)}" aria-label="Delete ${emp}">Delete</button></td></tr>`;
}
function renderEmployees(){
  const query=(document.getElementById("employeeSearch")?.value||"").trim().toLowerCase();
  const filtered=employees.filter(e=>[e.id,e.name,e.email||"",e.phone||"",e.department,e.position,e.status||"",e.employmentType||""].some(v=>String(v).toLowerCase().includes(query)));
  document.getElementById("employeeTable").innerHTML=filtered.map(e=>employeeRow(e)).join("")||'<tr><td colspan="6">No employees match your search.</td></tr>';
  document.getElementById("recentEmployees").innerHTML=employees.slice(0,5).map(e=>employeeRow(e,true)).join("")||'<tr><td colspan="4">No employees yet.</td></tr>';
  document.getElementById("employeeCount").textContent=`${filtered.length} of ${employees.length} employees`;
  const select=document.getElementById("payEmployee");
  const selected=select.value;
  const eligible=employees.filter(e=>(e.status||"Active")==="Active");
  select.innerHTML=eligible.map(e=>`<option value="${escapeHtml(e.id)}">${escapeHtml(e.name)} — ${escapeHtml(e.department)}</option>`).join("")||'<option value="">No active employees available</option>';
  if(eligible.some(e=>e.id===selected))select.value=selected;
  updateSummaries();
}
function updateSummaries(){
  const gross=employees.reduce((sum,e)=>sum+Number(e.salary),0);
  const deductions=gross*.1733333333;
  const net=gross-deductions;
  document.getElementById("statEmployees").textContent=employees.length;
  document.getElementById("statGross").textContent=money(gross);
  document.getElementById("statDeductions").textContent=money(deductions);
  document.getElementById("statNet").textContent=money(net);
  document.getElementById("reportEmployees").textContent=employees.length;
  document.getElementById("reportSalary").textContent=money(gross);
  document.getElementById("reportRuns").textContent=payrollRuns.length;
  renderReports();
}
function renderDepartments(){
  const active=employees.filter(e=>(e.status||"Active")==="Active");
  const totals={};active.forEach(e=>totals[e.department]=(totals[e.department]||0)+Number(e.salary));
  const entries=Object.entries(totals).sort((a,b)=>b[1]-a[1]);const max=Math.max(...entries.map(e=>e[1]),1);
  const departmentReport=document.getElementById("departmentReport");
  if(departmentReport)departmentReport.innerHTML=entries.map(([name,total])=>`<div class="department-line"><span>${escapeHtml(name)}</span><div class="bar-track"><div class="bar-fill" style="width:${total/max*100}%"></div></div><span class="department-amount">${money(total)}</span></div>`).join("")||'<p class="muted">Add active employees to see department totals.</p>';
  const counts={};active.forEach(e=>counts[e.department]=(counts[e.department]||0)+1);
  const countEntries=Object.entries(counts).sort((a,b)=>b[1]-a[1]);const maxCount=Math.max(...countEntries.map(e=>e[1]),1);
  const countReport=document.getElementById("departmentCountReport");
  if(countReport)countReport.innerHTML=countEntries.map(([name,count])=>`<div class="department-line"><span>${escapeHtml(name)}</span><div class="bar-track"><div class="bar-fill" style="width:${count/maxCount*100}%"></div></div><span class="department-amount">${count} ${count===1?"employee":"employees"}</span></div>`).join("")||'<p class="muted">No active employee records yet.</p>';
}
function renderReports(){
  const active=employees.filter(e=>(e.status||"Active")==="Active");
  const monthlySalary=active.reduce((sum,e)=>sum+Number(e.salary||0),0);
  const gross=payrollRuns.reduce((sum,r)=>sum+Number(r.gross||0),0);
  const deductions=payrollRuns.reduce((sum,r)=>sum+Number(r.deductions||0),0);
  const net=payrollRuns.reduce((sum,r)=>sum+Number(r.net||0),0);
  const overtime=payrollRuns.reduce((sum,r)=>sum+Number(r.overtimePay||0),0);
  const values={
    reportEmployees:employees.length,
    reportActiveEmployees:active.length,
    reportSalary:money(monthlySalary),
    reportAverageSalary:money(active.length?monthlySalary/active.length:0),
    reportGrossPayroll:money(gross),
    reportNetPayroll:money(net),
    reportDeductions:money(deductions),
    reportOvertime:money(overtime),
    reportRuns:payrollRuns.length
  };
  Object.entries(values).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.textContent=value;});
  renderDepartments();

  const byMonth={};
  payrollRuns.forEach(run=>{
    const month=(run.start||"").slice(0,7);
    if(!month)return;
    byMonth[month]=(byMonth[month]||0)+Number(run.gross||0);
  });
  const months=Object.entries(byMonth).sort((a,b)=>a[0].localeCompare(b[0])).slice(-6);
  const chart=document.getElementById("monthlyPayrollReport");
  if(chart){
    if(!months.length)chart.innerHTML='<div class="report-empty">Save payroll calculations to see monthly payroll activity here.</div>';
    else{
      const max=Math.max(...months.map(item=>item[1]),1);
      chart.innerHTML=months.map(([month,total])=>`<div class="monthly-bar-item"><div class="monthly-bar-value">${money(total)}</div><div class="monthly-bar-track"><div class="monthly-bar-fill" style="height:${Math.max(4,total/max*100)}%"></div></div><div class="monthly-bar-label">${escapeHtml(new Date(`${month}-15T12:00:00`).toLocaleDateString("en-US",{month:"short",year:"2-digit"}))}</div></div>`).join("");
    }
  }
  const table=document.getElementById("reportPayrollTable");
  if(table)table.innerHTML=payrollRuns.slice().reverse().slice(0,8).map(run=>`<tr><td>${escapeHtml(run.name)}<div class="employee-id">${escapeHtml(run.id)}</div></td><td>${escapeHtml(run.start)} – ${escapeHtml(run.end)}</td><td>${money(run.gross)}</td><td>${money(run.deductions)}</td><td><strong>${money(run.net)}</strong></td></tr>`).join("")||'<tr><td colspan="5">No saved payroll calculations yet.</td></tr>';
}
function renderHistory(){
  document.getElementById("payrollHistory").innerHTML=payrollRuns.slice().reverse().map(run=>`<tr><td>${escapeHtml(run.name)}<div class="employee-id">${escapeHtml(run.id)}</div></td><td>${escapeHtml(run.start)} – ${escapeHtml(run.end)}</td><td>${money(run.gross)}</td><td>${money(run.deductions)}</td><td><strong>${money(run.net)}</strong></td></tr>`).join("")||'<tr><td colspan="5">No saved payroll calculations yet.</td></tr>';
  updateSummaries();
}
function showPage(page){
  document.querySelectorAll(".page").forEach(el=>el.classList.remove("active"));
  document.getElementById(`${page}Page`).classList.add("active");
  document.querySelectorAll(".nav-link[data-page]").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  document.getElementById("pageCrumb").textContent=page[0].toUpperCase()+page.slice(1);
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(button=>button.addEventListener("click",()=>showPage(button.dataset.page)));
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>showPage(button.dataset.go)));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("employeeSearch").addEventListener("input",renderEmployees);

const employeeDialog=document.getElementById("employeeDialog");
function openEmployeeDialog(employee=null){
  document.getElementById("employeeForm").reset();
  document.getElementById("editEmployeeId").value=employee?.id||"";
  document.getElementById("dialogTitle").textContent=employee?"Edit employee":"Add employee";
  if(employee){
    document.getElementById("employeeName").value=employee.name||"";
    document.getElementById("employeeEmail").value=employee.email||"";
    document.getElementById("employeePhone").value=employee.phone||"";
    document.getElementById("employeeAddress").value=employee.address||"";
    document.getElementById("employeeDepartment").value=employee.department||"";
    document.getElementById("employeePosition").value=employee.position||"";
    document.getElementById("employeeHireDate").value=employee.hireDate||"";
    document.getElementById("employeeType").value=employee.employmentType||"Full-time";
    document.getElementById("employeeSalary").value=employee.salary??"";
    document.getElementById("employeePaymentMethod").value=employee.paymentMethod||"Direct deposit";
    document.getElementById("employeeStatus").value=employee.status||"Active";
  }else{
    document.getElementById("employeeStatus").value="Active";
    document.getElementById("employeeType").value="Full-time";
    document.getElementById("employeePaymentMethod").value="Direct deposit";
  }
  employeeDialog.showModal();
}
document.getElementById("addEmployeeButton").addEventListener("click",()=>openEmployeeDialog());
document.getElementById("closeDialog").addEventListener("click",()=>employeeDialog.close());
document.getElementById("cancelDialog").addEventListener("click",()=>employeeDialog.close());
document.getElementById("employeeTable").addEventListener("click",event=>{
  const edit=event.target.closest("[data-edit]");const del=event.target.closest("[data-delete]");
  if(edit){const employee=employees.find(e=>e.id===edit.dataset.edit);if(employee)openEmployeeDialog(employee);}
  if(del){const employee=employees.find(e=>e.id===del.dataset.delete);if(employee&&confirm(`Delete ${employee.name} from this demo directory?`)){employees=employees.filter(e=>e.id!==employee.id);saveData();renderEmployees();showToast("Employee deleted.");}}
});
document.getElementById("employeeForm").addEventListener("submit",event=>{
  event.preventDefault();
  const editId=document.getElementById("editEmployeeId").value;
  const previous=employees.find(e=>e.id===editId)||{};
  const employee={
    id:editId||`EMP${String(Math.max(0,...employees.map(e=>Number(e.id.replace(/\D/g,""))||0))+1).padStart(3,"0")}`,
    name:document.getElementById("employeeName").value.trim(),
    email:document.getElementById("employeeEmail").value.trim(),
    phone:document.getElementById("employeePhone").value.trim(),
    address:document.getElementById("employeeAddress").value.trim(),
    department:document.getElementById("employeeDepartment").value.trim(),
    position:document.getElementById("employeePosition").value.trim(),
    hireDate:document.getElementById("employeeHireDate").value,
    employmentType:document.getElementById("employeeType").value,
    salary:Number(document.getElementById("employeeSalary").value),
    paymentMethod:document.getElementById("employeePaymentMethod").value,
    status:document.getElementById("employeeStatus").value
  };
  if(!employee.name||!employee.department||!employee.position||employee.salary<0||!Number.isFinite(employee.salary)){showToast("Please check the employee details.");return;}
  if(editId)employees=employees.map(e=>e.id===editId?{...previous,...employee}:e);else employees.push(employee);
  saveData();renderEmployees();employeeDialog.close();showToast(editId?"Employee updated.":"Employee added.");
});

const today=new Date();const monthStart=new Date(today.getFullYear(),today.getMonth(),1);const monthEnd=new Date(today.getFullYear(),today.getMonth()+1,0);
const dateValue=date=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
document.getElementById("periodStart").value=dateValue(monthStart);document.getElementById("periodEnd").value=dateValue(monthEnd);
document.getElementById("payEmployee").addEventListener("change",()=>{
  const employee=employees.find(e=>e.id===document.getElementById("payEmployee").value);
  if(employee)document.getElementById("hourlyRate").value=(employee.salary/173.3333).toFixed(2);
});
document.getElementById("payrollForm").addEventListener("submit",event=>{
  event.preventDefault();
  const employee=employees.find(e=>e.id===document.getElementById("payEmployee").value);
  const start=document.getElementById("periodStart").value,end=document.getElementById("periodEnd").value;
  const regular=Number(document.getElementById("regularHours").value),overtime=Number(document.getElementById("overtimeHours").value),rate=Number(document.getElementById("hourlyRate").value),other=Number(document.getElementById("otherDeductions").value);
  if(!employee){showToast("Add an employee before calculating payroll.");return;}
  if(!start||!end||end<start||regular<0||overtime<0||rate<0||other<0){showToast("Check dates and enter valid non-negative amounts.");return;}
  const regularPay=regular*rate,overtimePay=overtime*rate*1.5,gross=regularPay+overtimePay,net=gross-other;
  currentCalculation={id:employee.id,name:employee.name,start,end,regular,overtime,rate,regularPay,overtimePay,gross,deductions:other,net};
  document.getElementById("payrollEmpty").classList.add("hidden");document.getElementById("payrollResults").classList.remove("hidden");
  document.getElementById("resultAvatar").textContent=initials(employee.name);document.getElementById("resultName").textContent=employee.name;document.getElementById("resultPeriod").textContent=`${start} to ${end}`;
  document.getElementById("resultRegular").textContent=money(regularPay);document.getElementById("resultOvertime").textContent=money(overtimePay);document.getElementById("resultGross").textContent=money(gross);document.getElementById("resultDeductions").textContent=money(other);document.getElementById("resultNet").textContent=money(net);
  showToast("Payroll estimate calculated.");
});
document.getElementById("savePayroll").addEventListener("click",()=>{
  if(!currentCalculation){showToast("Calculate payroll first.");return;}
  payrollRuns.push({...currentCalculation,savedAt:new Date().toISOString()});saveData();renderHistory();showToast("Calculation saved to pay history.");
});
document.getElementById("printPayslip").addEventListener("click",()=>{if(!currentCalculation){showToast("Calculate payroll first.");return;}window.print();});

function downloadCsv(filename,rows){
  const csv=rows.map(row=>row.map(value=>`"${String(value??"").replace(/"/g,'""')}"`).join(",")).join("\r\n");
  const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);showToast("CSV export downloaded.");
}
document.getElementById("exportEmployees").addEventListener("click",()=>downloadCsv("paydesk-employees.csv",[["Employee ID","Name","Email","Phone","Address","Department","Position","Hire Date","Employment Type","Monthly Salary","Payment Method","Status"],...employees.map(e=>[e.id,e.name,e.email||"",e.phone||"",e.address||"",e.department,e.position,e.hireDate||"",e.employmentType||"",e.salary,e.paymentMethod||"",e.status||"Active"])]));
const reportPayrollExport=document.getElementById("exportReportPayroll");
if(reportPayrollExport)reportPayrollExport.addEventListener("click",()=>downloadCsv("paydesk-payroll-report.csv",[["Employee ID","Employee","Period Start","Period End","Regular Pay","Overtime Pay","Gross Pay","Deductions","Net Pay"],...payrollRuns.map(r=>[r.id,r.name,r.start,r.end,r.regularPay,r.overtimePay,r.gross,r.deductions,r.net])]));
document.getElementById("exportPayroll").addEventListener("click",()=>downloadCsv("paydesk-payroll-history.csv",[["Employee ID","Employee","Period Start","Period End","Regular Pay","Overtime Pay","Gross Pay","Deductions","Net Pay"],...payrollRuns.map(r=>[r.id,r.name,r.start,r.end,r.regularPay,r.overtimePay,r.gross,r.deductions,r.net])]));
const aboutDialog=document.getElementById("aboutDialog");
const aboutButton=document.getElementById("aboutButton");
if(aboutButton) aboutButton.addEventListener("click",()=>aboutDialog.showModal());
document.getElementById("closeAbout").addEventListener("click",()=>aboutDialog.close());

renderEmployees();renderHistory();

/* Payroll Calendar functionality */

(() => {
  const monthTitle = document.getElementById("calendarMonth");
  const calendarDays = document.getElementById("calendarDays");
  const selectedDateTitle = document.getElementById("selectedDateTitle");
  const selectedDateEvents = document.getElementById("selectedDateEvents");
  const addEventButton = document.getElementById("addCalendarEvent");

  // Stop if the calendar HTML has not been added.
  if (!monthTitle || !calendarDays || !selectedDateEvents) return;

  const today = new Date();

  let displayedMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
  );

  let selectedDate = makeDateKey(today);

  const storageKey = "paydeskCalendarEvents";

  function makeDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function loadEvents() {
    try {
      const saved = localStorage.getItem(storageKey);
      const events = saved ? JSON.parse(saved) : {};

      return events && typeof events === "object" &&
        !Array.isArray(events) ? events : {};
    } catch {
      return {};
    }
  }

  let events = loadEvents();

  function saveEvents() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(events));
      return true;
    } catch {
      alert("Unable to save reminders in this browser.");
      return false;
    }
  }

  function renderCalendar() {
    const year = displayedMonth.getFullYear();
    const month = displayedMonth.getMonth();

    monthTitle.textContent = displayedMonth.toLocaleDateString(
      "en-US",
      { month: "long", year: "numeric" }
    );

    calendarDays.replaceChildren();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Fill the calendar with complete weeks.
    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

    for (let i = 0; i < totalCells; i++) {
      const dayNumber = i - firstDay + 1;
      const date = new Date(year, month, dayNumber);
      const dateKey = makeDateKey(date);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "calendar-day";
      button.setAttribute("aria-label",
        date.toLocaleDateString("en-US", {
          month: "long", day: "numeric", year: "numeric"
        })
      );

      if (date.getMonth() !== month) {
        button.classList.add("outside-month");
      }

      if (dateKey === makeDateKey(today)) {
        button.classList.add("is-today");
      }

      if (dateKey === selectedDate) {
        button.classList.add("is-selected");
        button.setAttribute("aria-pressed", "true");
      } else {
        button.setAttribute("aria-pressed", "false");
      }

      const number = document.createElement("span");
      number.className = "calendar-day-number";
      number.textContent = date.getDate();
      button.appendChild(number);

      if (Array.isArray(events[dateKey]) &&
          events[dateKey].length > 0) {
        const marker = document.createElement("span");
        marker.className = "calendar-event-marker";
        marker.setAttribute("aria-hidden", "true");
        button.appendChild(marker);
      }

      button.addEventListener("click", () => {
        selectedDate = dateKey;
        renderCalendar();
        renderSelectedDate();
      });

      calendarDays.appendChild(button);
    }
  }

  function renderSelectedDate() {
    const date = new Date(`${selectedDate}T12:00:00`);

    selectedDateTitle.textContent = date.toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      }
    );

    selectedDateEvents.replaceChildren();

    const dayEvents = Array.isArray(events[selectedDate])
      ? events[selectedDate]
      : [];

    if (dayEvents.length === 0) {
      const empty = document.createElement("div");
      empty.className = "calendar-empty";
      empty.textContent = "No reminders scheduled for this date.";
      selectedDateEvents.appendChild(empty);
      return;
    }

    dayEvents.forEach((event, index) => {
      const card = document.createElement("div");
      card.className = "calendar-event";

      const title = document.createElement("strong");
      title.textContent = event.title;

      const description = document.createElement("p");
      description.textContent = event.description || "Payroll reminder";

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "text-button";
      removeButton.textContent = "Delete reminder";

      removeButton.addEventListener("click", () => {
        if (!confirm("Delete this reminder?")) return;

        events[selectedDate].splice(index, 1);

        if (events[selectedDate].length === 0) {
          delete events[selectedDate];
        }

        if (saveEvents()) {
          renderCalendar(); 
          renderSelectedDate();
        }
      });

      card.append(title, description, removeButton);
      selectedDateEvents.appendChild(card);
    });
  }

  document.getElementById("prevMonth").addEventListener("click", () => {
    displayedMonth.setMonth(displayedMonth.getMonth() - 1);
    renderCalendar();
  });

  document.getElementById("nextMonth").addEventListener("click", () => {
    displayedMonth.setMonth(displayedMonth.getMonth() + 1);
    renderCalendar();
  });

  document.getElementById("todayButton").addEventListener("click", () => {
    displayedMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );
    selectedDate = makeDateKey(today);
    renderCalendar();
    renderSelectedDate();
  });

  addEventButton.addEventListener("click", () => {
    const title = prompt("Enter a reminder title:");

    if (!title || !title.trim()) return;

    const description = prompt(
      "Enter details (optional), such as timesheet review or payday:"
    ) || "";

    if (!Array.isArray(events[selectedDate])) {
      events[selectedDate] = [];
    }

    events[selectedDate].push({
      title: title.trim().slice(0, 100),
      description: description.trim().slice(0, 250)
    });

    if (saveEvents()) {
      renderCalendar();
      renderSelectedDate();
    }
  });

  renderCalendar();
  renderSelectedDate();
})();


/* Workspace settings */
(() => {
  const saveButton = document.getElementById("saveSettings");
  if (!saveButton) return;

  const workspaceName = document.getElementById("workspaceName");
  const adminName = document.getElementById("adminName");
  const currencySetting = document.getElementById("currencySetting");
  const payPeriodSetting = document.getElementById("payPeriodSetting");
  const message = document.getElementById("settingsMessage");
  const storageKey = "paydeskSettings";

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      if (saved.workspaceName) workspaceName.value = saved.workspaceName;
      if (saved.adminName) adminName.value = saved.adminName;
      if (saved.currency && [...currencySetting.options].some(option => option.value === saved.currency)) currencySetting.value = saved.currency;
      if (saved.payPeriod && [...payPeriodSetting.options].some(option => option.value === saved.payPeriod)) payPeriodSetting.value = saved.payPeriod;
    } catch {
      // Keep the defaults if browser storage contains invalid data.
    }
    applyWorkspaceLabels();
  }

  function applyWorkspaceLabels() {
    const name = workspaceName.value.trim() || "PayDesk";
    const admin = adminName.value.trim() || "Admin";
    const brand = document.querySelector(".brand span:last-child");
    const greetingName = document.getElementById("greetingName");
    const avatar = document.querySelector(".topbar-right .avatar");
    if (brand) brand.textContent = name;
    if (greetingName) greetingName.textContent = admin;
    if (avatar) avatar.textContent = admin.split(/\s+/).filter(Boolean).slice(0, 1).map(word => word[0].toUpperCase()).join("") || "A";
    document.title = `${name} | Payroll & People Operations`;
  }

  saveButton.addEventListener("click", () => {
    const settings = {
      workspaceName: workspaceName.value.trim() || "PayDesk",
      adminName: adminName.value.trim() || "Admin",
      currency: currencySetting.value,
      payPeriod: payPeriodSetting.value
    };
    try {
      localStorage.setItem(storageKey, JSON.stringify(settings));
      applyWorkspaceLabels();
      renderEmployees();
      renderHistory();
      if (currentCalculation) {
        document.getElementById("resultRegular").textContent = money(currentCalculation.regularPay);
        document.getElementById("resultOvertime").textContent = money(currentCalculation.overtimePay);
        document.getElementById("resultGross").textContent = money(currentCalculation.gross);
        document.getElementById("resultDeductions").textContent = money(currentCalculation.deductions);
        document.getElementById("resultNet").textContent = money(currentCalculation.net);
      }
      message.textContent = "Preferences saved successfully.";
      if (typeof showToast === "function") showToast("Workspace preferences saved.");
    } catch {
      message.textContent = "Unable to save preferences in this browser.";
    }
  });

  loadSettings();
})();
