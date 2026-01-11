const express = require('express');
const {
  createReservation,
  updateReservation,
  cancelReservation,
  getReservationsByDate,
  getAvailableSlots
} = require('../controllers/reservationController');

const router = express.Router();

/**
 * @swagger
 * /api/reservations:
 *   post:
 *     summary: Create a reservation
 *     tags: [Reservations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [restaurant, customerName, phone, partySize, startTime, duration]
 *     responses:
 *       201:
 *         description: Reservation confirmed
 *       202:
 *         description: Added to waitlist
 */
router.post('/', createReservation);

/**
 * @swagger
 * /api/reservations/{id}:
 *   patch:
 *     summary: Modify a reservation
 *     tags: [Reservations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Reservation updated
 */
router.patch('/:id', updateReservation);

/**
 * @swagger
 * /api/reservations/{id}:
 *   delete:
 *     summary: Cancel a reservation
 *     tags: [Reservations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Reservation cancelled
 */
router.delete('/:id', cancelReservation);

/**
 * @swagger
 * /api/reservations:
 *   get:
 *     summary: Get reservations for a restaurant by date
 *     tags: [Reservations]
 *     parameters:
 *       - in: query
 *         name: restaurantId
 *       - in: query
 *         name: date
 *         example: "2025-01-01"
 *     responses:
 *       200:
 *         description: List of reservations
 */
router.get('/', getReservationsByDate);

/**
 * @swagger
 * /api/reservations/slots:
 *   get:
 *     summary: Get available time slots
 *     tags: [Reservations]
 *     parameters:
 *       - in: query
 *         name: restaurantId
 *       - in: query
 *         name: duration
 *     responses:
 *       200:
 *         description: Available slots
 */
router.get('/slots', getAvailableSlots);

module.exports = router;
