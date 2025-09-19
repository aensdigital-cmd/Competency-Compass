
'use client';

import { PageHeader } from '@/components/shared/page-header';
import { JobRoleListTable } from '@/components/settings/job-role-list-table';
import { jobRoleData } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';
import type { JobRole } from '@/lib/types';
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


export default function JobRoleSettingsPage() {
  const [jobRoles, setJobRoles] = useState<JobRole[] | null>(null);

  useEffect(() => {
    let dataToLoad: JobRole[];
    try {
      const storedData = localStorage.getItem('jobRoles');
      if (storedData) {
        dataToLoad = JSON.parse(storedData);
      } else {
        dataToLoad = jobRoleData;
        localStorage.setItem('jobRoles', JSON.stringify(dataToLoad));
      }
    } catch (error) {
      console.error("Failed to process job roles from localStorage", error);
      dataToLoad = jobRoleData;
    }
    setJobRoles(dataToLoad);
  }, []);

  return (
    <div>
      <PageHeader
        title="Job Competency"
        description="Manage your organization's job roles."
      />
      {jobRoles ? (
        <JobRoleListTable initialData={jobRoles} />
      ) : (
        <LoadingSkeleton />
      )}
    </div>
  );
}
