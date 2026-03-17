// download-posters.js - Run this once to download all posters
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const TMDB_API_KEY = '375b5b85bd5da7fd35af6c601375482c';
const movies = require('./data/moviesData');

async function downloadPoster(movie, index) {
    try {
        // Search for movie on TMDB
        const searchUrl = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(movie.title)}&year=${movie.year}`;
        const searchRes = await axios.get(searchUrl);
        
        if (searchRes.data.results.length > 0) {
            const tmdbMovie = searchRes.data.results[0];
            const posterPath = tmdbMovie.poster_path;
            
            if (posterPath) {
                // Download poster
                const imageUrl = `https://image.tmdb.org/t/p/original${posterPath}`;
                const imageRes = await axios({ url: imageUrl, responseType: 'stream' });
                
                // Save to public/images/
                const filename = path.basename(movie.poster);
                const filePath = path.join(__dirname, 'public', 'images', filename);
                
                const writer = fs.createWriteStream(filePath);
                imageRes.data.pipe(writer);
                
                return new Promise((resolve, reject) => {
                    writer.on('finish', () => {
                        console.log(`✅ Downloaded: ${movie.title} (${index + 1}/35)`);
                        resolve();
                    });
                    writer.on('error', reject);
                });
            }
        }
        console.log(`❌ No poster for: ${movie.title}`);
    } catch (error) {
        console.error(`Error downloading ${movie.title}:`, error.message);
    }
}

async function downloadAll() {
    console.log('Starting poster downloads...');
    
    // Create images folder if it doesn't exist
    const imagesDir = path.join(__dirname, 'public', 'images');
    if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
    }
    
    // Download posters one by one
    for (let i = 0; i < movies.length; i++) {
        await downloadPoster(movies[i], i);
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log('🎉 All done! Check public/images/ folder');
}

downloadAll();