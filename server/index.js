const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()
const applicationRoutes = require('./routes/applications')

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())
app.use('/api/applications', applicationRoutes)

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch((error) => console.log('MongoDB Connection Error:', error))

app.get('/', (req, res) => {
  res.send('Internship Tracker Backend is Running!')
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})