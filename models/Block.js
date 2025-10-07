const mongoose = require('mongoose');

const blockSchema = new mongoose.Schema({
  pageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Page',
    required: true
  },
  type: {
    type: String,
    enum: ['paragraph', 'heading', 'todo', 'image', 'pdf', 'video', 'code', 'table'],
    required: true
  },
  order: {
    type: Number,
    required: true,
    default: 0
  },
  content: {
    // Text content for paragraph/heading
    text: {
      type: String,
      default: ''
    },
    headingLevel: {
      type: Number,
      min: 1,
      max: 3,
      default: 1
    },
    
    // Todo specific
    checked: {
      type: Boolean,
      default: false
    },
    
    // File/Media specific
    url: {
      type: String,
      default: null
    },
    
    // Video specific
    videoUrl: {
      type: String,
      default: null
    },
    autoplay: {
      type: Boolean,
      default: false
    },
    
    // Code block specific
    code: {
      type: String,
      default: ''
    },
    language: {
      type: String,
      default: 'javascript'
    },
    
    // Table specific
    table: {
      type: [[String]],
      default: []
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Block', blockSchema);