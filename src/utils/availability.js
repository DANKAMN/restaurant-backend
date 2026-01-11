const moment = require('moment');
const Reservation = require('../models/Reservation');

const isTimeOverlapping = (startA, endA, startB, endB) => {
  return startA < endB && startB < endA;
};

const isTableAvailable = async (tableId, startTime, endTime) => {
  const reservations = await Reservation.find({
    table: tableId,
    status: { $in: ['confirmed', 'completed'] }
  });

  for (const res of reservations) {
    if (isTimeOverlapping(startTime, endTime, res.startTime, res.endTime)) {
      return false;
    }
  }
  return true;
};

const optimizeTables = (tables, partySize) => {
  return tables.sort(
    (a, b) =>
      Math.abs(a.capacity - partySize) - Math.abs(b.capacity - partySize)
  );
};

const generateTimeSlots = (openingTime, closingTime, durationMinutes) => {
  const slots = [];
  let current = moment(openingTime, 'HH:mm');
  const close = moment(closingTime, 'HH:mm');

  while (current.clone().add(durationMinutes, 'minutes').isSameOrBefore(close)) {
    slots.push(current.format('HH:mm'));
    current.add(30, 'minutes');
  }

  return slots;
};

module.exports = {
  isTableAvailable,
  optimizeTables,
  generateTimeSlots
};
