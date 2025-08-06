
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, Cell, XAxis, YAxis } from 'recharts';
import { useDashboardStore } from '@/lib/store';
import { Button } from '../ui/button';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';

const barChartData = [
  { month: 'January', sales: 1200 },
  { month: 'February', sales: 1800 },
  { month: 'March', sales: 2200 },
  { month: 'April', sales: 2780 },
  { month: 'May', sales: 1890 },
  { month: 'June', sales: 2390 },
];

const lineChartData = [
  { date: '2023-01', users: 240 },
  { date: '2023-02', users: 300 },
  { date: '2023-03', users: 200 },
  { date: '2023-04', users: 278 },
  { date: '2023-05', users: 189 },
  { date: '2023-06', users: 239 },
];

const pieChartData = [
    { name: 'North', value: 400, fill: 'var(--color-north)' },
    { name: 'South', value: 300, fill: 'var(--color-south)' },
    { name: 'East', value: 300, fill: 'var(--color-east)' },
    { name: 'West', value: 200, fill: 'var(--color-west)' },
];
  

const chartConfig = {
  sales: {
    label: 'Sales',
    color: 'hsl(var(--primary))',
  },
  users: {
    label: 'Users',
    color: 'hsl(var(--accent))',
  },
  north: { label: 'North', color: 'hsl(var(--chart-1))' },
  south: { label: 'South', color: 'hsl(var(--chart-2))' },
  east: { label: 'East', color: 'hsl(var(--chart-3))' },
  west: { label: 'West', color: 'hsl(var(--chart-4))' },
};

type ChartType = 'bar' | 'line' | 'pie';

function BarChartCard() {
    return (
        <Card>
            <CardHeader>
            <CardTitle>Monthly Sales</CardTitle>
            <CardDescription>A bar chart showing sales per month.</CardDescription>
            </CardHeader>
            <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <BarChart data={barChartData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
                </BarChart>
            </ChartContainer>
            </CardContent>
        </Card>
    )
}

function LineChartCard() {
    return (
        <Card>
            <CardHeader>
            <CardTitle>Active Users</CardTitle>
            <CardDescription>A line chart showing active users over time.</CardDescription>
            </CardHeader>
            <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <LineChart data={lineChartData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="users" stroke="var(--color-users)" strokeWidth={2} dot={false} />
                </LineChart>
            </ChartContainer>
            </CardContent>
        </Card>
    )
}

function PieChartCard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Sales by Region</CardTitle>
                <CardDescription>A pie chart showing sales distribution by region.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                        <Pie data={pieChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100}>
                            {pieChartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}


export default function ChartsPanel() {
  const { setActiveView } = useDashboardStore();
  const [chartType, setChartType] = useState<ChartType>('bar');
  
  return (
    <div className="p-6 h-full flex flex-col gap-6">
        <Card>
          <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Data Visualizations</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setActiveView('overview')}>
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back to Dashboard</span>
            </Button>
          </div>
          <CardDescription>Select a chart type to display.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 max-w-sm">
                <Label htmlFor="chart-type">Chart Type</Label>
                <Select value={chartType} onValueChange={(value) => setChartType(value as ChartType)}>
                    <SelectTrigger id="chart-type">
                        <SelectValue placeholder="Select a chart" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="bar">Bar Chart</SelectItem>
                        <SelectItem value="line">Line Chart</SelectItem>
                        <SelectItem value="pie">Pie Chart</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </CardContent>
        </Card>

        <div className="flex-1">
            {chartType === 'bar' && <BarChartCard />}
            {chartType === 'line' && <LineChartCard />}
            {chartType === 'pie' && <PieChartCard />}
        </div>

    </div>
  );
}
