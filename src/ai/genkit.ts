import {genkit} from 'genkit';
import {googleGenai} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleGenai()],
  model: 'gemini-2.0-flash',
});
