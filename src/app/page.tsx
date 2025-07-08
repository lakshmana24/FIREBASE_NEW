'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bell, Calendar, CloudSun, Sprout, LineChart, Handshake, BookOpen } from 'lucide-react';
import { deadlineReminders } from '@/lib/mock-data';
import { getDashboardWeather } from '@/app/weather/actions';
import type { GetWeatherForecastOutput } from '@/ai/flows/get-weather-forecast';
import { getWeatherIcon } from '@/app/weather/utils';
import { Skeleton } from '@/components/ui/skeleton';


const quickLinks = [
    { href: '/disease-diagnosis', label: 'Diagnose Crop Disease', icon: Sprout },
    { href: '/market-analysis', label: 'Analyze Market Trends', icon: LineChart },
    { href: '/schemes', label: 'Find Government Schemes', icon: Handshake },
    { href: '/learning', label: 'Visit Learning Center', icon: BookOpen },
]

export default function Dashboard() {
  const [greeting, setGreeting] = useState('Welcome back');
  const [weather, setWeather] = useState<GetWeatherForecastOutput['weather']['current'] | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [location, setLocation] = useState('Delhi');
  const [weatherError, setWeatherError] = useState<string | null>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good morning');
    } else if (hour < 18) {
      setGreeting('Good afternoon');
    } else {
      setGreeting('Good evening');
    }

    const fetchWeatherForLocation = async (loc: string) => {
        setWeatherLoading(true);
        setWeatherError(null);
        setWeather(null);
        const result = await getDashboardWeather(loc);
        if (result.data) {
            setWeather(result.data.weather.current);
        } else {
            setWeatherError(result.error || 'Could not load weather data.');
        }
        setWeatherLoading(false);
    };

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // In a real app, you would use reverse geocoding.
                // For this demo, we'll just use a placeholder.
                const userLocation = "Your Location";
                setLocation(userLocation);
                fetchWeatherForLocation(userLocation);
            },
            () => {
                // User denied permission or an error occurred
                setLocation('Delhi');
                fetchWeatherForLocation('Delhi');
            }
        );
    } else {
        // Geolocation not supported
        setLocation('Delhi');
        fetchWeatherForLocation('Delhi');
    }
  }, []);

  const WeatherIcon = weather ? getWeatherIcon(weather.condition) : CloudSun;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          {greeting}, Farmer!
        </h1>
        <p className="text-muted-foreground">
          Here's your farm's overview for today.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {quickLinks.map(link => {
                const Icon = link.icon;
                return (
                    <Link href={link.href} key={link.href}>
                        <Button variant="outline" className="w-full h-20 justify-start p-4 text-left">
                           <div className="flex items-center gap-4">
                                <div className="p-3 rounded-md bg-secondary">
                                    <Icon className="w-6 h-6 text-secondary-foreground" />
                                </div>
                                <span>{link.label}</span>
                           </div>
                        </Button>
                    </Link>
                )
            })}
          </CardContent>
        </Card>
        
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Weather in {location}</CardTitle>
                    <CloudSun className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {weatherLoading ? (
                        <div className="flex items-center gap-4">
                            <Skeleton className="w-12 h-12 rounded-full" />
                            <div>
                                <Skeleton className="h-8 w-16 mb-1" />
                                <Skeleton className="h-4 w-24" />
                            </div>
                        </div>
                    ) : weather ? (
                        <div className="flex items-center gap-4">
                            <WeatherIcon className="w-12 h-12 text-primary"/>
                            <div>
                                <div className="text-2xl font-bold">{weather.temp}°C</div>
                                <p className="text-xs text-muted-foreground">
                                {weather.condition}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-xs text-muted-foreground">{weatherError || 'Could not load weather data.'}</p>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Deadline Reminders</CardTitle>
                    <CardDescription>Don't miss these important dates.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                    {deadlineReminders.map((reminder, index) => (
                        <li key={index} className="flex items-start gap-4">
                            <div className="p-2 mt-1 bg-secondary rounded-full">
                                <Calendar className="h-4 w-4 text-secondary-foreground" />
                            </div>
                            <div>
                                <p className="font-semibold">{reminder.title}</p>
                                <p className="text-sm text-muted-foreground">
                                Due: {reminder.date}
                                </p>
                            </div>
                        </li>
                    ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
