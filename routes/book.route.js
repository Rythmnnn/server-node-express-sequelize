const express = require('express')
const router = express.Router()
const bookController = require('../controllers/book.controllers')
const { authMiddleware } = require('../middleware/authMiddleware')

router.get('/', authMiddleware, bookController.index)
router.get('/:id', authMiddleware, bookController.detail)
router.post('/', authMiddleware, bookController.store)
router.put('/:id', authMiddleware, bookController.update)
router.delete('/:id', authMiddleware, bookController.destroy)

module.exports = router
