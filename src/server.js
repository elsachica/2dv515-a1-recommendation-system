/**
 * @file Defines the main application.
 * @module src/server
 * @author Elsa Gas Wikström
 * @version 3.1.0
 */

import express from 'express'
import path from 'path'
import { router } from './routes/router.js'

// View engine setup
const app = express()
app.use(express.json())
app.use(express.static(path.join(process.cwd(), 'public')))
app.set('view engine', 'ejs')
app.set('views', path.join(process.cwd(), 'src', 'views'))

// Register routes
app.use('/', router)

// Error handler for 404 and 500
app.use((err, req, res, next) => {
  // 404 Not Found
  if (err.status === 404) {
    res.status(404).render('errors/404')
    return
  }
  // 500 Internal Server Error
  res.status(err.status || 500).render('errors/error', { error: err })
})

// Start server
const PORT = process.env.PORT || 3002
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
