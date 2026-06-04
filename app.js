const path = require('path')
const express = require('express')

const app = express()
const PORT = process.env.PORT || 5001

app.get('/health', (_req, res) => {
  res.send('ok')
})

app.get('/version', (_req, res) => {
  res.send(process.env.APP_VERSION || '1')
})

app.use(express.static('dist'))

app.use((_req, res) => {
  res.sendFile(path.resolve(__dirname, 'dist', 'index.html'))
})

const start = () => {
  app.listen(PORT, () => {
    console.log(`server started on port ${PORT}`)
  })
}

if (require.main === module) {
  start()
}

module.exports = { app, start }
