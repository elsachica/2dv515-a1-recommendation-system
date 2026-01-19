# Movie Recommendation System

A Node.js web application that recommends movies based on user similarity using **Euclidean distance** and collaborative filtering.

## Features

- Find movies you may like based on similar users
- REST API with JSON responses
- Web interface to search for recommendations
- Support for large datasets

## Quick Start

1. **Prepare data**
   ```bash
   node src/data/convertCsvToJson.js
   ```

2. **Start server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:3002`

3. **Get recommendations**
   Enter a username: Andy, Isabel, John, Angela, Will, Alicia, Billy, or Rachel

## How It Works

1. User enters their name in the web interface
2. Server finds the most similar user using Euclidean distance
3. Recommends top 3 movies from that user
4. Results display on the page

## Tech Stack

- Node.js + Express
- EJS templates
- Euclidean distance algorithm