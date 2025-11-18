/**
 * @file Defines the recommendation router.
 * @module routes/recommendationRouter
 * @author Elsa Gas Wikström
 * @version 1.0.0
 */

import express from 'express'
import { RecommendationController } from '../controllers/recommendationController.js'

export const router = express.Router()

const controller = new RecommendationController()

router.get('/:username', (req, res, next) => {
  controller.getRecommendations(req, res, next)
})
