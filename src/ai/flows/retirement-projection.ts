'use server';

/**
 * @fileOverview Projects potential retirement corpus based on current savings, monthly deposits, and investment plan.
 *
 * - retirementProjection - A function that handles the retirement projection process.
 * - RetirementProjectionInput - The input type for the retirementProjection function.
 * - RetirementProjectionOutput - The return type for the retirementProjection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RetirementProjectionInputSchema = z.object({
  currentSavings: z
    .number()
    .describe('The user\'s current retirement savings.'),
  monthlyDeposit: z
    .number()
    .describe('The amount the user deposits monthly.'),
  investmentPlan: z
    .enum(['FD', 'Mutual Fund', 'Pension', 'Hybrid'])
    .describe('The user\'s selected investment plan.'),
  retirementAge: z.number().describe('The age at which the user plans to retire.'),
  currentAge: z.number().describe('The current age of the user.'),
  riskPreference: z
    .enum(['Low', 'Medium', 'High'])
    .describe('The risk preference of the user.'),
});
export type RetirementProjectionInput = z.infer<
  typeof RetirementProjectionInputSchema
>;

const RetirementProjectionOutputSchema = z.object({
  projectedCorpus: z
    .number()
    .describe('The projected retirement corpus at the retirement age.'),
  completionPercentage: z
    .number()
    .describe(
      'The percentage of the retirement goal that is projected to be met.'
    ),\n  investmentAdvice: z
    .string()
    .describe(
      'Personalized investment advice based on the user\'s input and risk preference.'
    ),
});
export type RetirementProjectionOutput = z.infer<
  typeof RetirementProjectionOutputSchema
>;

export async function retirementProjection(
  input: RetirementProjectionInput
): Promise<RetirementProjectionOutput> {
  return retirementProjectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'retirementProjectionPrompt',
  input: {schema: RetirementProjectionInputSchema},
  output: {schema: RetirementProjectionOutputSchema},
  prompt: `You are a financial advisor specializing in retirement planning. You will project the user's potential retirement corpus based on their current savings, monthly deposits, investment plan, risk preference, current age, and retirement age. Also, you will determine completion percentage towards target corpus.

Current Savings: {{{currentSavings}}}
Monthly Deposit: {{{monthlyDeposit}}}
Investment Plan: {{{investmentPlan}}}
Retirement Age: {{{retirementAge}}}
Current Age: {{{currentAge}}}
Risk Preference: {{{riskPreference}}}

Based on this information, project the retirement corpus and give investment advice.`,\n});

const retirementProjectionFlow = ai.defineFlow(
  {
    name: 'retirementProjectionFlow',
    inputSchema: RetirementProjectionInputSchema,
    outputSchema: RetirementProjectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
