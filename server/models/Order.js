const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderItems: [
        {
            name: { type: String, required: true },
            qty: { type: Number, required: true },
            price: { type: Number, required: true },
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem', required: true },
        }
    ],
    itemsPrice: { type: Number, required: true },
    status: { type: String, required: true, default: 'Pending', enum: ['Pending', 'Ready', 'Completed'] },
    token: { type: String, required: true, unique: true },
}, {
    timestamps: true,
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
