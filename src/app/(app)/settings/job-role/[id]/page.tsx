
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter, notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { JobRoleForm } from '@/components/settings/job-role-form';
import type { JobRole } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { jobRoleData } from '@/lib/placeholder-data';
import { Separator } from '@/components/ui/separator';

function LoadingSkeleton() {
    return (
      <div>
        <PageHeader title="Job Role Detail" description="Loading job role details..." />
        <Card>
            <CardHeader>
                <CardTitle>Loading...</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                </div>
            </CardContent>
        </Card>
      </div>
    );
}

export default function JobRoleDetailPage() {
  const [jobRole, setJobRole] = useState<JobRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const id = typeof params.id === 'string' ? params.id : '';

  useEffect(() => {
    if (!id) return;

    setIsLoading(true);
    let allJobRoles: JobRole[];
    try {
        const storedData = localStorage.getItem('jobRoles');
        allJobRoles = storedData ? JSON.parse(storedData) : jobRoleData;
    } catch (error) {
        console.error("Failed to load job role data", error);
        allJobRoles = jobRoleData;
    }

    const currentJobRole = allJobRoles.find((c) => c.id === id);

    if (currentJobRole) {
        setJobRole(currentJobRole);
    } else {
        notFound();
    }
    setIsLoading(false);

  }, [id]);

  const getLatestData = (): JobRole[] => {
    try {
        const storedData = localStorage.getItem('jobRoles');
        return storedData ? JSON.parse(storedData) : jobRoleData;
    } catch {
        return jobRoleData;
    }
  };

  const updateAndStoreData = (newData: JobRole[]) => {
    try {
      localStorage.setItem('jobRoles', JSON.stringify(newData));
    } catch (error) {
      console.error("Failed to save job roles to localStorage", error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not save changes.'
      });
    }
  };

  const handleSaveChanges = (updatedData: Omit<JobRole, 'id'>) => {
    if (!jobRole) return;
    
    const allJobRoles = getLatestData();
    const updatedJobRoles = allJobRoles.map(c => 
        c.id === jobRole.id ? { ...c, ...updatedData } : c
    );
    
    updateAndStoreData(updatedJobRoles);
    setJobRole({ ...jobRole, ...updatedData });
    setIsEditDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Job Role updated successfully.'
    });
  };

  const handleDeleteConfirm = () => {
    if (!jobRole) return;
    
    const allJobRoles = getLatestData();
    const updatedJobRoles = allJobRoles.filter(c => c.id !== jobRole.id);
    
    updateAndStoreData(updatedJobRoles);
    setIsDeleteDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Job Role deleted successfully.'
    });
    router.push('/settings/job-role');
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }
  
  if (!jobRole) {
    return <div>Job Role not found.</div>;
  }

  return (
    <>
      <PageHeader
        title="Job Role Detail"
        description="View and manage job role details."
      >
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <Button variant="destructive" onClick={() => setIsDeleteDialogOpen(true)}>
                <Trash2 className="mr-2 h-4 w-4" /> Delete
            </Button>
            <Button onClick={() => setIsEditDialogOpen(true)}>
                <Edit className="mr-2 h-4 w-4" /> Edit
            </Button>
        </div>
      </PageHeader>
      
      <Card>
        <CardHeader className="bg-gray-800 text-white p-4 rounded-t-lg">
          <CardTitle className="text-xl">
            {jobRole.roleName} ({jobRole.code})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
           <div className="space-y-4">
             <CardDescription>{jobRole.description}</CardDescription>
           </div>
          <Separator />
           <div>
            <h3 className="font-semibold text-lg mb-2">Job Title List</h3>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    <TableHead>Code</TableHead>
                    <TableHead>Title Name</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobRole.jobTitles && jobRole.jobTitles.length > 0 ? (
                    jobRole.jobTitles.map((jt) => (
                      <TableRow key={jt.id}>
                        <TableCell>{jt.code}</TableCell>
                        <TableCell>{jt.titleName}</TableCell>
                        <TableCell className="max-w-xs truncate">{jt.description}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center h-24">
                        No job titles assigned to this job role.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
          <Separator />
          <div>
            <h3 className="font-semibold text-lg mb-2">Competency List</h3>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    <TableHead>Code</TableHead>
                    <TableHead>Competency Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobRole.competencies && jobRole.competencies.length > 0 ? (
                    jobRole.competencies.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell>{c.code}</TableCell>
                        <TableCell>{c.competencyName}</TableCell>
                        <TableCell>{c.type}</TableCell>
                        <TableCell className="max-w-xs truncate">{c.definition}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center h-24">
                        No competencies assigned to this job role.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-4xl">
            <DialogHeader>
                <DialogTitle>Edit Job Role</DialogTitle>
                <DialogDescription>
                    Make changes to the job role here. Click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <JobRoleForm
                jobRole={jobRole}
                onSave={handleSaveChanges}
                onCancel={() => setIsEditDialogOpen(false)}
            />
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this job role.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
