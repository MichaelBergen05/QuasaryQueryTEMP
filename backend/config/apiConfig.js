import dotenv from 'dotenv';
dotenv.config();

export const config = {
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
    apiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent'
  },
  elevenlabs: {
    apiKey: process.env.ELEVENLABS_API_KEY,
    apiUrl: 'https://api.elevenlabs.io/v1/text-to-speech',
    voiceId: '21m00Tcm4TlvDq8ikWAM' // Rachel voice
  }
};

// Validate required environment variables
const requiredEnvVars = ['GEMINI_API_KEY', 'ELEVENLABS_API_KEY'];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`❌ Missing required environment variable: ${envVar}`);
    process.exit(1);
  }
}
