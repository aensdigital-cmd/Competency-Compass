'use client';

import { PageHeader } from '@/components/shared/page-header';
import { CompetencyListTable } from '@/components/settings/competency-list-table';
import { competencySettingsData } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';
import type { CompetencySetting } from '@/lib/types';

export default function CompetencySettingsPage() {
  const [initialData, setInitialData] = useState<CompetencySetting[] | null>(null);

  useEffect(() => {
    // This logic runs only on the client
    try {
      const storedData = localStorage.getItem('competencySettings');
      if (storedData) {
        setInitialData(JSON.parse(storedData));
      } else {
        // If nothing in localStorage, use placeholder and set it
        localStorage.setItem('competencySettings', JSON.stringify(competencySettingsData));
        setInitialData(competencySettingsData);
      }
    } catch (error) {
      console.error("Failed to process competency settings from localStorage", error);
      // Fallback to placeholder data in case of error
      setInitialData(competencySettingsData);
    }
  }, []);

  return (
    <div>
      <PageHeader
        title="Competency"
        description="Manage your organization's competencies."
      />
      {initialData ? (
        <CompetencyListTable initialData={initialData} />
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
}
