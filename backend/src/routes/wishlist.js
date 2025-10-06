const express = require('express')
const router = express.Router()
const auth = require('../middlewares/auth')
const wishlistCtrl = require('../controllers/wishlistController')

router.get('/', auth, wishlistCtrl.getWishlist)
router.post('/toggle', auth, wishlistCtrl.toggleWishlist)

module.exports = router
