const Restaurant = require('../models/Restaurant');
const Table = require('../models/Table');

exports.createRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.create(req.body);
    res.status(201).json(restaurant);
  } catch (error) {
    next(error);
  }
};

exports.getRestaurantDetails = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    const tables = await Table.find({ restaurant: restaurant._id });
    res.json({ restaurant, tables });
  } catch (error) {
    next(error);
  }
};
