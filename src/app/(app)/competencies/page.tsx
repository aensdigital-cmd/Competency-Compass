import { PageHeader } from '@/components/shared/page-header';
import CompetencyList from '@/components/competencies/competency-list';

export default function CompetenciesPage() {
  return (
    <div>
      <PageHeader
        title="Competencies"
        description="Define and manage the skills and competencies for your organization."
      />
      <CompetencyList />
    </div>
  );
}
