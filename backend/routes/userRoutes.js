const express = require('express');
const { getAllUsers, deleteUser, updateUserPassword } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.route('/')
    .get(getAllUsers);

router.route('/:id')
    .delete(deleteUser);

router.route('/:id/password')
    .put(updateUserPassword);

module.exports = router;
