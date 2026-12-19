const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  status: {
  type: String,
  enum: ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected'],
  default: 'Applied'
},
  date: {
    type: String,
    required: true
  }
})

module.exports = mongoose.model('Application', applicationSchema)