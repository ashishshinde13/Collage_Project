const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const prodCtrl = require('../controllers/productController');

router.get('/', prodCtrl.getProducts);
router.post('/', auth, prodCtrl.createProduct); // admin only in future
router.get('/:id', prodCtrl.getProduct);
router.put('/:id', auth, prodCtrl.updateProduct);
router.delete('/:id', auth, prodCtrl.deleteProduct);

module.exports = router;
