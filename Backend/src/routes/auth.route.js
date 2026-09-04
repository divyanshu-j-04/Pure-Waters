const router = require('express').Router()
const { authController, verifyMe } = require('../controllers/auth.controller')

router.post('/google', authController)

router.get('/me', verifyMe)

module.exports = router
