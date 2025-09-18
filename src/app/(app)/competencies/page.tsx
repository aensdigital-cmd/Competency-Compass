import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import CompetencyList from '@/components/competencies/competency-list';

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

      <CompetencyList />
    </div>
  );
}
