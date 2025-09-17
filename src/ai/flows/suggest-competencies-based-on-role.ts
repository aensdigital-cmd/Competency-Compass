'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting competencies and skill levels based on a job role description.
 *
 * - suggestCompetenciesBasedOnRole - An async function that takes a job role description and returns suggested competencies.
 * - SuggestCompetenciesBasedOnRoleInput - The input type for the suggestCompetenciesBasedOnRole function.
 * - SuggestCompetenciesBasedOnRoleOutput - The output type for the suggestCompetenciesBasedOnRole function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCompetenciesBasedOnRoleInputSchema = z.object({
  jobRoleDescription: z
    .string()
    .describe('A detailed description of the job role.'),
});
export type SuggestCompetenciesBasedOnRoleInput = z.infer<
  typeof SuggestCompetenciesBasedOnRoleInputSchema
>;

const CompetencySuggestionSchema = z.object({
  competency: z.string().describe('The name of the competency.'),
  description: z.string().describe('A brief description of the competency.'),
  level: z
    .string()
    .describe(
      'The suggested skill level for the competency (e.g., Basic, Intermediate, Expert).'
    ),
});

const SuggestCompetenciesBasedOnRoleOutputSchema = z.object({
  suggestedCompetencies: z
    .array(CompetencySuggestionSchema)
    .describe(
      'A list of suggested competencies relevant to the job role, including a description and level for each.'
    ),
});
export type SuggestCompetenciesBasedOnRoleOutput = z.infer<
  typeof SuggestCompetenciesBasedOnRoleOutputSchema
>;

export async function suggestCompetenciesBasedOnRole(
  input: SuggestCompetenciesBasedOnRoleInput
): Promise<SuggestCompetenciesBasedOnRoleOutput> {
  return suggestCompetenciesBasedOnRoleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCompetenciesBasedOnRolePrompt',
  input: {schema: SuggestCompetenciesBasedOnRoleInputSchema},
  output: {schema: SuggestCompetenciesBasedOnRoleOutputSchema},
  prompt: `You are an expert in competency management. Given the following job role description, suggest a list of competencies.

Job Role Description: {{{jobRoleDescription}}}

For each competency, provide a name, a brief description, and a suggested skill level. The level should be one of: Basic, Intermediate, or Expert.

Consider both technical skills and soft skills. Ensure the competencies align with improving business results.`,
});

const suggestCompetenciesBasedOnRoleFlow = ai.defineFlow(
  {
    name: 'suggestCompetenciesBasedOnRoleFlow',
    inputSchema: SuggestCompetenciesBasedOnRoleInputSchema,
    outputSchema: SuggestCompetenciesBasedOnRoleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
