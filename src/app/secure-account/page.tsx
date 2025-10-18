"use client";

import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Fingerprint } from "lucide-react";
import { Logo } from "@/components/logo";

export default function SecureAccountPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="items-center text-center">
          <Logo />
          <CardTitle className="text-2xl font-headline pt-4">
            Secure Your Retirement Goal
          </CardTitle>
          <CardDescription>
            We recommend setting up a quick login to protect your plan.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-2 rounded-lg border p-4 shadow-sm">
            <div className="flex items-center space-x-3">
              <Fingerprint className="h-6 w-6 text-primary" />
              <Label htmlFor="biometric-login" className="font-medium">
                Enable Biometric Login
              </Label>
            </div>
            <Switch id="biometric-login" />
          </div>
          <p className="text-center text-sm text-muted-foreground">
            No more typing passwords! Fast and secure.
          </p>
          <Button
            onClick={() => router.push("/verify-pan")}
            className="w-full"
            size="lg"
          >
            Start My Retirement Plan
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
