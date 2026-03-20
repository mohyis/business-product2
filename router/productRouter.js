const router = require('express').Router()
const { addProduct, updateProduct, getProduct, getAllProduct, deleteProduct } = require('../controller/productController')
const upload = require('../middleware/multer')

router.post('/add-product', upload.array('images', 3), addProduct)
router.put('/add-product/:id', upload.array('images', 3), updateProduct)
router.get('/get-product/:id', getProduct)
router.get('/get-products', getAllProduct)
router.delete('/product/:id', deleteProduct)




module.exports = router