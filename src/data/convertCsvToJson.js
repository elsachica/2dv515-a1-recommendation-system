import fs from 'fs/promises'
import path from 'path'

/**
 * Converts CSV files for users, movies, and ratings to a JSON file mapping user names to their movie ratings.
 *
 * @param {string} usersPath - Path to the users CSV file.
 * @param {string} moviesPath - Path to the movies CSV file.
 * @param {string} ratingsPath - Path to the ratings CSV file.
 * @param {string} outputPath - Path to the output JSON file.
 */
async function convertCsvToJson (usersPath, moviesPath, ratingsPath, outputPath) {
  // Helper to parse semicolon CSV
  /**
   * Parses a semicolon-separated CSV string into an array of objects.
   *
   * @param {string} data - The CSV data as a string.
   * @returns {Array<object>} Parsed CSV rows as objects.
   */
  function parseCsv (data) {
    const lines = data.trim().split('\n')
    const headers = lines[0].split(';')
    return lines.slice(1).map(line => {
      const cols = line.split(';')
      return Object.fromEntries(cols.map((val, i) => [headers[i], val.replace(/^"|"$/g, '')]))
    })
  }

  const users = parseCsv(await fs.readFile(usersPath, 'utf-8'))
  const movies = parseCsv(await fs.readFile(moviesPath, 'utf-8'))
  const ratings = parseCsv(await fs.readFile(ratingsPath, 'utf-8'))

  const userMap = Object.fromEntries(users.map(u => [u.UserId, u.Name]))
  const movieMap = Object.fromEntries(movies.map(m => [m.MovieId, m.Title]))

  const result = {}
  for (const { UserId, MovieId, Rating } of ratings) {
    const user = userMap[UserId]
    const movie = movieMap[MovieId]
    if (!result[user]) result[user] = {}
    result[user][movie] = Number(Rating)
  }

  await fs.writeFile(outputPath, JSON.stringify(result, null, 2))
}

const base = path.join(process.cwd(), 'src/data/movies_large')
convertCsvToJson(
  path.join(base, 'users.csv'),
  path.join(base, 'movies.csv'),
  path.join(base, 'ratings.csv'),
  path.join(process.cwd(), 'src/data/movies.json')
)
