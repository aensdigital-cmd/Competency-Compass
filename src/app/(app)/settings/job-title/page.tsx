'use client';

import { PageHeader } from '@/components/shared/page-header';
import { JobTitleListTable } from '@/components/settings/job-title-list-table';
import { jobTitleData } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';
import type { JobTitle } from '@/lib/types';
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


export default function JobTitleSettingsPage() {
  const [jobTitles, setJobTitles] = useState<JobTitle[] | null>(null);

  useEffect(() => {
    let dataToLoad: JobTitle[];
    try {
      const storedData = localStorage.getItem('jobTitles');
      if (storedData) {
        dataToLoad = JSON.parse(storedData);
      } else {
        dataToLoad = jobTitleData;
        localStorage.setItem('jobTitles', JSON.stringify(dataToLoad));
      }
    } catch (error) {
      console.error("Failed to process job titles from localStorage", error);
      dataToLoad = jobTitleData;
    }
    setJobTitles(dataToLoad);
  }, []);

  return (
    <div>
      <PageHeader
        title="Job Competency"
        description="Manage your organization's job titles."
      />
      {jobTitles ? (
        <JobTitleListTable initialData={jobTitles} />
      ) : (
        <LoadingSkeleton />
      )}
    </div>
  );
}
