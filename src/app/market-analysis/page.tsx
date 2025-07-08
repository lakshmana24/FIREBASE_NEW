'use client';

import { useState } from 'react';
import { useFormState } from 'react-dom';
import { handleAnalyzeTrends } from './actions';
import type { SummarizeMarketTrendsOutput } from '@/ai/flows/summarize-market-trends';
import { mockMarketData } from '@/lib/mock-data';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertTriangle, Sparkles, LineChart, Bell, Target } from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"


type Crop = keyof typeof mockMarketData;

const chartConfig = {
  price: {
    label: "Price (₹)",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const initialState: {
  data?: SummarizeMarketTrendsOutput;
  crop?: string;
  error?: string;
} | null = null;

export default function MarketAnalysisPage() {
  const [state, formAction] = useFormState(handleAnalyzeTrends, initialState);
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);
  const [threshold, setThreshold] = useState('');
  const [alertActive, setAlertActive] = useState(false);

  const handleCropChange = (value: Crop) => {
    setSelectedCrop(value);
    setAlertActive(false);
  };
  
  const handleSetAlert = () => {
    if (selectedCrop && threshold) {
      const currentPrice = mockMarketData[selectedCrop].prices.slice(-1)[0].price;
      if (currentPrice >= Number(threshold)) {
        setAlertActive(true);
      } else {
        setAlertActive(false);
        // In a real app, this would set up a background listener/notification
      }
    }
  }

  const chartData = selectedCrop ? mockMarketData[selectedCrop].prices.map(p => ({...p, date: p.date.slice(5)})) : [];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Market Analysis & Price Tracking</h1>
        <p className="text-muted-foreground">
          Get AI-powered insights into market trends and set price alerts for your crops.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
        <div className="grid gap-6 lg:col-span-1">
          <Card>
            <form action={formAction}>
              <CardHeader>
                <CardTitle>Analyze Trends</CardTitle>
                <CardDescription>Select a crop to analyze its market trends.</CardDescription>
              </CardHeader>
              <CardContent>
                <Select name="crop" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a crop" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tomato">Tomato</SelectItem>
                    <SelectItem value="wheat">Wheat</SelectItem>
                    <SelectItem value="onion">Onion</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full">
                  <LineChart className="mr-2 h-4 w-4" /> Analyze
                </Button>
              </CardFooter>
            </form>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Price Alerts</CardTitle>
              <CardDescription>Get notified when a crop hits your target price.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select onValueChange={handleCropChange} value={selectedCrop || ''}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a crop" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tomato">Tomato</SelectItem>
                  <SelectItem value="wheat">Wheat</SelectItem>
                  <SelectItem value="onion">Onion</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative">
                <Label htmlFor="threshold" className="sr-only">Price Threshold</Label>
                <Input
                  id="threshold"
                  type="number"
                  placeholder="e.g., 65"
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                  disabled={!selectedCrop}
                  className="pl-7"
                />
                <span className="absolute left-2.5 top-2.5 text-sm text-muted-foreground">₹</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSetAlert} disabled={!selectedCrop || !threshold} className="w-full">
                <Bell className="mr-2 h-4 w-4" /> Set Alert
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="lg:col-span-2">
           <Card>
            <CardHeader>
              <CardTitle>Analysis & Price Chart</CardTitle>
              <CardDescription>
                {state?.crop ? `Showing results for ${state.crop}` : 'Select a crop to see its price chart and analysis.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {state?.data && (
                <Alert>
                  <Sparkles className="h-4 w-4" />
                  <AlertTitle>AI Trend Summary</AlertTitle>
                  <AlertDescription>
                    {state.data.trendSummary}
                  </AlertDescription>
                </Alert>
              )}
               {state?.error && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{state.error}</AlertDescription>
                </Alert>
              )}
              {alertActive && (
                <Alert className="border-primary text-primary">
                  <Target className="h-4 w-4 text-primary" />
                  <AlertTitle>Price Alert Triggered!</AlertTitle>
                  <AlertDescription>
                    {selectedCrop} has reached your target price of ₹{threshold}.
                  </AlertDescription>
                </Alert>
              )}
              <div className="h-[250px] w-full">
                <ChartContainer config={chartConfig} className="h-full w-full">
                  <AreaChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                      left: 12,
                      right: 12,
                      top: 10,
                    }}
                  >
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="date"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      tickFormatter={(value) => value}
                    />
                    <YAxis
                       tickLine={false}
                       axisLine={false}
                       tickMargin={8}
                       domain={['dataMin - 10', 'dataMax + 10']}
                     />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                    <Area
                      dataKey="price"
                      type="natural"
                      fill="var(--color-price)"
                      fillOpacity={0.4}
                      stroke="var(--color-price)"
                      stackId="a"
                    />
                  </AreaChart>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
