import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function VerificationPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Verification Center</CardTitle>
        <CardDescription>Complete your KYC to unlock all features.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-4 border rounded-lg bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-4">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
                <div>
                    <p className="font-medium text-green-800 dark:text-green-300">PAN Verification</p>
                    <p className="text-sm text-green-700 dark:text-green-400">Your PAN is successfully verified.</p>
                </div>
            </div>
            <Button variant="ghost" size="sm" className="text-green-700 dark:text-green-400">
                View
            </Button>
        </div>
         <div className="flex items-center justify-between p-4 border rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
            <div className="flex items-center gap-4">
                <AlertCircle className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
                <div>
                    <p className="font-medium text-yellow-800 dark:text-yellow-300">Bank Account Verification</p>
                    <p className="text-sm text-yellow-700 dark:text-yellow-400">Pending. Please add your bank details.</p>
                </div>
            </div>
            <Button variant="ghost" size="sm" asChild className="text-yellow-700 dark:text-yellow-400">
                <Link href="#">
                    Complete Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
