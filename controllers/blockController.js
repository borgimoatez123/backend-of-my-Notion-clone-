const Block = require('../models/Block');
const Page = require('../models/Page');

// Create block
const createBlock = async (req, res) => {
  try {
    const { pageId, type, order, content } = req.body;

    // Verify page ownership
    const page = await Page.findOne({ _id: pageId, ownerId: req.userId });
    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }

    const block = new Block({
      pageId,
      type,
      order,
      content
    });

    await block.save();
    await block.populate('pageId', 'title');

    res.status(201).json({
      message: 'Block created successfully',
      block
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get blocks for a page
const getPageBlocks = async (req, res) => {
  try {
    const { pageId } = req.params;

    // Verify page ownership
    const page = await Page.findOne({ _id: pageId, ownerId: req.userId });
    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }

    const blocks = await Block.find({ pageId })
      .populate('pageId', 'title')
      .sort({ order: 1 });

    res.json(blocks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update block
const updateBlock = async (req, res) => {
  try {
    const { type, order, content } = req.body;

    const block = await Block.findById(req.params.id).populate('pageId');
    if (!block) {
      return res.status(404).json({ message: 'Block not found' });
    }

    // Verify page ownership
    const page = await Page.findOne({ _id: block.pageId._id, ownerId: req.userId });
    if (!page) {
      return res.status(403).json({ message: 'Access denied' });
    }

    block.type = type || block.type;
    block.order = order !== undefined ? order : block.order;
    block.content = { ...block.content, ...content };

    await block.save();

    res.json({
      message: 'Block updated successfully',
      block
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete block
const deleteBlock = async (req, res) => {
  try {
    const block = await Block.findById(req.params.id).populate('pageId');
    if (!block) {
      return res.status(404).json({ message: 'Block not found' });
    }

    // Verify page ownership
    const page = await Page.findOne({ _id: block.pageId._id, ownerId: req.userId });
    if (!page) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Block.findByIdAndDelete(req.params.id);

    res.json({ message: 'Block deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createBlock,
  getPageBlocks,
  updateBlock,
  deleteBlock
};