import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { FundGrowthChart } from "./_components/fund-growth-chart";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Plus, Download, Goal } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Expected Corpus
            </CardTitle>
            <span className="text-primary">
              <Goal className="h-4 w-4 text-muted-foreground" />
            </span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹1.5Cr</div>
            <p className="text-xs text-muted-foreground">
              Projected value at age 60
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Deposits</CardTitle>
             <span className="text-primary">
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹1,50,000</div>
            <p className="text-xs text-muted-foreground">
              +15% from last year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Goal Progress</CardTitle>
             <span className="text-primary">
              <Goal className="h-4 w-4 text-muted-foreground" />
            </span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25%</div>
             <Progress value={25} className="mt-2 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Deposit</CardTitle>
            <p className="text-sm font-medium text-primary">July 15</p>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹5,000</div>
            <p className="text-xs text-muted-foreground">
              Monthly contribution
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-12 lg:col-span-4">
          <CardHeader>
            <CardTitle>Fund Growth</CardTitle>
            <CardDescription>
              Your projected fund growth until retirement.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <FundGrowthChart />
          </CardContent>
        </Card>
        <Card className="col-span-12 lg:col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Button asChild size="lg">
              <Link href="/deposit">
                <Plus className="mr-2 h-4 w-4" /> Deposit Now
              </Link>
            </Button>
             <Button asChild variant="outline" size="lg">
              <Link href="/goals">
                <Goal className="mr-2 h-4 w-4" /> Update Goal
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/reports">
                <Download className="mr-2 h-4 w-4" /> Download Statement
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
