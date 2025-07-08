'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, CloudSun, Sparkles } from 'lucide-react';
import { getDashboardWeather } from './actions';
import type { GetWeatherForecastOutput } from '@/ai/flows/get-weather-forecast';
import { getWeatherIcon } from './utils';
import { Skeleton } from '@/components/ui/skeleton';

export default function WeatherPage() {
  const [weatherData, setWeatherData] = useState<GetWeatherForecastOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async (loc: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await getDashboardWeather(loc);
            if (result.data) {
                setWeatherData(result.data);
            } else {
                setError(result.error || 'An unknown error occurred.');
            }
        } catch(e) {
            const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
            setError(`Failed to get weather: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you would use reverse geocoding.
          // For this demo, we'll just use a placeholder.
          const userLocation = 'Your Location';
          setLocation(userLocation);
          fetchWeather(userLocation);
        },
        (geoError) => {
          console.error("Error getting location", geoError);
          setError("Could not get your location. Please grant permission and refresh. Displaying weather for Delhi instead.");
          setLocation('Delhi');
          fetchWeather('Delhi');
        }
      );
    } else {
      setError("Geolocation is not supported by your browser. Displaying weather for Delhi instead.");
      setLocation('Delhi');
      fetchWeather('Delhi');
    }
  }, []);

  const current = weatherData?.weather.current;
  const forecast = weatherData?.weather.forecast;
  const remedy = weatherData?.remedy;
  const CurrentWeatherIcon = current ? getWeatherIcon(current.condition) : CloudSun;
  
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Weather Alerts & Forecast</h1>
        <p className="text-muted-foreground">
          Showing weather for {location || 'your location'}. Grant location access for accurate forecasts.
        </p>
      </div>
      
      {isLoading && (
        <div className="grid gap-6 lg:grid-cols-3">
             <Card className="lg:col-span-2">
                <CardHeader>
                    <Skeleton className="h-7 w-48" />
                    <Skeleton className="h-5 w-64" />
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row items-center gap-8">
                    <div className="flex items-center gap-4">
                        <Skeleton className="w-24 h-24 rounded-full" />
                        <div>
                           <Skeleton className="h-16 w-32" />
                        </div>
                    </div>
                    <div className="flex-1 w-full">
                       <Skeleton className="h-24 w-full" />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <Skeleton className="h-7 w-32" />
                    <Skeleton className="h-5 w-40" />
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {[...Array(5)].map((_, index) => (
                            <li key={index} className="flex items-center justify-between">
                                <Skeleton className="h-6 w-12" />
                                <Skeleton className="h-6 w-6 rounded-full" />
                                <Skeleton className="h-6 w-12" />
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      )}

      {error && !isLoading && (
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!isLoading && !error && weatherData && current && forecast && (
        <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Today's Weather: {current.condition}</CardTitle>
                    <CardDescription>Here's what's happening right now in {location}.</CardDescription>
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
