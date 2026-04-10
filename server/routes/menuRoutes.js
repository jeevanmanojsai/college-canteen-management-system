const express = require('express');
const router = express.Router();
const FoodItem = require('../models/FoodItem');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Fetch all food items
// @route   GET /api/menu
// @access  Public
router.get('/', async (req, res) => {
    try {
        const items = await FoodItem.find({});
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Create a food item
// @route   POST /api/menu
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    const { name, price, category, image } = req.body;

    try {
        const item = new FoodItem({
            name,
            price,
            category,
            image,
        });

        const createdItem = await item.save();
        res.status(201).json(createdItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Delete a food item
// @route   DELETE /api/menu/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const item = await FoodItem.findById(req.params.id);

        if (item) {
            await item.deleteOne();
            res.json({ message: 'Item removed' });
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
