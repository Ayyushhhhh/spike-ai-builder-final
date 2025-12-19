import { BrainCircuit } from 'lucide-react';
import QueryForm from '@/components/query-form';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 lg:p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between text-sm lg:flex">
      </div>

      <div className="relative flex flex-col place-items-center before:absolute before:h-[300px] before:w-full before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-full after:translate-x-1/3 after:bg-gradient-conic after:from-accent after:via-primary after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-primary/10 before:dark:opacity-10 after:dark:from-accent/90 after:dark:via-accent/40 after:dark:opacity-40 sm:before:w-[480px] sm:after:w-[240px] before:lg:h-[360px]">
        <div className="flex items-center gap-4 mb-8 text-center">
           <BrainCircuit className="h-16 w-16 text-primary" />
           <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground font-headline">
              InsightFlow
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Your AI-powered analytics and SEO assistant.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-3xl mt-8">
        <QueryForm />
      </div>
    </main>
  );
}
