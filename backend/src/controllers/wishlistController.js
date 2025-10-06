const User = require('../models/User')

exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('wishlist')
    res.json(user.wishlist || [])
  } catch (err) {
    console.error(err)
    res.status(500).send('Server error')
  }
}

exports.toggleWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    const { productId } = req.body
    const idx = user.wishlist.findIndex(id => id.toString() === productId)
    if (idx >= 0) user.wishlist.splice(idx, 1)
    else user.wishlist.push(productId)
    await user.save()
    res.json(user.wishlist)
  } catch (err) {
    console.error(err)
    res.status(500).send('Server error')
  }
}
