"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { Logo } from "@/components/logo";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const panSchema = z.object({
  pan: z
    .string()
    .regex(
      /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
      "Invalid PAN format. Please check and try again."
    )
    .transform((val) => val.toUpperCase()),
});

export default function VerifyPanPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isVerified, setIsVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof panSchema>>({
    resolver: zodResolver(panSchema),
    defaultValues: { pan: "" },
  });

  function onSubmit(values: z.infer<typeof panSchema>) {
    setIsSubmitting(true);
    console.log(values);
    // Simulate PAN verification API call
    setTimeout(() => {
      setIsVerified(true);
      toast({
        title: "PAN Verified Successfully!",
        description: "You will be redirected to your dashboard shortly.",
        variant: "default",
      });
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    }, 1000);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="items-center text-center">
          <Logo />
          <CardTitle className="text-2xl font-headline pt-4">
            PAN Card Verification
          </CardTitle>
          <CardDescription>
            Please enter your 10-character PAN number below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isVerified ? (
            <Alert className="border-green-500 text-green-700">
              <CheckCircle2 className="h-4 w-4 !text-green-500" />
              <AlertTitle className="text-green-700">Success!</AlertTitle>
              <AlertDescription>
                PAN verified successfully! Redirecting...
              </AlertDescription>
            </Alert>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="pan"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>PAN Number</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="ABCDE1234F"
                          {...field}
                          className="uppercase"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Verifying..." : "Verify PAN"}
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
