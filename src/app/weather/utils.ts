import type { LucideIcon } from "lucide-react";
import { Cloud, CloudRain, CloudSun, Sun } from "lucide-react";

export const getWeatherIcon = (condition: string): LucideIcon => {
    const lowerCaseCondition = condition.toLowerCase();
    if (lowerCaseCondition.includes('rain') || lowerCaseCondition.includes('storm')) return CloudRain;
    if (lowerCaseCondition.includes('cloud')) return Cloud;
    if (lowerCaseCondition.includes('sun')) return Sun;
    return CloudSun;
};
