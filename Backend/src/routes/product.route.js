const router = require('express').Router()
const multer = require('multer')
const productController = require('../controllers/product.controller')

const { isAdmin } = require('../middlewares/auth.middleware')

const upload = multer({ storage: multer.memoryStorage() })

router.post('/create-product', isAdmin, upload.single("image"), productController.handleCreateProduct)
router.get('/get-all-products', productController.handleGetAllProducts)
router.delete('/delete-product/:productId', isAdmin, productController.handleDeleteProduct)

module.exports = router