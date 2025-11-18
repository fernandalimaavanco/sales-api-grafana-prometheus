require('dotenv').config()
const express = require('express')
const cors = require('cors')
const routes = require('./routes')
const { metricsMiddleware, metricsEndpoint } = require('./metrics')

const app = express()

app.use(cors())
app.use(express.json())
app.use(metricsMiddleware)

app.get('/', (req, res) => {
  res.json({ message: 'Sales API ok' })
})

app.use(routes)

app.get('/metrics', metricsEndpoint)

const port = process.env.PORT || 3000

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
