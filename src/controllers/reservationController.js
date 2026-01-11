const moment = require('moment');
const Reservation = require('../models/Reservation');
const Restaurant = require('../models/Restaurant');
const Table = require('../models/Table');
const sendNotification = require('../utils/notification');
const {
  isTableAvailable,
  optimizeTables,
  generateTimeSlots
} = require('../utils/availability');

const PEAK_START = '18:00';
const PEAK_END = '21:00';
const MAX_PEAK_DURATION = 90; // minutes

exports.createReservation = async (req, res, next) => {
  try {
    const { restaurant, partySize, startTime, duration } = req.body;

    const rest = await Restaurant.findById(restaurant);
    if (!rest) return res.status(404).json({ message: 'Restaurant not found' });

    const start = moment(startTime);
    const end = start.clone().add(duration, 'minutes');

    // Operating hours check
    if (
      start.format('HH:mm') < rest.openingTime ||
      end.format('HH:mm') > rest.closingTime
    ) {
      return res.status(400).json({ message: 'Outside operating hours' });
    }

    // Peak hour duration limit
    if (
      start.format('HH:mm') >= PEAK_START &&
      start.format('HH:mm') <= PEAK_END &&
      duration > MAX_PEAK_DURATION
    ) {
      return res
        .status(400)
        .json({ message: 'Duration exceeds peak hour limit' });
    }

    let tables = await Table.find({
      restaurant,
      capacity: { $gte: partySize }
    });

    tables = optimizeTables(tables, partySize);

    for (const table of tables) {
      const available = await isTableAvailable(
        table._id,
        start.toDate(),
        end.toDate()
      );

      if (available) {
        const reservation = await Reservation.create({
          ...req.body,
          table: table._id,
          startTime: start.toDate(),
          endTime: end.toDate(),
          status: 'confirmed'
        });

        sendNotification('confirmation', reservation);
        return res.status(201).json(reservation);
      }
    }

    // WAITLIST
    const pendingReservation = await Reservation.create({
      ...req.body,
      table: null,
      startTime: start.toDate(),
      endTime: end.toDate(),
      status: 'pending'
    });

    sendNotification('waitlist', pendingReservation);

    res.status(202).json({
      message: 'Added to waitlist',
      reservation: pendingReservation
    });
  } catch (error) {
    next(error);
  }
};

exports.updateReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!reservation)
      return res.status(404).json({ message: 'Reservation not found' });

    sendNotification('update', reservation);
    res.json(reservation);
  } catch (error) {
    next(error);
  }
};

exports.cancelReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );

    if (!reservation)
      return res.status(404).json({ message: 'Reservation not found' });

    sendNotification('cancellation', reservation);
    res.json(reservation);
  } catch (error) {
    next(error);
  }
};

exports.getReservationsByDate = async (req, res, next) => {
  try {
    const { restaurantId, date } = req.query;

    const start = moment(date).startOf('day');
    const end = moment(date).endOf('day');

    const reservations = await Reservation.find({
      restaurant: restaurantId,
      startTime: { $gte: start.toDate(), $lte: end.toDate() }
    }).populate('table');

    res.json(reservations);
  } catch (error) {
    next(error);
  }
};

exports.getAvailableSlots = async (req, res, next) => {
  try {
    const { restaurantId, duration } = req.query;

    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant)
      return res.status(404).json({ message: 'Restaurant not found' });

    const slots = generateTimeSlots(
      restaurant.openingTime,
      restaurant.closingTime,
      Number(duration)
    );

    res.json(slots);
  } catch (error) {
    next(error);
  }
};
