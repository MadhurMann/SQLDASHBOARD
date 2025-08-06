import { config } from 'dotenv';
config();

// This file is used for local development with the Genkit developer UI.
// It is not used in production.
import '@/ai/flows/llm-query-tool.ts';
