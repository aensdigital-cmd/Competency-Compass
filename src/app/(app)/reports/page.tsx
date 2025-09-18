import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { FileDown } from 'lucide-react';
import GapAnalysisChart from '@/components/reports/gap-analysis-chart';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function ReportsPage() {
  return (
    <div>
      <PageHeader
        title="Reports & Analytics"
        description="Analyze competency data to identify trends and gaps."
      >
        <Button variant="outline">
          <FileDown className="h-4 w-4 mr-2" />
          Export All Data
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Competency Gap Analysis</CardTitle>
          <CardDescription>
            This chart shows the average current vs. target proficiency level for each competency across the organization.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GapAnalysisChart />
        </CardContent>
      </Card>
    </div>
  );
}
