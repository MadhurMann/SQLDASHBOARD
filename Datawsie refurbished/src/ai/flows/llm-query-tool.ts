'use server';
/**
 * @fileOverview A LLM query AI agent that uses a tool to optionally include database entries to inform the LLM's natural language response.
 *
 * - llmQueryWithDatabase - A function that handles the LLM query process.
 * - LlmQueryWithDatabaseInput - The input type for the llmQueryWithDatabase function.
 * - LlmQueryWithDatabaseOutput - The return type for the llmQueryWithDatabase function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LlmQueryWithDatabaseInputSchema = z.object({
  prompt: z.string().describe('The natural language prompt to query the AI.'),
});
export type LlmQueryWithDatabaseInput = z.infer<typeof LlmQueryWithDatabaseInputSchema>;

export type LlmQueryWithDatabaseOutput = string;

export async function llmQueryWithDatabase(input: LlmQueryWithDatabaseInput): Promise<LlmQueryWithDatabaseOutput> {
  return llmQueryWithDatabaseFlow(input);
}

const getSampleDatabaseEntries = ai.defineTool(
  {
    name: 'getSampleDatabaseEntries',
    description: 'Returns sample entries from the database to provide context for the LLM. Use this tool if the user prompt seems to ask a question about data that might be in a database.',
    inputSchema: z.object({
      prompt: z.string().describe('The natural language prompt to guide the selection of relevant database entries.'),
    }),
    outputSchema: z.array(z.string()).describe('Sample database entries relevant to the prompt.'),
  },
  async (input) => {
    // Mock implementation: Replace with actual database query logic
    const sampleEntries = [
      'Entry 1: Customer Name - John Doe, Order ID - 12345, Product - Widget',
      'Entry 2: Customer Name - Jane Smith, Order ID - 67890, Product - Gadget',
      'Entry 3: Customer Name - David Lee, Order ID - 24680, Product - Thingamajig',
    ];

    // Simulate filtering based on the prompt (very basic)
    const filteredEntries = sampleEntries.filter(entry => entry.toLowerCase().includes(input.prompt.toLowerCase()));

    return filteredEntries;
  }
);


const llmQueryWithDatabaseFlow = ai.defineFlow(
  {
    name: 'llmQueryWithDatabaseFlow',
    inputSchema: LlmQueryWithDatabaseInputSchema,
    outputSchema: z.string(),
  },
  async input => {
    const llmResponse = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      tools: [getSampleDatabaseEntries],
      prompt: `Prompt: ${input.prompt}`,
      system: `You are an AI assistant. Answer the user's prompt. If the 'getSampleDatabaseEntries' tool was used, base your answer on the sample entries provided.`,
    });
    
    return llmResponse.text;
  }
);
