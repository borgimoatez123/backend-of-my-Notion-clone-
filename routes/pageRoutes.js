const express = require('express');
const router = express.Router();
const { 
  createPage, 
  getUserPages, 
  getPageById, 
  updatePage, 
  deletePage 
} = require('../controllers/pageController');
const auth = require('../middleware/auth');

// @route   POST /api/pages
// @desc    Create page
// @access  Private
router.post('/', auth, createPage);

// @route   GET /api/pages
// @desc    Get all user pages
// @access  Private
router.get('/', auth, getUserPages);

// @route   GET /api/pages/:id
// @desc    Get page by ID
// @access  Private
router.get('/:id', auth, getPageById);

// @route   PUT /api/pages/:id
// @desc    Update page
// @access  Private
router.put('/:id', auth, updatePage);

// @route   DELETE /api/pages/:id
// @desc    Delete page
// @access  Private
router.delete('/:id', auth, deletePage);

module.exports = router;