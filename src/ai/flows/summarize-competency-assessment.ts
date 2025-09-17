'use server';

/**
 * @fileOverview Summarizes competency assessment documentation into key insights.
 *
 * - summarizeCompetencyAssessment - A function that summarizes competency assessment documentation.
 * - SummarizeCompetencyAssessmentInput - The input type for the summarizeCompetencyAssessment function.
 * - SummarizeCompetencyAssessmentOutput - The return type for the summarizeCompetencyAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCompetencyAssessmentInputSchema = z.object({
  documentation: z
    .string()
    .describe('The competency assessment documentation to summarize.'),
});
export type SummarizeCompetencyAssessmentInput = z.infer<
  typeof SummarizeCompetencyAssessmentInputSchema
>;

const SummarizeCompetencyAssessmentOutputSchema = z.object({
  summary: z.string().describe('The summary of the competency assessment.'),
});
export type SummarizeCompetencyAssessmentOutput = z.infer<
  typeof SummarizeCompetencyAssessmentOutputSchema
>;

export async function summarizeCompetencyAssessment(
  input: SummarizeCompetencyAssessmentInput
): Promise<SummarizeCompetencyAssessmentOutput> {
  return summarizeCompetencyAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCompetencyAssessmentPrompt',
  input: {schema: SummarizeCompetencyAssessmentInputSchema},
  output: {schema: SummarizeCompetencyAssessmentOutputSchema},
  prompt: `Summarize the following competency assessment documentation into key insights:\n\nDocumentation: {{{documentation}}}`,
});

const summarizeCompetencyAssessmentFlow = ai.defineFlow(
  {
    name: 'summarizeCompetencyAssessmentFlow',
    inputSchema: SummarizeCompetencyAssessmentInputSchema,
    outputSchema: SummarizeCompetencyAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
