import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { weatherData } from '@/lib/mock-data';
import { AlertTriangle } from 'lucide-react';

export default function WeatherPage() {
  const { current, forecast } = weatherData;
  const CurrentWeatherIcon = current.icon;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Weather Alerts & Forecast</h1>
        <p className="text-muted-foreground">
          Stay ahead of the weather to protect your crops.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Today's Weather: {current.condition}</CardTitle>
            <CardDescription>Here's what's happening right now.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row items-center gap-8">
            <div className="flex items-center gap-4">
              <CurrentWeatherIcon className="w-24 h-24 text-primary" />
              <div>
                <p className="text-6xl font-bold">{current.temp}°C</p>
              </div>
            </div>
            <Alert className="flex-1">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Remedy Suggestion</AlertTitle>
              <AlertDescription>
                {current.remedy}
              </AlertDescription>
            </Alert>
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
                        const DayIcon = day.icon;
                        return (
                             <li key={index} className="flex items-center justify-between">
                                <p className="font-semibold w-12">{day.day}</p>
                                <div className="flex items-center gap-2 text-muted-foreground">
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
    </div>
  );
}
