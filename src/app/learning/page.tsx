import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { learningModules } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';

export default function LearningPage() {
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
                 <button className="text-sm font-semibold text-primary hover:underline">
                    {module.type === 'Video' ? 'Watch Now' : module.type === 'Audio' ? 'Listen Now' : 'Read More'}
                 </button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
