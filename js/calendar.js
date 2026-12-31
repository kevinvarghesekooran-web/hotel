/* =========================================================
   Aurelia Haven v2 - Visual Availability Mini-Calendar
   ========================================================= */
let calYear = 2027;
let calMonth = 0; // January 2027 (0-indexed)

function renderAvailabilityCalendar(roomId, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  let cells = ['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => `<div class="cal-dow">${d}</div>`).join('');
  for (let i = 0; i < firstDay; i++) cells += `<div class="cal-day empty"></div>`;

  for (let day = 1; day <= daysInMonth; day++) {
    const iso = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const booked = isDateBooked(roomId, iso);
    cells += `<div class="cal-day ${booked ? 'booked' : ''}" title="${iso} - ${booked ? 'Booked' : 'Available'}">${day}</div>`;
  }

  container.innerHTML = `
    <div class="cal-box">
      <div class="cal-header">
        <button type="button" class="btn btn-outline btn-sm" onclick="shiftCalendar(-1, '${roomId}', '${containerId}')">&lsaquo;</button>
        <span>${monthNames[calMonth]} ${calYear}</span>
        <button type="button" class="btn btn-outline btn-sm" onclick="shiftCalendar(1, '${roomId}', '${containerId}')">&rsaquo;</button>
      </div>
      <div class="cal-grid">${cells}</div>
      <div class="cal-legend">
        <span><strong style="color:var(--success);">■</strong> Available</span>
        <span><strong style="color:var(--danger);">■</strong> Booked</span>
      </div>
    </div>
  `;
}

function shiftCalendar(delta, roomId, containerId) {
  calMonth += delta;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  if (calMonth > 11) { calMonth = 0; calYear++; }
  renderAvailabilityCalendar(roomId, containerId);
}
