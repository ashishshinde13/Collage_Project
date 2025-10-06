const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.createOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart || !cart.items.length) return res.status(400).json({ msg: 'Cart is empty' });

    const total = cart.items.reduce((s, it) => s + (it.price || it.product.price) * it.qty, 0);
    const order = new Order({ user: req.user.id, items: cart.items, total });
    await order.save();

    // clear cart
    cart.items = [];
    await cart.save();

    // TODO: send email notification (placeholder)

    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate('items.product');
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
