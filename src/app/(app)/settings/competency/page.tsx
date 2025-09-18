import { PageHeader } from '@/components/shared/page-header';
import { CompetencyListTable } from '@/components/settings/competency-list-table';
import { competencySettingsData } from '@/lib/placeholder-data';

export default function CompetencySettingsPage() {
  return (
    <div>
      <PageHeader
        title="Competency"
        description="Manage your organization's competencies."
      />
      <CompetencyListTable initialData={competencySettingsData} />
    </div>
  );
}
