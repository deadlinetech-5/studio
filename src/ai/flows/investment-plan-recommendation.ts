'use server';

/**
 * @fileOverview Recommends an investment plan (FD, Mutual Fund, Pension, or Hybrid) based on the user's risk preference and retirement goals.
 *
 * - recommendInvestmentPlan - A function that recommends an investment plan.
 * - InvestmentPlanRecommendationInput - The input type for the recommendInvestmentPlan function.
 * - InvestmentPlanRecommendationOutput - The return type for the recommendInvestmentPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InvestmentPlanRecommendationInputSchema = z.object({
  riskPreference: z.enum(['low', 'medium', 'high']).describe('The user\'s risk preference.'),
  retirementAge: z.number().describe('The user\'s desired retirement age.'),
  expectedMonthlyIncome: z
    .number()
    .describe('The user\'s expected monthly income post-retirement.'),
  currentRetirementFundValue: z
    .number()
    .describe('The user\'s current retirement fund value.'),
});
export type InvestmentPlanRecommendationInput = z.infer<
  typeof InvestmentPlanRecommendationInputSchema
>;

const InvestmentPlanRecommendationOutputSchema = z.object({
  investmentPlanRecommendation: z
    .enum(['FD', 'Mutual Fund', 'Pension', 'Hybrid'])
    .describe('The recommended investment plan.'),
  reasoning: z.string().describe('The reasoning behind the recommendation.'),
});
export type InvestmentPlanRecommendationOutput = z.infer<
  typeof InvestmentPlanRecommendationOutputSchema
>;

export async function recommendInvestmentPlan(
  input: InvestmentPlanRecommendationInput
): Promise<InvestmentPlanRecommendationOutput> {
  return recommendInvestmentPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'investmentPlanRecommendationPrompt',
  input: {schema: InvestmentPlanRecommendationInputSchema},
  output: {schema: InvestmentPlanRecommendationOutputSchema},
  prompt: `You are an expert financial advisor specializing in retirement planning. Based on the user's risk preference, retirement age, expected monthly income, and current retirement fund value, recommend an investment plan (FD, Mutual Fund, Pension, or Hybrid). Provide a brief reasoning for your recommendation.

Risk Preference: {{{riskPreference}}}
Retirement Age: {{{retirementAge}}}
Expected Monthly Income: {{{expectedMonthlyIncome}}}
Current Retirement Fund Value: {{{currentRetirementFundValue}}}

Respond in the following format:
{
  "investmentPlanRecommendation": "<FD|Mutual Fund|Pension|Hybrid>",
  "reasoning": "<reasoning>"
}`,
});

const recommendInvestmentPlanFlow = ai.defineFlow(
  {
    name: 'recommendInvestmentPlanFlow',
    inputSchema: InvestmentPlanRecommendationInputSchema,
    outputSchema: InvestmentPlanRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
