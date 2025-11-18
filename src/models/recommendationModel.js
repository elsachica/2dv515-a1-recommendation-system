/**
 * Calculates the Euclidean distance between two users' ratings.
 * Only movies rated by both users are considered.
 *
 * @param {object} ratingsA - Ratings from user A (movie: rating).
 * @param {object} ratingsB - Ratings from user B (movie: rating).
 * @returns {number} Euclidean distance value.
 */
export function calculateEuclideanDistance (ratingsA, ratingsB) {
  let sumSquares = 0
  let commonMovies = 0

  for (const movie in ratingsA) {
    if (movie in ratingsB) {
      const diff = ratingsA[movie] - ratingsB[movie]
      sumSquares += diff * diff
      commonMovies++
    }
  }

  if (commonMovies === 0) {
    return Infinity
  }

  return Math.sqrt(sumSquares)
}
