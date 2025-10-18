"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff } from "lucide-react";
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
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

const createAccountSchema = z.object({
  mobile: z
    .string()
    .regex(/^\d{10}$/, "Please enter a valid 10-digit mobile number."),
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters long."),
  mpin: z.string().regex(/^\d{4}$/, "MPIN must be exactly 4 digits."),
});

export function SignUpForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [showMpin, setShowMpin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof createAccountSchema>>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: { mobile: "", fullName: "", mpin: "" },
  });

  function onCreateAccountSubmit(values: z.infer<typeof createAccountSchema>) {
    setIsSubmitting(true);
    console.log(values);
    // Simulate API call and OTP
    setTimeout(() => {
      toast({
        title: "Account Created!",
        description: "We've sent an OTP to your mobile. For now, we'll take you to the next step.",
      });
      router.push("/secure-account");
      setIsSubmitting(false);
    }, 1000);
  }

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          Start Your Retirement Story
        </h2>
        <p className="text-muted-foreground">
          Join RetireWell and build a secure future.
        </p>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onCreateAccountSubmit)}
          className="space-y-4"
        >
          <FormField
            control={form.control}
            name="mobile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mobile Number</FormLabel>
                <div className="flex items-center">
                  <span className="inline-flex items-center px-3 h-10 rounded-l-md border border-r-0 border-input bg-background text-sm text-muted-foreground">
                    +91
                  </span>
                  <FormControl>
                    <Input
                      placeholder="98765 43210"
                      className="rounded-l-none"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name (as per PAN/Aadhaar)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="mpin"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Set 4-Digit MPIN</FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      type={showMpin ? "text" : "password"}
                      placeholder="••••"
                      maxLength={4}
                      {...field}
                    />
                  </FormControl>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5">
                    <button
                      type="button"
                      onClick={() => setShowMpin(!showMpin)}
                      className="text-muted-foreground"
                      aria-label={showMpin ? "Hide MPIN" : "Show MPIN"}
                      suppressHydrationWarning
                    >
                      {showMpin ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <p className="text-xs text-center text-muted-foreground px-4">
            Your data is secure. We follow RBI and SEBI guidelines.
          </p>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting
              ? "Creating Account..."
              : "Create Account & Get OTP"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            By proceeding, you agree to our{" "}
            <Link href="#" className="underline hover:text-primary">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="#" className="underline hover:text-primary">
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </Form>
    </div>
  );
}
