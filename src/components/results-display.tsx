import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type ResultsDisplayProps = {
  query: string;
  result: any;
};

export default function ResultsDisplay({ query, result }: ResultsDisplayProps) {

  const renderContent = () => {
    if (result.error && !result.explanation) {
      return <p className="text-destructive">{result.error}</p>;
    }

    if (result.explanation) {
      return <p className="text-foreground/90 whitespace-pre-wrap">{result.explanation}</p>;
    }
    
    return <p className="text-muted-foreground">No explanation was generated.</p>;
  }
  
  const renderData = () => {
    if (result.error || !result.data || !Array.isArray(result.data) || result.data.length === 0) {
      return null;
    }

    if (result.chartType && result.chartKeys) {
       return (
        <div className="h-[400px] mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={result.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey={result.chartKeys.x} stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)'
                }}
              />
              <Legend wrapperStyle={{fontSize: "14px"}}/>
              {result.chartKeys.y.map((yKey: string, index: number) => (
                <Bar key={yKey} dataKey={yKey} fill={`hsl(var(--chart-${(index % 5) + 1}))`} radius={[4, 4, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
       )
    }

    const headers = Object.keys(result.data[0]);
    return (
      <div className="mt-6 border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              {headers.map(header => (
                <TableHead key={header} className="font-bold">{header.charAt(0).toUpperCase() + header.slice(1)}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {result.data.map((row: any, index: number) => (
              <TableRow key={index}>
                {headers.map(header => (
                  <TableCell key={header}>{String(row[header])}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  return (
    <Card className="animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle>Analysis Complete</CardTitle>
        <CardDescription>Showing results for: "{query}"</CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
        {renderData()}
      </CardContent>
    </Card>
  );
}
