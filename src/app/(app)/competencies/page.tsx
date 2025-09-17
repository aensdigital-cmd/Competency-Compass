import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import CompetencyList from '@/components/competencies/competency-list';
import AiSuggestions from '@/components/competencies/ai-suggestions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function CompetenciesPage() {
  return (
    <div>
      <PageHeader
        title="Competencies"
        description="Define and manage the skills and competencies for your organization."
      >
        <Button>
          <PlusCircle />
          Define Competency
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <CompetencyList />
        </div>
        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>AI Suggestions</CardTitle>
                    <CardDescription>Get AI-powered suggestions for role-based competencies.</CardDescription>
                </CardHeader>
                <CardContent>
                    <AiSuggestions />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
