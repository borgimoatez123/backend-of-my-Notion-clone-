const Page = require('../models/Page');

// Create page
const createPage = async (req, res) => {
  try {
    const { title, parentId, iconUrl, coverUrl } = req.body;

    const page = new Page({
      ownerId: req.userId,
      title,
      parentId: parentId || null,
      iconUrl,
      coverUrl
    });

    await page.save();
    await page.populate('ownerId', 'name email');

    res.status(201).json({
      message: 'Page created successfully',
      page
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all pages for user
const getUserPages = async (req, res) => {
  try {
    const pages = await Page.find({ ownerId: req.userId })
      .populate('ownerId', 'name email')
      .populate('parentId', 'title')
      .sort({ createdAt: -1 });

    res.json(pages);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get page by ID
const getPageById = async (req, res) => {
  try {
    const page = await Page.findOne({ 
      _id: req.params.id, 
      ownerId: req.userId 
    })
      .populate('ownerId', 'name email')
      .populate('parentId', 'title');

    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }

    res.json(page);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update page
const updatePage = async (req, res) => {
  try {
    const { title, parentId, iconUrl, coverUrl } = req.body;

    const page = await Page.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.userId },
      { title, parentId, iconUrl, coverUrl },
      { new: true }
    ).populate('ownerId', 'name email');

    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }

    res.json({
      message: 'Page updated successfully',
      page
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete page
const deletePage = async (req, res) => {
  try {
    const page = await Page.findOneAndDelete({ 
      _id: req.params.id, 
      ownerId: req.userId 
    });

    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }

    res.json({ message: 'Page deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createPage,
  getUserPages,
  getPageById,
  updatePage,
  deletePage
};