const express = require('express');
const path = require('path');
const fs = require('fs');
const session = require('express-session');
const bcrypt = require('bcrypt');
const app = express();
const PORT = 3000;

// ============================================
// CONFIGURATION
// ============================================
const CONFIG_FILE = path.join(__dirname, 'data', 'config.json');
const SLIDER_FILE = path.join(__dirname, 'data', 'slider.json');
const movies = require('./data/moviesData');

// Load or create config with error handling
let config = {
    adminPassword: '',
    siteName: 'MARVEL STUDIOS',
    theme: 'dark',
    itemsPerPage: 20
};

// Initialize default password (marvel123)
const DEFAULT_PASSWORD = 'marvel123';
const saltRounds = 10;

// Check if config exists with error handling
if (fs.existsSync(CONFIG_FILE)) {
    try {
        const fileContent = fs.readFileSync(CONFIG_FILE, 'utf8');
        if (fileContent && fileContent.trim()) {
            config = JSON.parse(fileContent);
            console.log('✅ Config loaded successfully');
        } else {
            console.log('⚠️ Config file empty, using defaults');
        }
    } catch (parseError) {
        console.error('❌ Error parsing config.json, using defaults');
    }
}

// If no password in config or config was empty, hash default password
if (!config.adminPassword) {
    try {
        const hash = bcrypt.hashSync(DEFAULT_PASSWORD, saltRounds);
        config.adminPassword = hash;
        saveConfig();
        console.log('✅ Default password set');
    } catch (hashError) {
        console.error('❌ Error hashing password');
    }
}

// Load or create slider config with error handling
let sliderConfig = { sliderMovies: [22, 11, 27, 1] }; // Default: Endgame, Ultron, No Way Home, Iron Man
if (fs.existsSync(SLIDER_FILE)) {
    try {
        const fileContent = fs.readFileSync(SLIDER_FILE, 'utf8');
        if (fileContent && fileContent.trim()) {
            sliderConfig = JSON.parse(fileContent);
            console.log('✅ Slider config loaded successfully');
        } else {
            console.log('⚠️ Slider file empty, using defaults');
            fs.writeFileSync(SLIDER_FILE, JSON.stringify(sliderConfig, null, 4));
        }
    } catch (parseError) {
        console.error('❌ Error parsing slider.json, using defaults');
        fs.writeFileSync(SLIDER_FILE, JSON.stringify(sliderConfig, null, 4));
    }
} else {
    fs.writeFileSync(SLIDER_FILE, JSON.stringify(sliderConfig, null, 4));
    console.log('✅ Slider config created');
}

function saveConfig() {
    try {
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 4));
        console.log('✅ Config saved');
    } catch (error) {
        console.error('❌ Error saving config:', error.message);
    }
}

function saveSliderConfig() {
    try {
        fs.writeFileSync(SLIDER_FILE, JSON.stringify(sliderConfig, null, 4));
        console.log('✅ Slider config saved');
    } catch (error) {
        console.error('❌ Error saving slider config:', error.message);
    }
}

// ============================================
// MIDDLEWARE
// ============================================
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'marvel-secret-key-change-this',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

// ============================================
// PUBLIC ROUTES
// ============================================

// Get all movies
app.get('/movies', (req, res) => {
    try {
        const safeMovies = movies.map(m => ({
            id: m.id, title: m.title, year: m.year, phase: m.phase,
            director: m.director, description: m.description, poster: m.poster, tags: m.tags
        }));
        res.json(safeMovies);
    } catch (error) {
        console.error('Error fetching movies:', error);
        res.status(500).json({ error: 'Failed to fetch movies' });
    }
});

// Get streaming info
app.get('/stream/:id', (req, res) => {
    try {
        const movie = movies.find(m => m.id === parseInt(req.params.id));
        if (!movie) return res.status(404).json({ success: false, error: 'Movie not found' });
        
        res.json({
            success: true,
            source: 'youtube',
            youtubeId: movie.videoUrl,
            title: movie.title
        });
    } catch (error) {
        console.error('Stream error:', error);
        res.status(500).json({ success: false, error: 'Server error' });
    }
});

// ===== SLIDER PUBLIC ROUTE =====
// Get slider movies for homepage
app.get('/slider', (req, res) => {
    try {
        const sliderMovies = sliderConfig.sliderMovies
            .map(id => movies.find(m => m.id === id))
            .filter(m => m !== undefined)
            .map(m => ({
                id: m.id,
                title: m.title.split(':')[0].toUpperCase(),
                subtitle: m.title.includes(':') ? m.title.split(':')[1].trim().toUpperCase() : '',
                year: m.year,
                poster: m.poster,
                videoUrl: m.videoUrl,
                description: m.description,
                tags: m.tags
            }));
        res.json(sliderMovies);
    } catch (error) {
        console.error('Slider error:', error);
        res.status(500).json({ error: 'Failed to load slider' });
    }
});

// ============================================
// ADMIN AUTH ROUTES
// ============================================

// Admin login
app.post('/admin/login', (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (username === 'admin') {
            const match = bcrypt.compareSync(password, config.adminPassword);
            if (match) {
                req.session.isAdmin = true;
                res.json({ success: true });
            } else {
                res.status(401).json({ success: false, error: 'Invalid credentials' });
            }
        } else {
            res.status(401).json({ success: false, error: 'Invalid credentials' });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, error: 'Server error' });
    }
});

// Check admin status
app.get('/admin/check', (req, res) => {
    res.json({ isAdmin: !!req.session.isAdmin });
});

// Admin logout
app.post('/admin/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true });
});

// Admin middleware
function requireAdmin(req, res, next) {
    if (req.session && req.session.isAdmin) {
        next();
    } else {
        res.status(401).json({ error: 'Unauthorized' });
    }
}

// ============================================
// ADMIN API ROUTES
// ============================================

// Get all movies for admin
app.get('/admin/movies', requireAdmin, (req, res) => {
    res.json(movies);
});

// Get single movie
app.get('/admin/movies/:id', requireAdmin, (req, res) => {
    const movie = movies.find(m => m.id === parseInt(req.params.id));
    if (!movie) return res.status(404).json({ error: 'Not found' });
    res.json(movie);
});

// Add new movie
app.post('/admin/movies', requireAdmin, (req, res) => {
    try {
        const { title, year, phase, director, description, poster, videoUrl, tags } = req.body;
        
        const newId = movies.length > 0 ? Math.max(...movies.map(m => m.id)) + 1 : 1;
        
        const newMovie = {
            id: newId,
            title,
            year: parseInt(year),
            phase,
            director: director || 'Unknown',
            description: description || 'No description available',
            poster: poster || '/images/placeholder.jpg',
            videoUrl: videoUrl || '',
            tags: tags ? tags.split(',').map(t => t.trim()) : []
        };
        
        movies.push(newMovie);
        saveMoviesToFile();
        
        res.json({ success: true, movie: newMovie });
    } catch (error) {
        console.error('Error adding movie:', error);
        res.status(500).json({ success: false, error: 'Failed to add movie' });
    }
});

// Update movie
app.put('/admin/movies/:id', requireAdmin, (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const index = movies.findIndex(m => m.id === id);
        
        if (index === -1) {
            return res.status(404).json({ error: 'Movie not found' });
        }
        
        const { title, year, phase, director, description, poster, videoUrl, tags } = req.body;
        
        movies[index].title = title || movies[index].title;
        movies[index].year = year ? parseInt(year) : movies[index].year;
        movies[index].phase = phase || movies[index].phase;
        movies[index].director = director || movies[index].director;
        movies[index].description = description || movies[index].description;
        movies[index].poster = poster || movies[index].poster;
        movies[index].videoUrl = videoUrl || movies[index].videoUrl;
        
        if (tags) {
            movies[index].tags = tags.split(',').map(t => t.trim());
        }
        
        saveMoviesToFile();
        res.json({ success: true, movie: movies[index] });
    } catch (error) {
        console.error('Error updating movie:', error);
        res.status(500).json({ success: false, error: 'Failed to update movie' });
    }
});

// Delete movie
app.delete('/admin/movies/:id', requireAdmin, (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const index = movies.findIndex(m => m.id === id);
        
        if (index === -1) {
            return res.status(404).json({ error: 'Movie not found' });
        }
        
        movies.splice(index, 1);
        saveMoviesToFile();
        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting movie:', error);
        res.status(500).json({ success: false, error: 'Failed to delete movie' });
    }
});

// ===== SLIDER ADMIN ROUTES =====
// Get slider settings for admin
app.get('/admin/slider', requireAdmin, (req, res) => {
    try {
        const sliderMovieDetails = sliderConfig.sliderMovies
            .map(id => movies.find(m => m.id === id))
            .filter(m => m !== undefined)
            .map(m => ({ id: m.id, title: m.title }));
        
        res.json({ sliderMovies: sliderMovieDetails });
    } catch (error) {
        console.error('Error getting slider:', error);
        res.status(500).json({ error: 'Failed to get slider settings' });
    }
});

// Save slider settings
app.post('/admin/slider', requireAdmin, (req, res) => {
    try {
        const { sliderMovies } = req.body;
        
        // Validate max 5 movies
        if (sliderMovies.length > 5) {
            return res.status(400).json({ error: 'Maximum 5 movies allowed' });
        }
        
        // Extract just the IDs
        sliderConfig.sliderMovies = sliderMovies.map(sm => sm.id);
        saveSliderConfig();
        
        res.json({ success: true, message: 'Slider settings saved' });
    } catch (error) {
        console.error('Slider save error:', error);
        res.status(500).json({ error: 'Failed to save slider settings' });
    }
});

// ===== STATS ROUTE =====
app.get('/admin/stats', requireAdmin, (req, res) => {
    try {
        // Count movies by phase
        const phaseCounts = {
            phase1: movies.filter(m => m.phase === 'phase1').length,
            phase2: movies.filter(m => m.phase === 'phase2').length,
            phase3: movies.filter(m => m.phase === 'phase3').length,
            phase4: movies.filter(m => m.phase === 'phase4').length,
            phase5: movies.filter(m => m.phase === 'phase5').length
        };
        
        // Get all unique tags
        const allTags = movies.flatMap(m => m.tags || []);
        const tagCounts = {};
        allTags.forEach(tag => {
            tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        });
        
        // Sort tags by popularity
        const popularTags = Object.entries(tagCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10)
            .map(([tag, count]) => ({ tag, count }));
        
        res.json({
            totalMovies: movies.length,
            phaseCounts,
            popularTags,
            siteName: config.siteName,
            theme: config.theme
        });
    } catch (error) {
        console.error('Stats error:', error);
        res.status(500).json({ error: 'Failed to get stats' });
    }
});

// ===== SETTINGS ROUTES =====
app.get('/admin/settings', requireAdmin, (req, res) => {
    res.json({
        siteName: config.siteName,
        theme: config.theme,
        itemsPerPage: config.itemsPerPage
    });
});

app.post('/admin/settings', requireAdmin, (req, res) => {
    try {
        const { siteName, theme, itemsPerPage } = req.body;
        
        if (siteName) config.siteName = siteName;
        if (theme) config.theme = theme;
        if (itemsPerPage) config.itemsPerPage = parseInt(itemsPerPage);
        
        saveConfig();
        res.json({ success: true, message: 'Settings updated' });
    } catch (error) {
        console.error('Settings error:', error);
        res.status(500).json({ success: false, error: 'Failed to save settings' });
    }
});

// ===== PASSWORD CHANGE ROUTE =====
app.post('/admin/change-password', requireAdmin, (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        
        const match = bcrypt.compareSync(currentPassword, config.adminPassword);
        if (!match) {
            return res.status(401).json({ success: false, error: 'Current password is incorrect' });
        }
        
        const hash = bcrypt.hashSync(newPassword, saltRounds);
        config.adminPassword = hash;
        saveConfig();
        
        res.json({ success: true, message: 'Password changed successfully' });
    } catch (error) {
        console.error('Password change error:', error);
        res.status(500).json({ success: false, error: 'Failed to change password' });
    }
});

// Save movies to file
function saveMoviesToFile() {
    try {
        const fileContent = `// Auto-generated by admin panel - DO NOT EDIT DIRECTLY
const movies = ${JSON.stringify(movies, null, 4)};

module.exports = movies;`;
        
        fs.writeFileSync(path.join(__dirname, 'data', 'moviesData.js'), fileContent);
        console.log('✅ Movies saved');
    } catch (error) {
        console.error('❌ Error saving movies:', error.message);
    }
}

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`🔐 Admin: http://localhost:${PORT}/admin/login.html`);
    console.log(`👤 Default login: admin / marvel123`);
    console.log(`⚡ Change password from dashboard after login!`);
});