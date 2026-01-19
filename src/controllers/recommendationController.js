/**
 * @file Defines the RecommendationController class.
 * @module controllers/RecommendationController
 * @version 1.0.0
 */

import fs from 'fs/promises'
import path from 'path'
import { calculateEuclideanDistance } from '../models/recommendationModel.js'

/**
 * Encapsulates a recommendation controller.
 */
export class RecommendationController {
  /**
   * Creates an instance of RecommendationController.
   *
   * @param {string} [dataFile=path.join(process.cwd(), 'data', 'movies.json')]
   * Path to the movies data file.
   */
  constructor (dataFile = path.join(process.cwd(), 'src', 'data', 'movies.json')) {
    this.dataFile = dataFile
  }

  /**
   * Loads all users and their movie ratings from the data file.
   *
   * @returns {Promise<object>} Parsed users object from JSON file.
   */
  async loadUsers () {
    const rawData = await fs.readFile(this.dataFile, 'utf-8')
    return JSON.parse(rawData)
  }

  /**
   * Finds the closest user based on Euclidean distance.
   *
   * @param {object} users - All users and their movie ratings.
   * @param {string} username - The user to compare against others.
   * @returns {string|null} The most similar user.
   */
  findClosestUser (users, username) {
    let closestUser = null
    let minDistance = Infinity

    for (const otherUser in users) {
      if (otherUser === username) continue

      const distance = calculateEuclideanDistance(
        users[username],
        users[otherUser]
      )

      if (distance < minDistance) {
        minDistance = distance
        closestUser = otherUser
      }
    }

    return closestUser
  }

  /**
   * Gets recommended movies from the closest user.
   *
   * @param {object} users - All users and their ratings.
   * @param {string} username - The target user.
   * @param {string} closestUser - The closest similar user.
   * @returns {Array<object>} A list of recommended movies.
   */
  getRecommendationsFromUsers (users, username, closestUser) {
    const userMovies = Object.keys(users[username])
    const recommendations = []

    for (const movie in users[closestUser]) {
      if (!userMovies.includes(movie)) {
        recommendations.push({
          movie,
          rating: users[closestUser][movie]
        })
      }
    }

    return recommendations
  }

  /**
   * Calculates weighted movie recommendations for a user based on similarity to other users.
   *
   * @param {object} users - All users and their ratings.
   * @param {string} username - The target user.
   * @returns {Array<object>} A list of weighted recommended movies.
   */
  getWeightedRecommendations (users, username) {
    const userRatings = users[username]
    const allMovies = new Set(Object.values(users).flatMap(user => Object.keys(user)))
    const recommendations = []

    for (const movie of allMovies) {
      if (movie in userRatings) continue

      let weightedSum = 0
      let similaritySum = 0

      for (const otherUser in users) {
        if (otherUser === username) continue
        const otherRatings = users[otherUser]
        if (movie in otherRatings) {
          const similarity = calculateEuclideanDistance(userRatings, otherRatings)
          weightedSum += similarity * otherRatings[movie]
          similaritySum += similarity
        }
      }

      if (similaritySum > 0) {
        recommendations.push({
          movie,
          weightedScore: (weightedSum / similaritySum).toFixed(4)
        })
      }
    }

    recommendations.sort((a, b) => b.weightedScore - a.weightedScore)
    return recommendations
  }

  /**
   * Handles the HTTP request to get movie recommendations for a user.
   *
   * @param {object} req - Express request object.
   * @param {object} res - Express response object.
   * @param {Function} next - Express next middleware function.
   */
  async getRecommendations (req, res, next) {
    try {
      const inputName = req.params.username.trim().toLowerCase()
      const users = await this.loadUsers()

      const username = Object.keys(users).find(
        name => name.toLowerCase() === inputName
      )

      if (!username) {
        const error = new Error('User not found')
        error.status = 404
        throw error
      }

      const closestUser = this.findClosestUser(users, username)
      const recommendations = this.getWeightedRecommendations(
        users,
        username
      )

      res.json({
        user: username,
        closestUser,
        recommendations
      })
    } catch (error) {
      next(error)
    }
  }
}
