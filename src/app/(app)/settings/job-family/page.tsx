
'use client';

import { PageHeader } from '@/components/shared/page-header';
import { JobFamilyListTable } from '@/components/settings/job-family-list-table';
import { jobFamilyData } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';
import type { JobFamily } from '@/lib/types';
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


export default function JobFamilySettingsPage() {
  const [jobFamilies, setJobFamilies] = useState<JobFamily[] | null>(null);

  useEffect(() => {
    let dataToLoad: JobFamily[];
    try {
      const storedData = localStorage.getItem('jobFamilies');
      if (storedData) {
        dataToLoad = JSON.parse(storedData);
      } else {
        dataToLoad = jobFamilyData;
        localStorage.setItem('jobFamilies', JSON.stringify(dataToLoad));
      }
    } catch (error) {
      console.error("Failed to process job families from localStorage", error);
      dataToLoad = jobFamilyData;
    }
    setJobFamilies(dataToLoad);
  }, []);

  return (
    <div>
      <PageHeader
        title="Job Competency"
        description="Manage your organization's job families."
      />
      {jobFamilies ? (
        <JobFamilyListTable initialData={jobFamilies} />
      ) : (
        <LoadingSkeleton />
      )}
    </div>
  );
}
