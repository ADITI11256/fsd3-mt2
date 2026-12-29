const express = require('express');
const {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
} = require('../controllers/item.controller');

const router = express.Router();

router.route('/').post(createItem).get(getAllItems);
router.route('/:id').get(getItemById).put(updateItem).delete(deleteItem);

module.exports = router;
