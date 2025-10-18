"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Logo } from "@/components/logo";
import { LoginForm } from "@/components/auth/login-form";
import { SignUpForm } from "@/components/auth/signup-form";

export default function AuthenticationPage() {
  const authBg = PlaceHolderImages.find((p) => p.id === "auth-background");

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      {authBg && (
        <Image
          src={authBg.imageUrl}
          alt={authBg.description}
          fill
          className="object-cover -z-10 brightness-[.25]"
          priority
          data-ai-hint={authBg.imageHint}
        />
      )}
      <div className="absolute top-8 left-8">
        <Logo className="text-white" />
      </div>
      <Tabs defaultValue="login" className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Log In</TabsTrigger>
          <TabsTrigger value="signup">Create Account</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardContent className="pt-6">
              <LoginForm />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="signup">
          <Card>
            <CardContent className="pt-6">
              <SignUpForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  );
}
