
'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { llmQueryWithDatabase } from '@/ai/flows/llm-query-tool';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '../ui/skeleton';
import { BrainCircuit, Sparkles, ArrowLeft } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import { ScrollArea } from '../ui/scroll-area';

export default function LlmQueryPanel() {
  const [prompt, setPrompt] = useState('');
  const { addLog, setActiveView } = useDashboardStore();

  const { mutate, data, isPending, error } = useMutation({
    mutationFn: llmQueryWithDatabase,
    onSuccess: (data, variables) => {
      addLog({ type: 'llm', query: variables.prompt });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      mutate({ prompt });
    }
  };

  return (
    <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-2 p-6">
      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>LLM Prompt</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setActiveView('overview')}>
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back to Dashboard</span>
            </Button>
          </div>
          <CardDescription>Ask the AI a question in natural language.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col">
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col space-y-4">
            <Textarea
              placeholder="e.g., 'Show me the total number of orders from John Doe'"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1 font-code"
            />
            <Button type="submit" disabled={isPending || !prompt.trim()} className="w-fit">
              {isPending ? 'Thinking...' : 'Ask AI'}
              <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BrainCircuit className="h-5 w-5" />
            AI Response
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="prose prose-invert max-w-none text-foreground pr-4">
              {isPending && (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[80%]" />
                  <Skeleton className="h-4 w-[60%]" />
                </div>
              )}
              {error && <p className="text-destructive">An error occurred: {error.message}</p>}
              {data && (
                  <p>{data}</p>
              )}
              {!data && !isPending && !error && (
                <p className="text-muted-foreground">The AI's response will appear here.</p>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
