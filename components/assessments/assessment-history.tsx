import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export function AssessmentHistory() {
  const history = [
    {
      id: 1,
      name: 'Big Five Personality',
      date: '2024-01-15',
      score: 85,
      reportUrl: '/reports/big5-2024-01-15.pdf',
    },
    {
      id: 2,
      name: 'RIASEC Career Interest',
      date: '2024-01-10',
      score: 92,
      reportUrl: '/reports/riasec-2024-01-10.pdf',
    },
    {
      id: 3,
      name: 'Cognitive Aptitude',
      date: '2024-01-05',
      score: 78,
      reportUrl: '/reports/aptitude-2024-01-05.pdf',
    },
  ];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg">Assessment History</CardTitle>
        <Link href="/assessments/history">
          <Button variant="ghost" size="sm">
            View All
            <ExternalLink className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {history.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-600">
                    {new Date(item.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Badge className="bg-green-100 text-green-800 text-xs">
                  {item.score}%
                </Badge>
                <Link href={item.reportUrl}>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}