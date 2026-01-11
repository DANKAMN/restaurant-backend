const express = require('express');
const {
  createRestaurant,
  getRestaurantDetails
} = require('../controllers/restaurantController');

const router = express.Router();

/**
 * @swagger
 * /api/restaurants:
 *   post:
 *     summary: Create a restaurant
 *     tags: [Restaurants]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, openingTime, closingTime]
 *             properties:
 *               name:
 *                 type: string
 *               openingTime:
 *                 type: string
 *                 example: "09:00"
 *               closingTime:
 *                 type: string
 *                 example: "22:00"
 *     responses:
 *       201:
 *         description: Restaurant created
 */
router.post('/', createRestaurant);

/**
 * @swagger
 * /api/restaurants/{id}:
 *   get:
 *     summary: Get restaurant details and tables
 *     tags: [Restaurants]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Restaurant details
 */
router.get('/:id', getRestaurantDetails);

module.exports = router;
