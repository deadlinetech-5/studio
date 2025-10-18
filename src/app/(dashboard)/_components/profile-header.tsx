"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FilePenLine } from "lucide-react";
import Link from "next/link";

export function ProfileHeader() {
  return (
    <Card>
      <CardContent className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Avatar className="h-16 w-16 border-2 border-primary/50">
            <AvatarImage
              src="https://picsum.photos/seed/user-jd/100/100"
              alt="John Doe"
              data-ai-hint="profile picture"
            />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="grid gap-1">
            <p className="text-xl font-semibold font-headline">John Doe</p>
            <p className="text-sm text-muted-foreground">
              Age: 35 | Retirement Age: 60
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between w-full md:w-auto md:gap-8">
          <div className="text-left md:text-right">
            <p className="text-sm text-muted-foreground">Current Fund Value</p>
            <p className="text-3xl font-bold tracking-tight">₹1,50,000</p>
          </div>
          <Button variant="outline" size="icon" className="shrink-0" asChild>
            <Link href="/settings">
              <FilePenLine className="h-5 w-5" />
              <span className="sr-only">
                Edit Profile / View PAN &amp; Bank Details
              </span>
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
