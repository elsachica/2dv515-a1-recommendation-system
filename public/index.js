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
    console.log('detta är data', data)

    if (response.ok) {
      resultDiv.innerHTML = `
        <h2>Recommendations for ${data.user}</h2>
        <p>Most similar user: <strong>${data.closestUser}</strong></p>
        <p>Recommended movies:</p>
        <ul>
          ${data.recommendations.length
            ? data.recommendations.map(rec => `<li>${rec.movie} (rating: ${rec.rating})</li>`).join('')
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
