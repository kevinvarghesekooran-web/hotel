/* =========================================================
   Aurelia Haven v6 - Time-Aware Conflict & Date Validation
   ========================================================= */
function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function toTimestamp(dateStr, timeStr = '14:00') {
  return new Date(`${dateStr}T${timeStr}:00`).getTime();
}

function calcNights(checkInDate, checkOutDate) {
  const diff = (new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24);
  return diff > 0 ? Math.round(diff) : 0;
}

function checkBookingConflict(roomId, inDate, inTime, outDate, outTime) {
  const todayISO = getTodayISO();
  if (inDate < todayISO) {
    return { conflict: true, reason: `Check-in date cannot be earlier than today (${todayISO}).` };
  }
  if (outDate < inDate) {
    return { conflict: true, reason: 'Check-out date cannot be before the check-in date.' };
  }

  const bufferMs = TURNOVER_BUFFER_HOURS * 60 * 60 * 1000;
  const reqStart = toTimestamp(inDate, inTime || '14:00');
  const reqEnd = toTimestamp(outDate, outTime || '11:00');

  if (reqEnd <= reqStart) {
    return { conflict: true, reason: 'Check-out date/time must be after check-in date/time.' };
  }

  const bookings = BookingService.getBookings().filter(b => b.roomId === roomId && b.status === 'confirmed');
  for (const b of bookings) {
    const bStart = toTimestamp(b.checkInDate, b.checkInTime || '14:00');
    const bEnd = toTimestamp(b.checkOutDate, b.checkOutTime || '11:00');

    // Enforce 3-hour turnover buffer before & after existing stay
    if (reqStart < bEnd + bufferMs && reqEnd > bStart - bufferMs) {
      return {
        conflict: true,
        reason: `Overlaps with an existing stay or the ${TURNOVER_BUFFER_HOURS}-hour cleaning buffer (${b.checkInDate} ${b.checkInTime} → ${b.checkOutDate} ${b.checkOutTime}).`
      };
    }
  }
  return { conflict: false, reason: '' };
}

function isDateBooked(roomId, isoDate) {
  return BookingService.getBookings().some(b =>
    b.roomId === roomId && b.status === 'confirmed' && isoDate >= b.checkInDate && isoDate < b.checkOutDate
  );
}
