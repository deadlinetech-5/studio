"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Fingerprint, Eye, EyeOff } from "lucide-react";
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

const loginSchema = z.object({
  identifier: z.string().min(1, "Please enter your mobile number or email."),
  mpin: z.string().min(4, "MPIN/Password is required."),
});

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [showMpin, setShowMpin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: "", mpin: "" },
  });

  function onLoginSubmit(values: z.infer<typeof loginSchema>) {
    setIsSubmitting(true);
    console.log(values);
    // Simulate API call and login
    setTimeout(() => {
      toast({
        title: "Login Successful",
        description: "Welcome back! Redirecting you to your dashboard.",
      });
      router.push("/dashboard");
      setIsSubmitting(false);
    }, 1000);
  }

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          Welcome Back
        </h2>
        <p className="text-muted-foreground">Let's check your progress.</p>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onLoginSubmit)}
          className="space-y-4"
        >
          <FormField
            control={form.control}
            name="identifier"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mobile Number / Email</FormLabel>
                <FormControl>
                  <Input placeholder="10-digit mobile or email" {...field} />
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
                <FormLabel>4-Digit MPIN / Password</FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      type={showMpin ? "text" : "password"}
                      placeholder="****"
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

          <div className="flex items-center justify-between text-sm">
            <Button
              type="button"
              variant="ghost"
              className="p-0 h-auto text-muted-foreground hover:text-primary"
            >
              <Fingerprint className="mr-2 h-4 w-4" />
              Log in with Biometrics
            </Button>
            <Link
              href="#"
              className="font-medium text-primary hover:underline"
            >
              Forgot MPIN / Password?
            </Link>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Logging In..." : "Log In Now"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
