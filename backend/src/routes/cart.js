const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const cartCtrl = require('../controllers/cartController');

router.get('/', auth, cartCtrl.getCart);
router.post('/', auth, cartCtrl.updateCart);

module.exports = router;
