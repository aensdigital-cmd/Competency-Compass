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

const SuggestCompetenciesBasedOnRoleOutputSchema = z.object({
  suggestedCompetencies: z
    .array(z.string())
    .describe(
      'A list of suggested competencies relevant to the job role, including the level.'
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
  prompt: `You are an expert in competency management. Given the following job role description, suggest a list of competencies and skill levels that would be relevant for the role.

Job Role Description: {{{jobRoleDescription}}}

Consider both technical skills and soft skills.  The level should be Basic, Intermediate, or Expert.

Format your response as a list of strings, with each string containing both the competency and the level.  For example:

["Communication - Intermediate", "Project Management - Expert", "Data Analysis - Basic"]

Ensure the competencies align with improving business results.`,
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
