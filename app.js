const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Format dates for payroll and calendar displays.
function formatDate(value, options = { month: "short", day: "numeric", year: "numeric" }) {
  if (!value) return "—";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("en-US", options);
}

// Existing payroll functionality.
function initializePayroll() {
  const calculateButton = document.querySelector("#calculate-payroll");
  if (!calculateButton) return;

  const fields = {
    start: document.querySelector("#period-start"),
    end: document.querySelector("#period-end"),
    regularHours: document.querySelector("#regular-hours"),
    overtimeHours: document.querySelector("#overtime-hours"),
    hourlyRate: document.querySelector("#hourly-rate"),
    deductions: document.querySelector("#deductions"),
    employee: document.querySelector("#employee"),
  };

  const today = new Date();
  const currentDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
  fields.start.value = currentDate;
  fields.end.value = currentDate;

  const output = (id) => document.querySelector(`#${id}`);
  let latest = null;

  function calculate() {for (const field of Object.values(fields)) {
    if (!field.reportValidity()) {
        return;
    }
}
    const [name] = fields.employee.value.split("|");
    const regularPay = Number(fields.regularHours.value) * Number(fields.hourlyRate.value);
    const overtimePay = Number(fields.overtimeHours.value) * Number(fields.hourlyRate.value) * 1.5;
    const gross = regularPay + overtimePay;
    const deductions = Number(fields.deductions.value);
    const net = gross - deductions;
    const period = `${formatDate(fields.start.value)} – ${formatDate(fields.end.value)}`;

    latest = {
      name,
      start: fields.start.value,
      end: fields.end.value,
      gross,
      deductions,
      net,
    };

    output("summary-employee").textContent = name;
    output("employee-initials").textContent = name
      .split(/\s+/)
      .map((part) => part[0])
      .join("");

    output("summary-period").textContent = period;
    output("regular-pay").textContent = money.format(regularPay);
    output("overtime-pay").textContent = money.format(overtimePay);
    output("gross-pay").textContent = money.format(gross);
    output("deduction-total").textContent = money.format(deductions);
    output("net-pay").textContent = money.format(net);

    output("history-employee").textContent = name;
    output("history-period").textContent =
      `${formatDate(fields.start.value)}–${formatDate(fields.end.value)}`;
    output("history-gross").textContent = money.format(gross);
    output("history-deductions").textContent = money.format(deductions);
    output("history-net").textContent = money.format(net);
    output("payroll-status").textContent = "Payroll estimate updated.";
  }

  calculateButton.addEventListener("click", calculate);

  document.querySelector("#print-payslip").addEventListener("click", () => {
    window.print();
  });

  document.querySelector("#export-csv").addEventListener("click", () => {
    if (!latest) calculate();
    if (!latest) return;

    const csvCell = (value) => `"${String(value).replaceAll('"', '""')}"`;

    const rows = [
      ["Employee", "Pay period", "Gross pay", "Deductions", "Net pay"],
      [
        latest.name,
        `${formatDate(latest.start)}–${formatDate(latest.end)}`,
        latest.gross.toFixed(2),
        latest.deductions.toFixed(2),
        latest.net.toFixed(2),
      ],
    ];

    const blob = new Blob(
      [rows.map((row) => row.map(csvCell).join(",")).join("\r\n")],
      { type: "text/csv;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "payroll-history.csv";
    link.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

// Calendar and employee shift scheduling.
function initializeCalendar() {
  const grid = document.querySelector("#calendar-grid");
  if (!grid) return;

  const monthHeading = document.querySelector("#calendar-month");
  const currentMonthLabel = document.querySelector("#payday-month");
  const paydayDate = document.querySelector("#payday-date");
  const paydayDay = document.querySelector("#payday-day");
  const payrollEstimate = document.querySelector("#payroll-estimate");

  const eventForm = document.querySelector("#event-form");
  const eventToggle = document.querySelector("#toggle-event-form");
  const editEventButton = document.querySelector("#edit-event");
  const deleteEventButton = document.querySelector("#delete-event");
  const selectedDateLabel = document.querySelector("#selected-date-label");
  const selectedDateEvents = document.querySelector("#selected-date-events");
  const selectedDateShifts = document.querySelector("#selected-date-shifts");

  const shiftForm = document.querySelector("#shift-form");
  const shiftToggle = document.querySelector("#toggle-shift-form");

  const monthFormatter = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  });

  const today = new Date();
  let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedDate = null;
  let selectedEventId = null;
  document.querySelector("#event-date").value = isoDate(today);
  document.querySelector("#shift-date").value = isoDate(today);

  // Browser storage keys for the classroom demonstration.
  const SHIFTS_KEY = "paydesk_employee_shifts";
  const EVENTS_KEY = "paydesk_payroll_events";

  function loadSavedData(key, fallback) {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : fallback;
    } catch (error) {
      console.warn(`Unable to load ${key}:`, error);
      return fallback;
    }
  }

  function createEventId() {
    return `event-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  }

  function normalizeEvents(value) {
    const storedEvents = Array.isArray(value)
      ? value
      : typeof value === "string"
        ? [{ title: value }]
        : [];

    return storedEvents
      .filter((event) => event && typeof event.title === "string")
      .map((event) => ({
        id: typeof event.id === "string" && event.id
          ? event.id
          : createEventId(),
        title: event.title,
      }));
  }

  let employeeShifts = loadSavedData(SHIFTS_KEY, []);
  let savedEvents = loadSavedData(EVENTS_KEY, {});
  if (!Array.isArray(employeeShifts)) employeeShifts = [];
  if (!savedEvents || typeof savedEvents !== "object" || Array.isArray(savedEvents)) {
    savedEvents = {};
  }

  const defaultMonths = new Set(
    Array.isArray(savedEvents.__defaultMonths)
      ? savedEvents.__defaultMonths.filter(
          (month) => typeof month === "string" && /^\d{4}-\d{2}$/.test(month)
        )
      : []
  );
  const customEvents = new Map(
    Object.entries(savedEvents).filter(
      ([date]) => validDate(date)
    ).map(([date, events]) => [date, normalizeEvents(events)])
      .filter(([, events]) => events.length > 0)
  );
  let editingEventId = null;
  let editingEventDate = null;

  // GOOGLE CALENDAR API INTEGRATION
  // Replace this placeholder with your restricted Google Cloud API key.
  const GOOGLE_CALENDAR_API_KEY = "AIzaSyCO0UPNnZtQItclgXeDeovmeol_qYHLFJQ";

  // Public U.S. holidays calendar.
  const HOLIDAY_CALENDAR_ID = "en.usa#holiday@group.v.calendar.google.com";

  const holidayCache = new Map();
  const holidayRequests = new Set();

  // Retrieve public holidays from Google Calendar.
  async function loadHolidays(year, month) {
if (!GOOGLE_CALENDAR_API_KEY) {
    return;
}
    const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;

    if (holidayCache.has(monthKey) || holidayRequests.has(monthKey)) {
      return;
    }

    holidayRequests.add(monthKey);

    const first = new Date(Date.UTC(year, month, 1));
    const afterLast = new Date(Date.UTC(year, month + 1, 1));

    const params = new URLSearchParams({
      key: GOOGLE_CALENDAR_API_KEY,
      timeMin: first.toISOString(),
      timeMax: afterLast.toISOString(),
      singleEvents: "true",
      maxResults: "250",
      fields: "items(summary,start),nextPageToken",
    });

    const url =
      `https://www.googleapis.com/calendar/v3/calendars/` +
      `${encodeURIComponent(HOLIDAY_CALENDAR_ID)}/events?${params}`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
    const errorDetails = await response.json();
    console.error("Google API details:", errorDetails);
    throw new Error(`Google Calendar API returned ${response.status}`);
}

const data = await response.json();
const holidays = new Map();

      for (const item of data.items || []) {
        const date = item.start?.date || item.start?.dateTime?.slice(0, 10);

        if (date && item.summary) {
          const names = holidays.get(date) || [];
          names.push(item.summary);
          holidays.set(date, names);
        }
      }

      holidayCache.set(monthKey, holidays);

      if (
        visibleMonth.getFullYear() === year &&
        visibleMonth.getMonth() === month
      ) {
        render();
      }
    } catch (error) {
      console.error("Unable to load public holidays:", error);
    } finally {
      holidayRequests.delete(monthKey);
    }
  }

  function saveData(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error("Unable to save calendar data:", error);
      alert("Your browser could not save the information.");
      return false;
    }
  }

  function isoDate(date) {
    return (
      `${date.getFullYear()}-` +
      `${String(date.getMonth() + 1).padStart(2, "0")}-` +
      `${String(date.getDate()).padStart(2, "0")}`
    );
  }

  // Reject impossible dates, such as February 30.
  function validDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

    const date = new Date(`${value}T00:00:00`);

    return (
      !Number.isNaN(date.getTime()) &&
      isoDate(date) === value
    );
  }

  function saveCalendarEvents(events = customEvents, months = defaultMonths) {
    const storedEvents = Object.fromEntries(events);
    storedEvents.__defaultMonths = Array.from(months);
    return saveData(EVENTS_KEY, storedEvents);
  }

  function seedDefaultEventsForMonth(year, month) {
    const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;

    if (defaultMonths.has(monthKey)) return;

    const updatedEvents = new Map(customEvents);
    const monthDefaults = [
      [1, "Pay period begins"],
      [14, "Timesheets due"],
      [15, "Payday"],
    ];

    for (const [day, title] of monthDefaults) {
      const dateKey = isoDate(new Date(year, month, day));
      const eventId = `default-${dateKey}`;
      const events = updatedEvents.get(dateKey) || [];

      if (!events.some((calendarEvent) => calendarEvent.id === eventId)) {
        updatedEvents.set(dateKey, [...events, { id: eventId, title }]);
      }
    }

    const updatedMonths = new Set(defaultMonths);
    updatedMonths.add(monthKey);

    if (!saveCalendarEvents(updatedEvents, updatedMonths)) return;

    customEvents.clear();
    for (const [date, title] of updatedEvents) {
      customEvents.set(date, title);
    }

    defaultMonths.add(monthKey);
  }

  function updateEventControls() {
    const dateEvents = selectedDate
      ? customEvents.get(isoDate(selectedDate)) || []
      : [];

    if (!dateEvents.some((calendarEvent) => calendarEvent.id === selectedEventId)) {
      selectedEventId = dateEvents.length === 1 ? dateEvents[0].id : null;
    }

    const hasSelectedEvent = dateEvents.some(
      (calendarEvent) => calendarEvent.id === selectedEventId
    );
    editEventButton.disabled = !hasSelectedEvent;
    deleteEventButton.disabled = !hasSelectedEvent;
  }

  function getNextPayrollDate() {
    const now = new Date();
    const todayKey = isoDate(now);

    for (let monthOffset = 0; monthOffset < 120; monthOffset += 1) {
      const monthDate = new Date(
        now.getFullYear(),
        now.getMonth() + monthOffset,
        1
      );
      const monthKey =
        `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, "0")}`;
      const payrollDates = [];

      if (!defaultMonths.has(monthKey)) {
        const defaultPayday = isoDate(
          new Date(monthDate.getFullYear(), monthDate.getMonth(), 15)
        );
        if (defaultPayday >= todayKey) payrollDates.push(defaultPayday);
      }

      for (const [date, events] of customEvents) {
        if (
          date.startsWith(monthKey) &&
          date >= todayKey &&
          events.some((calendarEvent) => calendarEvent.title === "Payday")
        ) {
          payrollDates.push(date);
        }
      }

      if (payrollDates.length > 0) {
        payrollDates.sort();
        return new Date(`${payrollDates[0]}T00:00:00`);
      }
    }

    return null;
  }

  function updateUpcomingPayrollDate() {
    const nextPayrollDate = getNextPayrollDate();

    if (!nextPayrollDate) {
      currentMonthLabel.textContent = "—";
      paydayDay.textContent = "—";
      paydayDate.textContent = "No upcoming payday scheduled.";
      return;
    }

    currentMonthLabel.textContent = nextPayrollDate
      .toLocaleDateString("en-US", { month: "short" })
      .toUpperCase();
    paydayDay.textContent = String(nextPayrollDate.getDate());
    paydayDate.textContent = nextPayrollDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  async function loadPayrollEstimate() {
    try {
      const response = await fetch("/api/payroll/estimate");
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to load payroll estimate.");
      }

      const employeeCount = Number(result.employee_count);
      const estimatedAmount = Number(result.estimated_amount);

      if (
        !Number.isSafeInteger(employeeCount) ||
        employeeCount < 0 ||
        !Number.isFinite(estimatedAmount) ||
        estimatedAmount < 0
      ) {
        throw new Error("The payroll estimate response was invalid.");
      }

      payrollEstimate.textContent = employeeCount === 0
        ? "No saved payroll records."
        : `${employeeCount} employee${employeeCount === 1 ? "" : "s"} · ` +
          `Estimated ${money.format(estimatedAmount)}`;
    } catch (error) {
      console.error("Unable to load payroll estimate:", error);
      payrollEstimate.textContent = "Payroll estimate unavailable.";
    }
  }

  function renderSelectedDateDetails() {
    selectedDateEvents.replaceChildren();
    selectedDateShifts.replaceChildren();

    if (!selectedDate) {
      selectedDateLabel.textContent =
        "Select a date to view its events and shifts.";
      return;
    }

    const dateKey = isoDate(selectedDate);
    selectedDateLabel.textContent = selectedDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const dayEvents = customEvents.get(dateKey) || [];

    if (dayEvents.length === 0) {
      const emptyEvents = document.createElement("p");
      emptyEvents.className = "calendar-empty";
      emptyEvents.textContent = "No payroll events.";
      selectedDateEvents.append(emptyEvents);
    } else {
      dayEvents.forEach((calendarEvent) => {
        const eventButton = document.createElement("button");
        eventButton.type = "button";
        eventButton.className =
          `calendar-event-select${calendarEvent.id === selectedEventId ? " selected" : ""}`;
        eventButton.textContent = calendarEvent.title;
        eventButton.setAttribute(
          "aria-pressed",
          String(calendarEvent.id === selectedEventId)
        );
        eventButton.addEventListener("click", () => {
          selectedEventId = calendarEvent.id;
          updateEventControls();
          renderSelectedDateDetails();
        });
        selectedDateEvents.append(eventButton);
      });
    }

    const dayShifts = getShiftsForDate(dateKey);

    if (dayShifts.length === 0) {
      const emptyShifts = document.createElement("p");
      emptyShifts.className = "calendar-empty";
      emptyShifts.textContent = "No employee shifts.";
      selectedDateShifts.append(emptyShifts);
    } else {
      dayShifts.forEach((shift) => {
        const shiftCard = document.createElement("div");
        shiftCard.className = "calendar-event";

        const shiftTitle = document.createElement("strong");
        shiftTitle.textContent = `Employee ${shift.employeeId}`;

        const shiftTimes = document.createElement("p");
        shiftTimes.textContent =
          `${shift.start}–${shift.end} · ${shift.status}`;

        shiftCard.append(shiftTitle, shiftTimes);
        selectedDateShifts.append(shiftCard);
      });
    }
  }

  function getShiftsForDate(date) {
    return employeeShifts
      .filter((shift) => shift.date === date && shift.status !== "Cancelled")
      .sort((a, b) => a.start.localeCompare(b.start));
  }

  // Check whether the employee already has an overlapping shift.

  function hasShiftConflict(employeeId, date, start, end, editingId = "") {
    return employeeShifts.some((shift) => {
      return (
        String(shift.id) !== editingId &&
        shift.employeeId === employeeId &&
        shift.date === date &&
        shift.status !== "Cancelled" &&
        start < shift.end &&
        end > shift.start
     );
   });
  }

  function render() {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;

    seedDefaultEventsForMonth(year, month);

    const holidays = holidayCache.get(monthKey);

    // Load holidays when the calendar month changes.
    void loadHolidays(year, month);

    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    const firstCell = new Date(year, month, 1 - firstWeekday);

    monthHeading.textContent = monthFormatter.format(visibleMonth);

    updateUpcomingPayrollDate();
    updateEventControls();
    renderSelectedDateDetails();

    grid.replaceChildren();

    for (let index = 0; index < cellCount; index += 1) {
      const date = new Date(
        firstCell.getFullYear(),
        firstCell.getMonth(),
        firstCell.getDate() + index
      );

      const inMonth = date.getMonth() === month;
      const key = isoDate(date);

      const dayButton = document.createElement("button");
      dayButton.type = "button";

      dayButton.className =
        `calendar-day${inMonth ? "" : " muted"}` +
        `${inMonth && selectedDate && key === isoDate(selectedDate) ? " is-selected" : ""}`;

      dayButton.setAttribute("role", "gridcell");

      dayButton.setAttribute(
        "aria-label",
        date.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      );

      const dayNumber = document.createElement("span");
      dayNumber.textContent = String(date.getDate());
      dayButton.append(dayNumber);

      // Display payroll events, including defaults not yet saved to storage.
      let dayEvents = [...(customEvents.get(key) || [])];

      if (inMonth && !defaultMonths.has(monthKey)) {
        const defaults = new Map([
          [1, "Pay period begins"],
          [14, "Timesheets due"],
          [15, "Payday"],
        ]);
        const defaultTitle = defaults.get(date.getDate());

        if (defaultTitle) {
          const defaultId = `default-${key}`;
          if (!dayEvents.some((calendarEvent) => calendarEvent.id === defaultId)) {
            dayEvents.push({ id: defaultId, title: defaultTitle });
          }
        }
      }

      dayEvents.forEach((calendarEvent) => {
        const label = document.createElement("small");
        if (calendarEvent.title === "Timesheets due") {
          label.className = "warning";
        } else if (calendarEvent.title === "Payday") {
          label.className = "payday";
        }
        label.textContent = calendarEvent.title;
        dayButton.append(label);
      });

      // GOOGLE CALENDAR API: Display U.S. holidays.
      if (inMonth && holidays?.has(key)) {
        for (const holidayName of holidays.get(key)) {
          const holidayLabel = document.createElement("small");

          holidayLabel.className = "calendar-holiday";
          holidayLabel.textContent = `Holiday: ${holidayName}`;

          dayButton.append(holidayLabel);
        }
      }

      // Display saved employee shifts beneath payroll events.
      if (inMonth) {
        const dayShifts = getShiftsForDate(key);

        dayShifts.forEach((shift) => {
          const shiftLabel = document.createElement("small");

          shiftLabel.className = "employee-shift";
          shiftLabel.textContent =
            `Emp ${shift.employeeId}: ${shift.start}–${shift.end}`;

          dayButton.append(shiftLabel);
        });

        dayButton.addEventListener("click", () => {
          selectedDate = date;
          selectedEventId = null;
          render();
        });
      } else {
        dayButton.disabled = true;
      }

      grid.append(dayButton);
    }
  }

  // Existing calendar navigation.
  document.querySelector("#previous-month").addEventListener("click", () => {
    visibleMonth = new Date(
      visibleMonth.getFullYear(),
      visibleMonth.getMonth() - 1,
      1
    );

    render();
  });

  document.querySelector("#next-month").addEventListener("click", () => {
    visibleMonth = new Date(
      visibleMonth.getFullYear(),
      visibleMonth.getMonth() + 1,
      1
    );

    render();
  });

  document.querySelector("#today").addEventListener("click", () => {
    const currentDate = new Date();

    visibleMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1
    );

    selectedDate = currentDate;
    selectedEventId = null;
    render();
  });

  // Existing payroll event form.
  eventToggle.addEventListener("click", () => {
    if (eventForm.hidden) {
      eventForm.reset();
      editingEventId = null;
      editingEventDate = null;
      document.querySelector("#event-date").value = isoDate(new Date());
      eventForm.hidden = false;
      eventToggle.textContent = "Close event form";
      const saveButton = eventForm.querySelector('button[type="submit"]');
      saveButton.textContent = "Save event";
      document.querySelector("#event-title").focus();
    } else {
      closeEventForm();
    }

    eventToggle.setAttribute("aria-expanded", String(!eventForm.hidden));
  });

  editEventButton.addEventListener("click", () => {
    if (!selectedDate) return;

    const dateKey = isoDate(selectedDate);
    const calendarEvent = (customEvents.get(dateKey) || []).find(
      (item) => item.id === selectedEventId
    );

    if (!calendarEvent) return;

    eventForm.reset();
    editingEventId = calendarEvent.id;
    editingEventDate = dateKey;
    document.querySelector("#event-title").value = calendarEvent.title;
    document.querySelector("#event-date").value = dateKey;
    eventForm.querySelector('button[type="submit"]').textContent =
      "Save changes";
    eventForm.hidden = false;
    eventToggle.textContent = "Close event form";
    eventToggle.setAttribute("aria-expanded", "true");
    document.querySelector("#event-title").focus();
  });

  function closeEventForm() {
    eventForm.hidden = true;
    editingEventId = null;
    editingEventDate = null;
    eventForm.reset();
    eventForm.querySelector('button[type="submit"]').textContent =
      "Save event";
    eventToggle.textContent = "+ Add payroll event";
    eventToggle.setAttribute("aria-expanded", "false");
  }

  deleteEventButton.addEventListener("click", () => {
    if (!selectedDate || !selectedEventId) return;

    const dateKey = isoDate(selectedDate);
    const dayEvents = customEvents.get(dateKey) || [];
    const calendarEvent = dayEvents.find(
      (item) => item.id === selectedEventId
    );

    if (!calendarEvent) return;
    const dateLabel = selectedDate.toLocaleDateString("en-US");

    if (!window.confirm(`Delete "${calendarEvent.title}" on ${dateLabel}?`)) return;

    const updatedEvents = new Map(customEvents);
    const remainingEvents = dayEvents.filter(
      (item) => item.id !== selectedEventId
    );
    if (remainingEvents.length > 0) {
      updatedEvents.set(dateKey, remainingEvents);
    } else {
      updatedEvents.delete(dateKey);
    }

    if (!saveCalendarEvents(updatedEvents)) return;

    customEvents.clear();
    for (const [date, events] of updatedEvents) {
      customEvents.set(date, events);
    }

    if (editingEventId === selectedEventId) {
      closeEventForm();
    }

    selectedEventId =
      remainingEvents.length === 1 ? remainingEvents[0].id : null;
    render();
  });

  eventForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.querySelector("#event-title").value.trim();
    const dateValue = document.querySelector("#event-date").value;

    if (!title || !validDate(dateValue)) {
      alert("Please enter a valid payroll event.");
      return;
    }

    const eventDate = new Date(`${dateValue}T00:00:00`);
    seedDefaultEventsForMonth(
      eventDate.getFullYear(),
      eventDate.getMonth()
    );

    const updatedEvents = new Map(customEvents);
    const eventId = editingEventId || createEventId();

    if (editingEventId && editingEventDate) {
      const sourceEvents = updatedEvents.get(editingEventDate) || [];
      const remainingSourceEvents = sourceEvents.filter(
        (calendarEvent) => calendarEvent.id !== editingEventId
      );

      if (remainingSourceEvents.length > 0) {
        updatedEvents.set(editingEventDate, remainingSourceEvents);
      } else {
        updatedEvents.delete(editingEventDate);
      }
    }

    const destinationEvents = updatedEvents.get(dateValue) || [];
    updatedEvents.set(dateValue, [
      ...destinationEvents,
      { id: eventId, title },
    ]);

    if (!saveCalendarEvents(updatedEvents)) return;

    customEvents.clear();
    for (const [date, eventTitle] of updatedEvents) {
      customEvents.set(date, eventTitle);
    }

    const highlightSavedDate = selectedDate !== null;
    visibleMonth = new Date(
      eventDate.getFullYear(),
      eventDate.getMonth(),
      1
    );

    if (highlightSavedDate) {
      selectedDate = eventDate;
      selectedEventId = eventId;
    }

    eventForm.reset();
    document.querySelector("#event-date").value = dateValue;
    eventForm.querySelector('button[type="submit"]').textContent =
      "Save event";
    editingEventId = null;
    editingEventDate = null;

    eventForm.hidden = true;
    eventToggle.textContent = "+ Add payroll event";
    eventToggle.setAttribute("aria-expanded", "false");

    render();
  });

  // Employee shift scheduling.
  if (shiftForm && shiftToggle) {

    // Fill the form when an existing shift is selected
    const editShiftSelect =
      document.getElementById('edit-shift-id');

    editShiftSelect.addEventListener('change', () => {
      const selectedId = editShiftSelect.value;

      // Find the selected shift from MySQL data
      const selectedShift = employeeShifts.find(
        shift => String(shift.id) === selectedId
      );

      const employeeInput =
        document.getElementById('shift-employee');

      // Reset the form when creating a new shift
      if (!selectedShift) {
        shiftForm.reset();
        employeeInput.readOnly = false;
        document.querySelector("#shift-date").value = isoDate(new Date());
        return;
      }

      // Fill the form with existing shift information
      employeeInput.value = selectedShift.employeeId;
      employeeInput.readOnly = true;

      document.getElementById('shift-date').value =
        selectedShift.date;

      document.getElementById('shift-start').value =
        selectedShift.start;

      document.getElementById('shift-end').value =
        selectedShift.end;

      document.getElementById('shift-status').value =
        selectedShift.status;

      console.log('Existing shift loaded for editing!');
    });

    // calendar.html already handles opening and closing the form.

    shiftForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const employeeId = document
        .querySelector("#shift-employee")
        .value.trim();

      const shiftDate = document.querySelector("#shift-date").value;
      const startTime = document.querySelector("#shift-start").value;
      const endTime = document.querySelector("#shift-end").value;
      const shiftStatus = document.querySelector("#shift-status").value;

      if (!/^[1-9]\d*$/.test(employeeId)) {
        alert("Enter a valid positive employee ID.");
        return;
      }

      if (!validDate(shiftDate)) {
        alert("Enter a valid shift date.");
        return;
      }

      if (!startTime || !endTime) {
        alert("Enter both the start and end times.");
        return;
      }

      // This demonstration supports same-day shifts only.
      if (endTime <= startTime) {
        alert("End time must be later than start time.");
        return;
      }

      if (
        shiftStatus !== "Cancelled" &&
        hasShiftConflict(employeeId, shiftDate, startTime, endTime, document.getElementById("edit-shift-id").value)
      ) {
        alert(
          "Scheduling conflict: this employee already has a shift during that time."
        );
        return;
      }

const editingId = document.getElementById('edit-shift-id').value;
// For now, create scheduled shifts only.
if (!editingId && shiftStatus !== "Scheduled") {
    alert("Please select Scheduled for new shifts.");
    return;
}

try {
    // Save the shift to MySQL through the backend
    const response = await fetch(editingId ? `/api/shifts/${editingId}` : '/api/shifts', {
        method: editingId ? 'PUT' : 'POST',
        headers: {
            'Content-Type': 'application/json'
        },

      body: JSON.stringify({
        employee_id: Number(employeeId),
        shift_start: `${shiftDate} ${startTime}:00`,
       shift_end: `${shiftDate} ${endTime}:00`,

     // Preserve break minutes when editing
       break_minutes: editingId
          ? (employeeShifts.find(
             shift => String(shift.id) === editingId
            )?.breakMinutes ?? 0)
          : 0,

     // Convert the status for MySQL
      shift_status: shiftStatus === "Cancelled"
          ? "Canceled"
          : shiftStatus
})
});

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.error || 'Unable to save shift'
        );
    }

    // Reload saved shifts from MySQL
    await loadShiftsFromDatabase();

} catch (error) {
    console.error('Error saving shift:', error);
    alert(error.message);
    return;
}


      const savedDate = new Date(`${shiftDate}T00:00:00`);

      visibleMonth = new Date(
        savedDate.getFullYear(),
        savedDate.getMonth(),
        1
      );

      selectedDate = savedDate;

      shiftForm.reset();
      shiftForm.hidden = true;
      shiftToggle.setAttribute("aria-expanded", "false");

      render();

      alert("Employee shift saved successfully!");
    });
  }

  // Retrieve employee shifts from MySQL
  async function loadShiftsFromDatabase() {
    try {
      const response = await fetch('/api/shifts');

      if (!response.ok) {
        throw new Error('Unable to load shifts');
      }

      const shifts = await response.json();

      employeeShifts = shifts.map(shift => ({
        id: shift.shift_id,
        employeeId: String(shift.employee_id),
        date: shift.shift_start.slice(0, 10),
        start: shift.shift_start.slice(11, 16),
        end: shift.shift_end.slice(11, 16),
        breakMinutes: shift.break_minutes,
        status: shift.shift_status === 'Canceled'
          ? 'Cancelled'
          : shift.shift_status
      }));

      // Populate the Edit Existing Shift dropdown
      const editShiftSelect =
        document.getElementById('edit-shift-id');

      if (editShiftSelect) {
        // Start with the option to create a shift
        editShiftSelect.replaceChildren(
          new Option('Create a New Shift', '')
        );

        // Add existing shifts from MySQL
        shifts.forEach(shift => {
          const employeeName =
            `${shift.first_name} ${shift.last_name}`;

          const shiftDate =
            shift.shift_start.slice(0, 10);

          const option = new Option(
            `${employeeName} - ${shiftDate}`,
            String(shift.shift_id)
          );

          editShiftSelect.add(option);
        });
      }

      console.log('Employee shifts loaded from MySQL!');
      render();

    } catch (error) {
      console.error('Unable to load MySQL shifts:', error);
    }
  }

  render();
  void loadPayrollEstimate();
  loadShiftsFromDatabase();
}

initializePayroll();
initializeCalendar();
