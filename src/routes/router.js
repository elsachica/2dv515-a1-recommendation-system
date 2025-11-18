/**
 * @file Defines the main router.
 * @module routes/router
 * @author Elsa Gas Wikström
 * @version 1.0.0
 */

import express from 'express'
import http from 'node:http'
import { router as recommendationRouter } from './recommendationRouter.js'

export const router = express.Router()

router.use('/api/recommendations', recommendationRouter)

router.get('/', (req, res) => {
  res.render('index')
})

// Catch 404
router.use('*', (req, res, next) => {
  const statusCode = 404
  const error = new Error(http.STATUS_CODES[statusCode])
  error.status = statusCode
  next(error)
})
