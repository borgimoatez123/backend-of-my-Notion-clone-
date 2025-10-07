const express = require('express');
const router = express.Router();
const { 
  createBlock, 
  getPageBlocks, 
  updateBlock, 
  deleteBlock 
} = require('../controllers/blockController');
const auth = require('../middleware/auth');

// @route   POST /api/blocks
// @desc    Create block
// @access  Private
router.post('/', auth, createBlock);

// @route   GET /api/blocks/page/:pageId
// @desc    Get blocks for a page
// @access  Private
router.get('/page/:pageId', auth, getPageBlocks);

// @route   PUT /api/blocks/:id
// @desc    Update block
// @access  Private
router.put('/:id', auth, updateBlock);

// @route   DELETE /api/blocks/:id
// @desc    Delete block
// @access  Private
router.delete('/:id', auth, deleteBlock);

module.exports = router;