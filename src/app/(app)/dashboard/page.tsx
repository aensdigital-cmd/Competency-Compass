import { PageHeader } from '@/components/shared/page-header';
import StatsCards from '@/components/dashboard/stats-cards';
import CompetencyChart from '@/components/dashboard/competency-chart';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's a summary of your organization's competency landscape."
      />
      <div className="grid gap-6">
        <StatsCards />
        <Card>
          <CardHeader>
            <CardTitle>Competency Distribution</CardTitle>
            <CardDescription>
              Distribution of competencies across different categories.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CompetencyChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
