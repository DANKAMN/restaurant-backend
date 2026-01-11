const express = require('express');
const { addTable } = require('../controllers/tableController');

const router = express.Router();

/**
 * @swagger
 * /api/tables:
 *   post:
 *     summary: Add a table to a restaurant
 *     tags: [Tables]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [restaurant, tableNumber, capacity]
 *             properties:
 *               restaurant:
 *                 type: string
 *               tableNumber:
 *                 type: number
 *               capacity:
 *                 type: number
 *     responses:
 *       201:
 *         description: Table added
 */
router.post('/', addTable);

module.exports = router;
