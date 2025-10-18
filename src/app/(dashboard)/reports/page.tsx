import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function ReportsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Reports &amp; Statements</CardTitle>
        <CardDescription>Download your financial statements and tax reports.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
                <p className="font-medium">Yearly Statement 2023</p>
                <p className="text-sm text-muted-foreground">Covers all transactions for the year 2023.</p>
            </div>
            <Button variant="outline">
                <Download className="mr-2 h-4 w-4"/>
                Download PDF
            </Button>
        </div>
         <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
                <p className="font-medium">Tax Saving Report FY 2023-24</p>
                <p className="text-sm text-muted-foreground">Investment proof for tax declarations.</p>
            </div>
            <Button variant="outline">
                <Download className="mr-2 h-4 w-4"/>
                Download PDF
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
