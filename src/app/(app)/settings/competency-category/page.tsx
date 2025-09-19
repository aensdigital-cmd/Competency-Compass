
'use client';

import { PageHeader } from '@/components/shared/page-header';
import { CompetencyCategoryListTable } from '@/components/settings/competency-category-list-table';
import { competencyCategoryData } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';
import type { CompetencyCategory } from '@/lib/types';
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


export default function CompetencyCategorySettingsPage() {
  const [categoryData, setCategoryData] = useState<CompetencyCategory[] | null>(null);

  useEffect(() => {
    let dataToLoad: CompetencyCategory[];
    try {
      const storedData = localStorage.getItem('competencyCategories');
      if (storedData) {
        dataToLoad = JSON.parse(storedData);
      } else {
        dataToLoad = competencyCategoryData;
        localStorage.setItem('competencyCategories', JSON.stringify(dataToLoad));
      }
    } catch (error) {
      console.error("Failed to process competency categories from localStorage", error);
      dataToLoad = competencyCategoryData;
    }
    setCategoryData(dataToLoad);
  }, []);

  return (
    <div>
      <PageHeader
        title="Competency"
        description="Manage your organization's competency categories."
      />
      {categoryData ? (
        <CompetencyCategoryListTable initialData={categoryData} />
      ) : (
        <LoadingSkeleton />
      )}
    </div>
  );
}

