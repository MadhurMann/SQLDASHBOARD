
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Database, ArrowLeft } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useDashboardStore } from '@/lib/store';
import { Button } from '../ui/button';

export default function LogsPanel() {
  const { logs, setActiveView } = useDashboardStore();

  const getIcon = (type: 'sql' | 'llm') => {
    if (type === 'sql') {
      return <Database className="h-5 w-5 text-primary" />;
    }
    return <BrainCircuit className="h-5 w-5 text-accent" />;
  };

  return (
    <div className="p-6 h-full">
      <Card className="h-full">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Query Logs</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setActiveView('overview')}>
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back to Dashboard</span>
            </Button>
          </div>
          <CardDescription>A list of your recent queries.</CardDescription>
        </CardHeader>
        <CardContent>
          {logs.length === 0 ? (
            <p className="text-muted-foreground">Your query logs will appear here.</p>
          ) : (
            <ul className="space-y-4">
              {logs.map((log, i) => (
                <li key={i} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50">
                  <div className="flex-shrink-0">{getIcon(log.type)}</div>
                  <div className="flex-grow">
                    <p className="font-code text-sm truncate">{log.query}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(log.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
