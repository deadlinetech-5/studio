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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  retirementProjection,
  type RetirementProjectionOutput,
} from "@/ai/flows/retirement-projection";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const depositSchema = z.object({
  monthlyDeposit: z.coerce
    .number()
    .min(0, "Monthly deposit must be a positive number."),
  oneTimeDeposit: z.coerce
    .number()
    .min(0, "One-time deposit must be a positive number."),
  investmentPlan: z.enum(["FD", "Mutual Fund", "Pension", "Hybrid"]),
});

export default function DepositPage() {
  const { toast } = useToast();
  const [projection, setProjection] =
    useState<RetirementProjectionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof depositSchema>>({
    resolver: zodResolver(depositSchema),
    defaultValues: {
      monthlyDeposit: 5000,
      oneTimeDeposit: 0,
      investmentPlan: "Hybrid",
    },
  });

  async function onSubmit(values: z.infer<typeof depositSchema>) {
    setIsLoading(true);
    setProjection(null);

    const totalDeposit = values.monthlyDeposit + values.oneTimeDeposit;
    if (totalDeposit <= 0) {
      toast({
        title: "Invalid Deposit",
        description: "Please enter a deposit amount.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    try {
      const input = {
        currentSavings: 150000, // mock data
        monthlyDeposit: values.monthlyDeposit,
        investmentPlan: values.investmentPlan,
        retirementAge: 60, // mock data
        currentAge: 35, // mock data
        riskPreference: "Medium" as const, // mock data
      };
      const result = await retirementProjection(input);
      setProjection(result);
      toast({
        title: "Projection Ready!",
        description: "We've simulated your potential returns.",
      });
    } catch (error) {
      console.error("Error getting projection:", error);
      toast({
        title: "Error",
        description: "Could not generate projection. Please try again.",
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
            <CardTitle>Deposit / Invest</CardTitle>
            <CardDescription>
              Add funds to your retirement plan and see your projection.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="monthlyDeposit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Monthly Deposit</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="₹ 5000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="oneTimeDeposit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>One-time Deposit (Optional)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="₹ 10000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="investmentPlan"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Investment Plan</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a plan" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="FD">
                            Fixed Deposit (FD)
                          </SelectItem>
                          <SelectItem value="Mutual Fund">
                            Mutual Fund
                          </SelectItem>
                          <SelectItem value="Pension">Pension Plan</SelectItem>
                          <SelectItem value="Hybrid">Hybrid Plan</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isLoading ? "Calculating..." : "Preview Returns"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-3">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Retirement Projection</CardTitle>
            <CardDescription>
              Based on your input, here's your AI-generated projection.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {projection && !isLoading && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardDescription>Projected Corpus</CardDescription>
                      <CardTitle className="text-4xl text-primary">
                        ₹{projection.projectedCorpus.toLocaleString("en-IN")}
                      </CardTitle>
                    </CardHeader>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardDescription>Goal Completion</CardDescription>
                      <CardTitle className="text-4xl text-accent">
                        {projection.completionPercentage}%
                      </CardTitle>
                    </CardHeader>
                  </Card>
                </div>
                <Alert>
                  <AlertTitle className="font-bold">
                    Investment Advice
                  </AlertTitle>
                  <AlertDescription>
                    {projection.investmentAdvice}
                  </AlertDescription>
                </Alert>
              </div>
            )}
            {!projection && !isLoading && (
              <div className="flex items-center justify-center h-64 text-center rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground">
                  Fill the form to see your projection.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
