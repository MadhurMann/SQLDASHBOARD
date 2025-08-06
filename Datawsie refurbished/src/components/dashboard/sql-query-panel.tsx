
'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '../ui/skeleton';
import { Play, ArrowLeft } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import { ScrollArea } from '../ui/scroll-area';

const mockSqlData = [
  { id: 1, product: 'Widget A', sales: 150, region: 'North' },
  { id: 2, product: 'Widget B', sales: 200, region: 'South' },
  { id: 3, product: 'Gadget C', sales: 90, region: 'North' },
];

type SqlResult = typeof mockSqlData;

// Mock API call
const runSqlQuery = async (query: string): Promise<SqlResult> => {
  console.log('Running SQL Query:', query);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockSqlData);
    }, 1000);
  });
};

export default function SqlQueryPanel() {
  const [query, setQuery] = useState('SELECT * FROM sales_data WHERE region = \'North\';');
  const { addLog, setActiveView } = useDashboardStore();
  
  const { mutate, data, isPending, error } = useMutation({
    mutationFn: runSqlQuery,
    onSuccess: (_, variables) => {
      addLog({ type: 'sql', query: variables });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      mutate(query);
    }
  };

  return (
    <div className="grid h-full grid-rows-[auto,1fr] gap-6 p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>SQL Query</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setActiveView('overview')}>
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back to Dashboard</span>
            </Button>
          </div>
          <CardDescription>Execute a SQL query against the database.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea
              placeholder="SELECT * FROM users;"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-h-[150px] font-code"
            />
            <Button type="submit" disabled={isPending || !query.trim()}>
              {isPending ? 'Running...' : 'Run Query'}
              <Play className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Results</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            {isPending && (
               <div className="space-y-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            )}
            {error && <p className="text-destructive">An error occurred: {error.message}</p>}
            {data && (
              <Table>
                <TableHeader>
                  <TableRow>
                    {Object.keys(data[0]).map((key) => (
                      <TableHead key={key}>{key}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((row) => (
                    <TableRow key={row.id}>
                      {Object.values(row).map((value, index) => (
                        <TableCell key={index}>{value}</TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
             {!data && !isPending && !error && (
              <p className="text-muted-foreground">Query results will appear here.</p>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
