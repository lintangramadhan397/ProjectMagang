import express from 'express'
import { news } from '../src/data/news.js'
import { topics } from '../src/data/topics.js'

const app = express()
const PORT = 3000

app.use(express.json())

// Halaman depan web service
app.get('/', (req, res) => {
  res.json({
    message: 'Web service REST Harvard',
    endpoints: ['/api/news', '/api/news/:id', '/api/topics'],
  })
})

// Daftar semua berita
app.get('/api/news', (req, res) => {
  res.json(news)
})

// Satu berita berdasarkan id
app.get('/api/news/:id', (req, res) => {
  const item = news.find((n) => n.id === req.params.id)
  if (!item) {
    return res.status(404).json({ message: 'Berita tidak ditemukan' })
  }
  res.json(item)
})

// Daftar kartu topik
app.get('/api/topics', (req, res) => {
  res.json(topics)
})

app.listen(PORT, () => {
  console.log(`Web service REST jalan di http://localhost:${PORT}`)
})