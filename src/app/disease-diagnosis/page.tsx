'use client';

import { useState, useActionState } from 'react';
import Image from 'next/image';
import { useFormStatus } from 'react-dom';
import { handleDiagnoseCrop } from './actions';
import type { DiagnoseCropDiseaseOutput } from '@/ai/flows/diagnose-crop-disease';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertTriangle, Sparkles, ShieldCheck, ListChecks, Stethoscope, Volume2 } from 'lucide-react';

const initialState: {
  data?: DiagnoseCropDiseaseOutput;
  error?: string;
} | null = null;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Stethoscope className="mr-2 h-4 w-4" />}
      Diagnose Crop
    </Button>
  );
}

export default function DiseaseDiagnosisPage() {
  const [state, formAction] = useActionState(handleDiagnoseCrop, initialState);
  const [preview, setPreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold font-headline mb-2">Crop Disease Diagnosis</h1>
        <p className="text-muted-foreground mb-6">
          Upload an image of your crop to get an AI-powered diagnosis.
        </p>
        <Card>
          <form action={formAction}>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="image">Crop Image</Label>
                  <Input id="image" name="image" type="file" accept="image/*" required onChange={handleImageChange} />
                </div>
                {preview && (
                  <div className="relative w-full h-48 rounded-md overflow-hidden border">
                    <Image src={preview} alt="Crop preview" layout="fill" objectFit="cover" />
                  </div>
                )}
                <div>
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="e.g., 'My tomato plant leaves have yellow spots and are wilting.'"
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>
      </div>

      <div className="lg:col-span-3">
        <div className="sticky top-20">
          {!state && (
             <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-lg border border-dashed">
                <Sparkles className="h-16 w-16 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">Diagnosis results will appear here</p>
            </div>
          )}

          {state?.error && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                    {state.error}
                </AlertDescription>
            </Alert>
          )}

          {state?.data && (
            <Card className="bg-background">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                    <Stethoscope className="text-primary"/> Diagnosis Report
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2"><ShieldCheck/>Identification</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <p><strong>Common Name:</strong> {state.data.identification.commonName}</p>
                        <p><strong>Is it a crop?</strong> {state.data.identification.isCrop ? 'Yes' : 'No'}</p>
                        <p><strong>Confidence:</strong> {(state.data.identification.confidence * 100).toFixed(2)}%</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2"><ListChecks/>Diagnosis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p><strong>Health Status:</strong> {state.data.diagnosis.isHealthy ? 
                            <span className="text-green-600 font-semibold">Healthy</span> : 
                            <span className="text-destructive font-semibold">Not Healthy</span>
                        }</p>
                        <p><strong>Identified Disease:</strong> {state.data.diagnosis.disease || 'None'}</p>
                        {!state.data.diagnosis.isHealthy && (
                             <p><strong>Diagnosis Confidence:</strong> {(state.data.diagnosis.diagnosisConfidence * 100).toFixed(2)}%</p>
                        )}
                        <div>
                            <h4 className="font-semibold mb-2">{state.data.diagnosis.isHealthy ? 'General Care Tips:' : 'Suggested Treatments:'}</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {state.data.diagnosis.suggestedTreatments.length > 0 ? (
                                    state.data.diagnosis.suggestedTreatments.map((treatment, index) => (
                                        <li key={index}>{treatment}</li>
                                    ))
                                ) : (
                                    <li>No specific suggestions provided.</li>
                                )}
                            </ul>
                        </div>
                        {state.data.diagnosisAudioUri && (
                            <div className="pt-4">
                                <h4 className="font-semibold mb-2 flex items-center gap-2">
                                    <Volume2 className="h-5 w-5" />
                                    Audio Summary
                                </h4>
                                <audio controls className="w-full">
                                    <source src={state.data.diagnosisAudioUri} type="audio/wav" />
                                    Your browser does not support the audio element.
                                </audio>
                            </div>
                        )}
                    </CardContent>
                </Card>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
