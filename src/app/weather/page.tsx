'use client';

import { useActionState, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertTriangle, CloudSun, Loader2, Search, Sparkles, MapPin } from 'lucide-react';
import { handleGetWeather } from './actions';
import type { GetWeatherForecastOutput } from '@/ai/flows/get-weather-forecast';
import { getWeatherIcon } from './utils';

const initialState: {
  data?: GetWeatherForecastOutput;
  error?: string;
} | null = null;

export default function WeatherPage() {
  const [state, formAction, isPending] = useActionState(handleGetWeather, initialState);
  const [locationInput, setLocationInput] = useState('');

  const handleUseMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you would use reverse geocoding.
          // For this demo, we'll just use a placeholder.
          setLocationInput('Your Location');
        },
        (error) => {
          console.error("Error getting location", error);
          alert("Could not get your location. Please enter it manually.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const current = state?.data?.weather.current;
  const forecast = state?.data?.weather.forecast;
  const remedy = state?.data?.remedy;
  const CurrentWeatherIcon = current ? getWeatherIcon(current.condition) : CloudSun;
  
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Weather Alerts & Forecast</h1>
        <p className="text-muted-foreground">
          Enter your location to get a personalized weather forecast and AI-powered advice.
        </p>
      </div>

      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Get Forecast</CardTitle>
            <CardDescription>Find out the weather forecast for your area.</CardDescription>
          </CardHeader>
          <CardContent>
            <Label htmlFor="location">Location</Label>
            <div className="flex flex-col sm:flex-row gap-2">
                <Input 
                  id="location" 
                  name="location" 
                  placeholder="e.g., 'Pune, Maharashtra'" 
                  required 
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  className="flex-grow"
                />
                <Button type="button" variant="outline" onClick={handleUseMyLocation} className="shrink-0">
                    <MapPin className="mr-2 h-4 w-4" />
                    Use my location
                </Button>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending || !locationInput}>
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
              Get Weather
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      {state?.error && (
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {!state?.data && !state?.error && !isPending && (
        <div className="flex flex-col items-center justify-center min-h-[300px] bg-card rounded-lg border border-dashed text-center p-4">
            <CloudSun className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground">Your weather forecast will appear here.</p>
        </div>
      )}

      {state?.data && current && forecast && (
        <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Today's Weather: {current.condition}</CardTitle>
                    <CardDescription>Here's what's happening right now in your area.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row items-center gap-8">
                    <div className="flex items-center gap-4">
                        <CurrentWeatherIcon className="w-24 h-24 text-primary" />
                        <div>
                            <p className="text-6xl font-bold">{current.temp}°C</p>
                        </div>
                    </div>
                    {remedy && (
                        <Alert className="flex-1">
                            <Sparkles className="h-4 w-4" />
                            <AlertTitle>AI-Powered Suggestion</AlertTitle>
                            <AlertDescription>
                                {remedy}
                            </AlertDescription>
                        </Alert>
                    )}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>5-Day Forecast</CardTitle>
                    <CardDescription>Plan your week ahead.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {forecast.map((day, index) => {
                            const DayIcon = getWeatherIcon(day.condition);
                            return (
                                <li key={index} className="flex items-center justify-between">
                                    <p className="font-semibold w-12">{day.day}</p>
                                    <div className="flex items-center gap-2 text-muted-foreground" title={day.condition}>
                                        <DayIcon className="w-6 h-6"/>
                                    </div>
                                    <p className="font-bold w-12 text-right">{day.temp}°C</p>
                                </li>
                            )
                        })}
                    </ul>
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
