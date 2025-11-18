# Movie Recommendation System

## How to use

1. **Convert CSV to JSON**
   ```bash
   node src/data/convertCsvToJson.js
   ```
   This creates or updates `src/data/movies.json` from your CSV files.

2. **Start the server**
   ```bash
   npm run dev
   ```
   The server will start and show:  
   `Server running on http://localhost:3002`

3. **Open in browser**
   Go to [http://localhost:3002](http://localhost:3002)

4. **Get recommendations**
   Enter any of these names to get movie recommendations:
   ```
   Andy
   Isabel
   John
   Angela
   Will
   Alicia
   Billy
   Rachel
   ```

## Description

This service finds the most similar user and recommends movies they have rated,