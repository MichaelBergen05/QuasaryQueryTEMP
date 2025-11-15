import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';
import { config } from '../config/apiConfig.js';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export class ElevenLabsService {
  static async generateAudio(storyText) {
    // If no API key, return null
    if (!config.elevenlabs.apiKey || config.elevenlabs.apiKey === 'your_elevenlabs_api_key_here') {
      console.log('⚠️  ElevenLabs API key not configured');
      return null;
    }

    try {
      const audioDir = path.join(__dirname, '../outputs/audio');
      await fs.mkdir(audioDir, { recursive: true });
      
      // Always use the same filename - will overwrite each time
      const audioPath = path.join(audioDir, 'story.mp3');

      // Use shorter text to save credits
      const shortText = storyText.substring(0, 1500); // Limit to 1500 characters

      console.log('Generating audio with ElevenLabs...');

      const response = await axios.post(
        `https://api.elevenlabs.io/v1/text-to-speech/goT3UYdM9bhm0n2lmKQx`,
        {
          text: shortText,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75
          }
        },
        {
          headers: {
            'Xi-Api-Key': config.elevenlabs.apiKey,
            'Content-Type': 'application/json',
            'Accept': 'audio/mpeg'
          },
          responseType: 'arraybuffer'
        }
      );

      // Overwrite the same file each time
      await fs.writeFile(audioPath, response.data);
      console.log('✅ Audio file generated: story.mp3');
      return '/audio/story.mp3'; // Always return the same URL
      
    } catch (error) {
      console.error('ElevenLabs API Error:', error.response?.data ? JSON.stringify(error.response.data) : error.message);
      
      // If it's a quota error, log it but don't throw
      if (error.response?.data?.detail?.status === 'quota_exceeded') {
        console.log('❌ ElevenLabs quota exceeded - skipping audio generation');
      }
      
      return null;
    }
  }
}
