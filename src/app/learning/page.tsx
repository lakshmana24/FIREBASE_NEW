'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { learningModules, type LearningModule } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlayCircle, Loader2, AlertCircle } from 'lucide-react';
import { handleGenerateAudio } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function LearningPage() {
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedModule && selectedModule.type === 'Audio') {
      const generateAudio = async () => {
        setIsGeneratingAudio(true);
        setAudioSrc(null);
        setAudioError(null);
        const result = await handleGenerateAudio(selectedModule.description);
        if (result.data) {
          setAudioSrc(result.data.audioDataUri);
        } else {
          setAudioError(result.error || 'Failed to generate audio.');
        }
        setIsGeneratingAudio(false);
      };
      generateAudio();
    }
  }, [selectedModule]);

  const handleDialogChange = (open: boolean) => {
    if (!open) {
      setSelectedModule(null);
      setAudioSrc(null);
      setIsGeneratingAudio(false);
      setAudioError(null);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Learning Center</h1>
        <p className="text-muted-foreground">
          Empower yourself with knowledge. Browse our collection of learning modules.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {learningModules.map((module, index) => {
          const Icon = module.icon;
          return (
            <Card key={index} className="flex flex-col overflow-hidden group">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  <Image
                    src={module.image}
                    alt={module.title}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={module.aiHint}
                  />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                   <Badge variant="secondary" className="absolute top-3 right-3 flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" />
                    {module.type}
                   </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <CardTitle className="mb-2 text-lg">{module.title}</CardTitle>
                <CardDescription>{module.description}</CardDescription>
              </CardContent>
              <CardFooter>
                 <Button
                    variant="link"
                    className="p-0 text-sm font-semibold text-primary hover:underline"
                    onClick={() => setSelectedModule(module)}
                  >
                    {module.type === 'Video' ? 'Watch Now' : module.type === 'Audio' ? 'Listen Now' : 'Read More'}
                 </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {selectedModule && (
        <Dialog open={!!selectedModule} onOpenChange={handleDialogChange}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{selectedModule.title}</DialogTitle>
              <DialogDescription>{selectedModule.description}</DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              {selectedModule.type === 'Video' && (
                <div className="relative aspect-video w-full bg-slate-200 rounded-md overflow-hidden">
                    <Image src="https://placehold.co/1280x720.png" alt="Video placeholder" layout="fill" objectFit="cover" data-ai-hint="farming video" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <PlayCircle className="h-20 w-20 text-white/70" />
                    </div>
                </div>
              )}
              {selectedModule.type === 'Audio' && (
                <div className="p-4 bg-secondary rounded-md min-h-[100px] flex items-center justify-center">
                  {isGeneratingAudio && (
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <Loader2 className="h-8 w-8 animate-spin" />
                          <p>Generating narration...</p>
                      </div>
                  )}
                  {audioError && (
                      <Alert variant="destructive" className="w-full">
                          <AlertCircle className="h-4 w-4" />
                          <AlertTitle>Error</AlertTitle>
                          <AlertDescription>
                              {audioError}
                          </AlertDescription>
                      </Alert>
                  )}
                  {audioSrc && !isGeneratingAudio && (
                      <audio controls autoPlay className="w-full">
                          <source src={audioSrc} type="audio/wav" />
                          Your browser does not support the audio element.
                      </audio>
                  )}
                </div>
              )}
              {selectedModule.type === 'Infographic' && (
                <div className="relative w-full min-h-[600px] rounded-md overflow-hidden border">
                    <Image src={selectedModule.image} alt={selectedModule.title} layout="fill" objectFit="contain" className="p-4"/>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
