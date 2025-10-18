"use client";

import { TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { year: "2024", corpus: 1.5 },
  { year: "2029", corpus: 8 },
  { year: "2034", corpus: 20 },
  { year: "2039", corpus: 45 },
  { year: "2044", corpus: 80 },
  { year: "2049", corpus: 150 },
];

const chartConfig = {
  corpus: {
    label: "Corpus (in Lakhs)",
    color: "hsl(var(--primary))",
  },
};

export function FundGrowthChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="year"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 4)}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `₹${value}L`}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Area
          dataKey="corpus"
          type="natural"
          fill="var(--color-corpus)"
          fillOpacity={0.4}
          stroke="var(--color-corpus)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
}
