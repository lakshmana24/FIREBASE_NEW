import { Sun, Cloud, CloudRain, CloudSun, BookOpen, Mic, PlayCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const weatherData = {
  current: {
    temp: 28,
    condition: 'Sunny with light clouds',
    icon: CloudSun,
    remedy: 'Good day for planting. Ensure consistent watering for young saplings.'
  },
  forecast: [
    { day: 'Tue', temp: 30, icon: Sun },
    { day: 'Wed', temp: 29, icon: CloudSun },
    { day: 'Thu', temp: 25, icon: CloudRain },
    { day: 'Fri', temp: 27, icon: Cloud },
    { day: 'Sat', temp: 31, icon: Sun },
  ],
};

export const deadlineReminders = [
  { title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)', date: 'July 31, 2024' },
  { title: 'Kisan Credit Card (KCC) renewal', date: 'August 15, 2024' },
  { title: 'Soil Health Card Scheme application', date: 'September 1, 2024' },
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

export const mockMarketData = {
    tomato: {
        prices: [
            { date: '2024-07-01', price: 50 },
            { date: '2024-07-02', price: 52 },
            { date: '2024-07-03', price: 51 },
            { date: '2024-07-04', price: 55 },
            { date: '2024-07-05', price: 58 },
            { date: '2024-07-06', price: 57 },
            { date: '2024-07-07', price: 60 },
        ],
        stringified: "Recent prices for tomatoes (per kg): Day 1: ₹50, Day 2: ₹52, Day 3: ₹51, Day 4: ₹55, Day 5: ₹58, Day 6: ₹57, Day 7: ₹60. There's a noticeable upward trend in prices over the last week, indicating strong demand or potential supply shortages. The current market is favorable for sellers."
    },
    wheat: {
        prices: [
            { date: '2024-07-01', price: 2200 },
            { date: '2024-07-02', price: 2210 },
            { date: '2024-07-03', price: 2205 },
            { date: '2024-07-04', price: 2225 },
            { date: '2024-07-05', price: 2230 },
            { date: '2024-07-06', price: 2220 },
            { date: '2024-07-07', price: 2240 },
        ],
        stringified: "Recent prices for wheat (per quintal): Day 1: ₹2200, Day 2: ₹2210, Day 3: ₹2205, Day 4: ₹2225, Day 5: ₹2230, Day 6: ₹2220, Day 7: ₹2240. The price of wheat is showing slow but steady growth. Government procurement policies might be influencing this stability. The market is stable."
    },
    onion: {
        prices: [
            { date: '2024-07-01', price: 30 },
            { date: '2024-07-02', price: 35 },
            { date: '2024-07-03', price: 32 },
            { date: '2024-07-04', price: 40 },
            { date: '2024-07-05', price: 45 },
            { date: '2024-07-06', price: 42 },
            { date: '2024-07-07', price: 48 },
        ],
        stringified: "Recent prices for onions (per kg): Day 1: ₹30, Day 2: ₹35, Day 3: ₹32, Day 4: ₹40, Day 5: ₹45, Day 6: ₹42, Day 7: ₹48. Onion prices are volatile but trending upwards significantly. Seasonal demand and storage levels are likely key factors. High potential for profit for farmers holding stock."
    }
};

export const mockWebCrawledSchemes = `
Available Schemes:
1. Pradhan Mantri Fasal Bima Yojana (PMFBY): A crop insurance scheme to provide financial support to farmers suffering crop loss/damage arising out of unforeseen events. Eligibility: All farmers including sharecroppers and tenant farmers growing notified crops in the notified areas are eligible. Location: Nationwide.
2. Kisan Credit Card (KCC): Provides farmers with timely access to credit for their cultivation and other needs. Eligibility: All farmers, oral lessees, and tenant farmers. Location: Nationwide.
3. Pradhan Mantri Kisan Samman Nidhi (PM-KISAN): An income support scheme where all small and marginal landholding farmer families get up to ₹6,000 per year. Eligibility: Small and marginal farmers with cultivable landholding up to 2 hectares. Location: Nationwide.
4. Soil Health Card Scheme: A scheme to help farmers understand the nutrient status of their soil and get recommendations on the dosage of nutrients to be applied for improving soil health and its fertility. Eligibility: All farmers. Location: Nationwide.
5. Paramparagat Krishi Vikas Yojana (PKVY): Promotes organic farming. Farmers are encouraged to form groups or clusters and are given financial assistance. Eligibility: Farmers in a cluster of 50 acres. Location: Specific clusters across India.
`;
