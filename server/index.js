import 'dotenv/config'
import express from 'express'
import { errorHandler, notFound } from './middleware/index.js'
import authRoutes from './auth/index.js'
import { getAllCities } from './db/index.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'Safarnama API' })
})

app.get('/api/cities', async (req, res, next) => {
  try {
    const cities = await getAllCities()
    res.json(cities)
  } catch (err) {
    next(err)
  }
})

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
