const mongoose = require('mongoose');

const REPORT_TYPES = ['Lost', 'Found'];
const ITEM_CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];
const ITEM_STATUSES = ['Open', 'Claimed', 'Returned'];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      minlength: [2, 'Item name must be at least 2 characters long'],
      maxlength: [120, 'Item name must not exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [5, 'Description must be at least 5 characters long'],
      maxlength: [1000, 'Description must not exceed 1000 characters'],
    },
    reportType: {
      type: String,
      required: [true, 'Report type is required'],
      enum: {
        values: REPORT_TYPES,
        message: 'Report type must be either Lost or Found',
      },
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ITEM_CATEGORIES,
        message: `Category must be one of: ${ITEM_CATEGORIES.join(', ')}`,
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      minlength: [2, 'Location must be at least 2 characters long'],
      maxlength: [150, 'Location must not exceed 150 characters'],
    },
    reportDate: {
      type: Date,
      required: [true, 'Report date is required'],
      default: Date.now,
    },
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Student name must be at least 2 characters long'],
      maxlength: [100, 'Student name must not exceed 100 characters'],
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
      minlength: [2, 'Roll number must be at least 2 characters long'],
      maxlength: [40, 'Roll number must not exceed 40 characters'],
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      trim: true,
      lowercase: true,
      match: [emailRegex, 'Please provide a valid contact email address'],
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: ITEM_STATUSES,
        message: 'Status must be one of: Open, Claimed, or Returned',
      },
      default: 'Open',
    },
  },
  {
    timestamps: true,
    collection: 'items',
  }
);

itemSchema.index({ reportType: 1, category: 1, status: 1 });
itemSchema.index({ itemName: 'text', description: 'text', location: 'text' });

const Item = mongoose.model('Item', itemSchema);

module.exports = Item;
module.exports.REPORT_TYPES = REPORT_TYPES;
module.exports.ITEM_CATEGORIES = ITEM_CATEGORIES;
module.exports.ITEM_STATUSES = ITEM_STATUSES;
