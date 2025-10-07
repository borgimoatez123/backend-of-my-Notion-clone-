const express = require('express');
const router = express.Router();
const { 
  createFile, 
  getPageFiles, 
  getUserFiles, 
  deleteFile 
} = require('../controllers/fileController');
const auth = require('../middleware/auth');

// @route   POST /api/files
// @desc    Create file
// @access  Private
router.post('/', auth, createFile);

// @route   GET /api/files/page/:pageId
// @desc    Get files for a page
// @access  Private
router.get('/page/:pageId', auth, getPageFiles);

// @route   GET /api/files
// @desc    Get all user files
// @access  Private
router.get('/', auth, getUserFiles);

// @route   DELETE /api/files/:id
// @desc    Delete file
// @access  Private
router.delete('/:id', auth, deleteFile);

module.exports = router;