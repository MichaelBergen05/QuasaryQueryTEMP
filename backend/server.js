import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { handleQuery, updateCelestia } from './controllers/queryController.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
import './config/apiConfig.js';

const app = express();
const PORT = process.env.PORT || 3000;

// FIX: Better CORS configuration
app.use(cors());
app.use(express.json());

// Serve static files from frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve audio files
app.use('/audio', express.static(path.join(__dirname, 'outputs/audio')));

// API Routes
app.post('/api/query', handleQuery);
app.post('/api/celestia/update', updateCelestia);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'QuasarQuery Server Running',
    services: ['Gemini AI', 'ElevenLabs TTS', 'Celestia Integration']
  });
});

// Serve the main page for any route not handled above
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, '0.0.0.0', () => { // FIX: Listen on all interfaces
  console.log(`🚀 QuasarQuery Server running on port ${PORT}`);
  console.log(`📍 Frontend: http://localhost:${PORT}`);
  console.log(`📍 Frontend: http://127.0.0.1:${PORT}`);
  console.log(`📍 API Health: http://localhost:${PORT}/api/health`);
});

// Serve the star game page
app.get('/star-game.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/orbitalArcher.html'));
});
