'use client';

import { useActionState } from 'react';
import { handleFindSchemes } from './actions';
import type { RecommendAgriculturalSchemesOutput } from '@/ai/flows/recommend-agricultural-schemes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertTriangle, Sparkles, Handshake, Search } from 'lucide-react';

const initialState: {
  data?: RecommendAgriculturalSchemesOutput;
  error?: string;
} | null = null;

export default function SchemesPage() {
  const [state, formAction] = useActionState(handleFindSchemes, initialState);

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold font-headline mb-2">Scheme Navigator</h1>
        <p className="text-muted-foreground mb-6">
          Tell us about your farm to find relevant government schemes.
        </p>
        <Card>
          <form action={formAction}>
            <CardContent className="pt-6 space-y-4">
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g., 'Nashik, Maharashtra'"
                  required
                />
              </div>
              <div>
                <Label htmlFor="profile">Farmer Profile</Label>
                <Textarea
                  id="profile"
                  name="profile"
                  placeholder="Describe your farm. e.g., 'I have a 5-acre farm, primarily growing grapes and onions. My annual income is around 3,00,000 Rupees. I am looking for subsidies on irrigation equipment.'"
                  required
                  rows={6}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">
                <Search className="mr-2 h-4 w-4" /> Find Schemes
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>

      <div className="lg:col-span-3">
        <div className="sticky top-20">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Handshake className="text-primary"/>Recommended Schemes</CardTitle>
                    <CardDescription>Based on your profile, here are some schemes you might be interested in.</CardDescription>
                </CardHeader>
                <CardContent>
                    {!state && (
                        <div className="flex flex-col items-center justify-center h-full min-h-[300px] bg-card rounded-lg border border-dashed">
                            <Sparkles className="h-16 w-16 text-muted-foreground/50 mb-4" />
                            <p className="text-muted-foreground">Recommendations will appear here</p>
                        </div>
                    )}
                     {state?.error && (
                        <Alert variant="destructive">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{state.error}</AlertDescription>
                        </Alert>
                    )}
                    {state?.data && (
                        <div>
                            <Alert className="mb-4">
                                <Sparkles className="h-4 w-4" />
                                <AlertTitle>AI-Powered Reasoning</AlertTitle>
                                <AlertDescription>
                                    {state.data.reasoning}
                                </AlertDescription>
                            </Alert>
                            <Accordion type="single" collapsible className="w-full">
                                {state.data.recommendedSchemes.map((scheme, index) => (
                                    <AccordionItem value={`item-${index}`} key={index}>
                                        <AccordionTrigger>{scheme}</AccordionTrigger>
                                        <AccordionContent>
                                        Further details about the {scheme} would be displayed here, including eligibility, benefits, and how to apply.
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
