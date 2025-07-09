import { Sun, Cloud, CloudRain, CloudSun, BookOpen, Mic, PlayCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { subDays, format, addMonths, endOfMonth, setDate } from 'date-fns';

// Use a fixed date to prevent hydration errors between server and client rendering.
const today = new Date('2024-07-15T12:00:00Z');

export const deadlineReminders = [
  { title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)', date: format(endOfMonth(today), 'MMMM d, yyyy') },
  { title: 'Kisan Credit Card (KCC) renewal', date: format(setDate(addMonths(today, 1), 15), 'MMMM d, yyyy') },
  { title: 'Soil Health Card Scheme application', date: format(setDate(addMonths(today, 2), 1), 'MMMM d, yyyy') },
];

export type LearningModule = {
    title: string;
    description: string;
    type: 'Video' | 'Audio' | 'Infographic';
    icon: LucideIcon;
    image: string;
    aiHint: string;
};

export const learningModules: LearningModule[] = [
  {
    title: 'Modern Drip Irrigation Techniques',
    description: 'Learn how to save water and increase yield with efficient irrigation.',
    type: 'Video',
    icon: PlayCircle,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'drip irrigation',
  },
  {
    title: 'Organic Pesticide Preparation',
    description: 'A step-by-step audio guide to creating safe and effective pesticides at home.',
    type: 'Audio',
    icon: Mic,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'organic farming',
  },
  {
    title: 'Crop Rotation for Soil Health',
    description: 'An easy-to-understand infographic on the benefits of crop rotation.',
    type: 'Infographic',
    icon: BookOpen,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'crop rotation',
  },
  {
    title: 'Understanding Market Price Fluctuations',
    description: 'Expert analysis on how to read market trends and sell at the right time.',
    type: 'Video',
    icon: PlayCircle,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'farmers market',
  },
  {
    title: 'Guide to Government Schemes',
    description: 'An audio podcast explaining the benefits and application process for popular schemes.',
    type: 'Audio',
    icon: Mic,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'government building',
  },
  {
    title: 'Weather-proofing Your Farm',
    description: 'Visual tips and tricks to protect your crops from extreme weather conditions.',
    type: 'Infographic',
    icon: BookOpen,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'farm storm',
  },
];

const generatePriceData = (prices: number[]) => {
  return prices.map((price, i) => ({
    date: format(subDays(today, prices.length - 1 - i), 'yyyy-MM-dd'),
    price,
  }));
};

const tomatoPrices = [50, 52, 51, 55, 58, 57, 60];
const wheatPrices = [2200, 2210, 2205, 2225, 2230, 2220, 2240];
const onionPrices = [30, 35, 32, 40, 45, 42, 48];

export const mockMarketData = {
    tomato: {
        prices: generatePriceData(tomatoPrices),
        stringified: `Recent prices for tomatoes (per kg) over the last 7 days show an upward trend, starting at ${tomatoPrices[0]} and ending at ${tomatoPrices[6]} Rupees. This indicates strong demand or potential supply shortages, making the current market favorable for sellers.`
    },
    wheat: {
        prices: generatePriceData(wheatPrices),
        stringified: `Recent prices for wheat (per quintal) over the last 7 days show slow but steady growth, from ${wheatPrices[0]} to ${wheatPrices[6]} Rupees. Government procurement policies might be influencing this stability. The market is stable.`
    },
    onion: {
        prices: generatePriceData(onionPrices),
        stringified: `Recent prices for onions (per kg) over the last 7 days are volatile but trending upwards significantly, moving from ${onionPrices[0]} to ${onionPrices[6]} Rupees. Seasonal demand and storage levels are likely key factors. High potential for profit for farmers holding stock.`
    }
};

export const mockWebCrawledSchemes = `
Available Schemes:
1. Pradhan Mantri Fasal Bima Yojana (PMFBY): A crop insurance scheme to provide financial support to farmers suffering crop loss/damage arising out of unforeseen events. Eligibility: All farmers including sharecroppers and tenant farmers growing notified crops in the notified areas are eligible. Location: Nationwide.
2. Kisan Credit Card (KCC): Provides farmers with timely access to credit for their cultivation and other needs. Eligibility: All farmers, oral lessees, and tenant farmers. Location: Nationwide.
3. Pradhan Mantri Kisan Samman Nidhi (PM-KISAN): An income support scheme where all small and marginal landholding farmer families get up to 6,000 Rupees per year. Eligibility: Small and marginal farmers with cultivable landholding up to 2 hectares. Location: Nationwide.
4. Soil Health Card Scheme: A scheme to help farmers understand the nutrient status of their soil and get recommendations on the dosage of nutrients to be applied for improving soil health and its fertility. Eligibility: All farmers. Location: Nationwide.
5. Paramparagat Krishi Vikas Yojana (PKVY): Promotes organic farming. Farmers are encouraged to form groups or clusters and are given financial assistance. Eligibility: Farmers in a cluster of 50 acres. Location: Specific clusters across India.
`;
