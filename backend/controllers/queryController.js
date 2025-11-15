import { GeminiService } from '../services/geminiService.js';
import { ElevenLabsService } from '../services/elevenlabsService.js';
import { exec } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const handleQuery = async (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query) {
      return res.status(400).json({ 
        error: 'Query is required' 
      });
    }

    console.log('Processing query:', query);

    // Process with Gemini AI
    const aiResponse = await GeminiService.processQuery(query);
    
    // Generate audio (optional)
    let audioUrl = null;
    try {
      audioUrl = await ElevenLabsService.generateAudio(aiResponse.story);
    } catch (audioError) {
      console.log('Audio generation skipped:', audioError.message);
    }

    // Prepare response
    const response = {
      query: query,
      objects: aiResponse.objects,
      story: aiResponse.story,
      audioUrl: audioUrl,
      hasAudio: !!audioUrl,
      timestamp: new Date().toISOString()
    };

    res.json(response);
    
  } catch (error) {
    console.error('Query processing error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to process query' 
    });
  }
};

export const updateCelestia = async (req, res) => {
  try {
    const { objectName } = req.body;
    
    if (!objectName) {
      return res.status(400).json({ 
        error: 'Object name is required' 
      });
    }

    const scriptPath = path.join(__dirname, '../scripts/updateCelestia.sh');
    
    console.log(`Setting Celestia to: ${objectName}`);
    
    exec(`"${scriptPath}" "${objectName}"`, 
      (error, stdout, stderr) => {
        if (error) {
          console.error('Script error:', error);
          return res.status(500).json({ 
            error: 'Failed to update Celestia',
            details: stderr || error.message
          });
        }
        
        res.json({
          success: true,
          message: `Celestia set to ${objectName}`,
          objectName: objectName,
          output: stdout
        });
      }
    );
    
  } catch (error) {
    console.error('Celestia update error:', error);
    res.status(500).json({ 
      error: 'Failed to update Celestia: ' + error.message 
    });
  }
};
