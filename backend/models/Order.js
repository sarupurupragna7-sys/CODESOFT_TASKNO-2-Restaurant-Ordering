
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    customerName: String,
    phone: String,
    items: [
        {
            foodName: String,
            quantity: Number,
            price: Number
        }
    ],
    totalAmount: Number,
    address: String,
    status: {
        type: String,
        default: "Pending"
    },
    orderDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Order", orderSchema);
