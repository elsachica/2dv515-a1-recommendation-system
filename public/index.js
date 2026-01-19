document.getElementById('recommendationForm').addEventListener('submit', async function (e) {
  e.preventDefault()
  const username = document.getElementById('username').value.trim()
  const resultDiv = document.getElementById('result')
  resultDiv.style.display = 'none'
  resultDiv.innerHTML = '...'
  resultDiv.style.display = 'block'

  try {
    const response = await fetch(`/api/recommendations/${encodeURIComponent(username)}`)
    const data = await response.json()

    if (response.ok) {
      resultDiv.innerHTML = `
        <h2>Recommendations for ${data.user}</h2>
        <p>Most similar user: <strong>${data.closestUser}</strong></p>
        <p>Recommended movies:</p>
        <ul>
          ${data.recommendations.slice(0, 3).length
            ? data.recommendations.slice(0, 3).map(rec => `<li>${rec.movie} (score: ${rec.weightedScore})</li>`).join('')
            : '<li>No recommendations found.</li>'}
        </ul>
      `
    } else {
      resultDiv.innerHTML = `<p class="error">${data.error}</p>`
    }
  } catch (err) {
    resultDiv.innerHTML = '<p class="error">An error occurred. Please try again.</p>'
  }
})
