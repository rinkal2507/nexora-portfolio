
const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  client: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  description: String,
  challenge: String,
  solution: String,

  architecture: {
    type: [String],
    default: []
  },

  services: String,
  technology: String,

  features: {
    type: [String],
    default: []
  },

  result: String,

  gallery: {
    type: [String],
    default: []
  },

  liveLink: {
    type: String,
    default: ''
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

const Portfolio = mongoose.model('Portfolio', portfolioSchema);

module.exports = Portfolio;
