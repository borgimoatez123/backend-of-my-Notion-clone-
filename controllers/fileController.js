const File = require('../models/File');
const Page = require('../models/Page');

// Create file
const createFile = async (req, res) => {
  try {
    const { pageId, type, name, url, size } = req.body;

    // Verify page ownership
    const page = await Page.findOne({ _id: pageId, ownerId: req.userId });
    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }

    const file = new File({
      ownerId: req.userId,
      pageId,
      type,
      name,
      url,
      size
    });

    await file.save();
    await file.populate(['ownerId', 'pageId'], 'name email title');

    res.status(201).json({
      message: 'File created successfully',
      file
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get files for a page
const getPageFiles = async (req, res) => {
  try {
    const { pageId } = req.params;

    // Verify page ownership
    const page = await Page.findOne({ _id: pageId, ownerId: req.userId });
    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }

    const files = await File.find({ pageId })
      .populate('ownerId', 'name email')
      .populate('pageId', 'title')
      .sort({ createdAt: -1 });

    res.json(files);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user files
const getUserFiles = async (req, res) => {
  try {
    const files = await File.find({ ownerId: req.userId })
      .populate('ownerId', 'name email')
      .populate('pageId', 'title')
      .sort({ createdAt: -1 });

    res.json(files);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete file
const deleteFile = async (req, res) => {
  try {
    const file = await File.findOneAndDelete({ 
      _id: req.params.id, 
      ownerId: req.userId 
    });

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    res.json({ message: 'File deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createFile,
  getPageFiles,
  getUserFiles,
  deleteFile
};