'use client';

import { PageHeader } from '@/components/shared/page-header';
import { CompetencyListTable } from '@/components/settings/competency-list-table';
import { competencySettingsData } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';
import type { CompetencySetting } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function LoadingSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-10 w-1/4" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-64 w-full" />
        </div>
    );
}


export default function CompetencySettingsPage() {
  const [competencyData, setCompetencyData] = useState<CompetencySetting[] | null>(null);

  useEffect(() => {
    // This logic ensures we only interact with localStorage on the client side.
    let dataToLoad: CompetencySetting[];
    try {
      const storedData = localStorage.getItem('competencySettings');
      if (storedData) {
        dataToLoad = JSON.parse(storedData);
      } else {
        // If nothing in localStorage, use placeholder and then set it.
        dataToLoad = competencySettingsData;
        localStorage.setItem('competencySettings', JSON.stringify(dataToLoad));
      }
    } catch (error) {
      console.error("Failed to process competency settings from localStorage", error);
      // Fallback to placeholder data in case of any error.
      dataToLoad = competencySettingsData;
    }
    setCompetencyData(dataToLoad);
  }, []);

  return (
    <div>
      <PageHeader
        title="Competency"
        description="Manage your organization's competencies."
      />
      {competencyData ? (
        <CompetencyListTable initialData={competencyData} />
      ) : (
        <LoadingSkeleton />
      )}
    </div>
  );
}
