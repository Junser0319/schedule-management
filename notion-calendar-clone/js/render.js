// js/render.js

function renderSidebar() {
  // Render Absentees
  const absentList = document.getElementById("absent-list");
  absentList.innerHTML = absentees
    .map(
      (person) => `
        <div class="absent-card">
            <span class="absent-name">${person.name}</span>
            <span class="absent-status ${person.statusClass}">${person.status}</span>
        </div>
    `,
    )
    .join("");

  // Render Today's Schedule
  const todayList = document.getElementById("today-schedule");
  todayList.innerHTML = todaySchedule
    .map(
      (item) => `
        <div class="today-item">
            <div class="timeline-dot" style="background-color: ${item.dotColor}"></div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <span class="timeline-time">${item.time}</span>
                    <span class="timeline-tag ${item.tagClass}">${item.tag}</span>
                </div>
                <div class="timeline-title">${item.title}</div>
            </div>
        </div>
    `,
    )
    .join("");

  // Render Legends
  const renderLegend = (containerId, data) => {
    const container = document.getElementById(containerId);
    container.innerHTML = data
      .map(
        (item) => `
            <div class="legend-item">
                <div class="legend-dot" style="background-color: ${item.dotColor}"></div>
                <span class="legend-label">${item.label}</span>
            </div>
        `,
      )
      .join("");
  };

  renderLegend("status-legend", legendsList.status);
  renderLegend("work-legend", legendsList.work);
}

function renderCalendar() {
  const timeColumn = document.getElementById("time-column");
  const daysWrapper = document.getElementById("days-wrapper");

  // Render Time Column (8:00 to 17:00)
  let timeHTML = '<div class="grid-cell time-header"></div>'; // Empty top-left corner
  for (let i = SHIFT_START_HOUR; i < SHIFT_END_HOUR; i++) {
    const timeString = `${i.toString().padStart(2, "0")}:00`;
    timeHTML += `
            <div class="grid-cell time-label">
                <span>${timeString}</span>
            </div>
        `;
  }
  timeColumn.innerHTML = timeHTML;

  // Render Day Columns
  let daysHTML = "";
  weekDays.forEach((dayObj, index) => {
    const isTodayClass = dayObj.isToday ? "is-today" : "";

    let colHTML = `
            <div class="day-column" data-index="${index}">
                <div class="grid-cell day-header ${isTodayClass}">
                    <span class="day-name">${dayObj.day}</span>
                    <span class="day-date">${dayObj.date}</span>
                </div>
        `;

    // Add grid background cells for the column (visual only)
    for (let i = SHIFT_START_HOUR; i < SHIFT_END_HOUR; i++) {
      colHTML += `<div class="grid-cell day-slot"></div>`;
    }

    // Add events for this column
    const columnEvents = weekEvents.filter((ev) => ev.dateIndex === index);
    let eventsHTML = "";
    columnEvents.forEach((ev) => {
      eventsHTML += createEventHTML(ev);
    });

    colHTML += eventsHTML;
    colHTML += `</div>`;
    daysHTML += colHTML;
  });

  daysWrapper.innerHTML = daysHTML;
}

function createEventHTML(eventObj) {
  const [startH, startM] = eventObj.startTime.split(":").map(Number);
  const [endH, endM] = eventObj.endTime.split(":").map(Number);

  // Calculate pixels
  const startOffsetMinutes = (startH - SHIFT_START_HOUR) * 60 + startM;
  const durationMinutes = endH * 60 + endM - (startH * 60 + startM);

  // Position (top-offset for header row is added via CSS var --header-height-cal)
  const topPx = (startOffsetMinutes / 60) * HOUR_HEIGHT;
  const heightPx = (durationMinutes / 60) * HOUR_HEIGHT;

  return `
        <div class="calendar-event ${eventObj.styleClass}" 
             style="top: calc(${topPx}px + 70px); height: ${heightPx}px;">
            <div class="event-time">${eventObj.startTime} - ${eventObj.endTime}</div>
            <div class="event-title">${eventObj.title}</div>
        </div>
    `;
}
