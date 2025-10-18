"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import {
  recommendInvestmentPlan,
  type InvestmentPlanRecommendationOutput,
} from "@/ai/flows/investment-plan-recommendation";
import { Loader2, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const goalsSchema = z.object({
  retirementAge: z.coerce
    .number()
    .min(18, "Must be 18 or older")
    .max(80, "Must be 80 or younger"),
  expectedMonthlyIncome: z.coerce
    .number()
    .min(0, "Expected income must be a positive number."),
  riskPreference: z.enum(["low", "medium", "high"]),
});

export default function GoalsPage() {
  const { toast } = useToast();
  const [recommendation, setRecommendation] =
    useState<InvestmentPlanRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof goalsSchema>>({
    resolver: zodResolver(goalsSchema),
    defaultValues: {
      retirementAge: 60,
      expectedMonthlyIncome: 50000,
      riskPreference: "medium",
    },
  });

  async function onSubmit(values: z.infer<typeof goalsSchema>) {
    setIsLoading(true);
    setRecommendation(null);

    try {
      const input = {
        ...values,
        currentRetirementFundValue: 150000, // Mock data
      };
      const result = await recommendInvestmentPlan(input);
      setRecommendation(result);
      toast({
        title: "Recommendation Ready!",
        description: "We've found a suitable plan for your goals.",
      });
    } catch (error) {
      console.error("Error getting recommendation:", error);
      toast({
        title: "Error",
        description:
          "Could not generate a recommendation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Retirement Goals</CardTitle>
            <CardDescription>
              Set your goals to get a personalized investment recommendation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="retirementAge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Set/Update Retirement Age</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="expectedMonthlyIncome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Expected Monthly Income (Post-Retirement)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="₹ 50000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="riskPreference"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Risk Preference</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="low" />
                            </FormControl>
                            <FormLabel className="font-normal">Low</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="medium" />
                            </FormControl>
                            <FormLabel className="font-normal">Medium</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="high" />
                            </FormControl>
                            <FormLabel className="font-normal">High</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isLoading ? "Analyzing..." : "Get Recommendation"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-3">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>AI Investment Recommendation</CardTitle>
            <CardDescription>
              Our AI has analyzed your goals to suggest a plan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {recommendation && !isLoading && (
              <div className="space-y-6">
                <Card className="bg-primary/10 border-primary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="text-primary" />
                      Recommended Plan: {recommendation.investmentPlanRecommendation}
                    </CardTitle>
                  </CardHeader>
                </Card>
                <Alert>
                  <AlertTitle className="font-bold">Reasoning</AlertTitle>
                  <AlertDescription>
                    {recommendation.reasoning}
                  </AlertDescription>
                </Alert>
              </div>
            )}
            {!recommendation && !isLoading && (
              <div className="flex items-center justify-center h-64 text-center rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground">
                  Fill the form to get your AI-powered recommendation.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
