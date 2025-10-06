const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const orderCtrl = require('../controllers/orderController');

router.post('/', auth, orderCtrl.createOrder);
router.get('/', auth, orderCtrl.getOrders);

module.exports = router;
