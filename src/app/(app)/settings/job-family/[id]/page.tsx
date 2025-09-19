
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
import { JobFamilyForm } from '@/components/settings/job-family-form';
import type { JobFamily } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { jobFamilyData } from '@/lib/placeholder-data';
import { Separator } from '@/components/ui/separator';

function LoadingSkeleton() {
    return (
      <div>
        <PageHeader title="Job Family Detail" description="Loading job family details..." />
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

export default function JobFamilyDetailPage() {
  const [jobFamily, setJobFamily] = useState<JobFamily | null>(null);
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
    let allJobFamilies: JobFamily[];
    try {
        const storedData = localStorage.getItem('jobFamilies');
        allJobFamilies = storedData ? JSON.parse(storedData) : jobFamilyData;
    } catch (error) {
        console.error("Failed to load job family data", error);
        allJobFamilies = jobFamilyData;
    }

    const currentJobFamily = allJobFamilies.find((c) => c.id === id);

    if (currentJobFamily) {
        setJobFamily(currentJobFamily);
    } else {
        notFound();
    }
    setIsLoading(false);

  }, [id]);

  const getLatestData = (): JobFamily[] => {
    try {
        const storedData = localStorage.getItem('jobFamilies');
        return storedData ? JSON.parse(storedData) : jobFamilyData;
    } catch {
        return jobFamilyData;
    }
  };

  const updateAndStoreData = (newData: JobFamily[]) => {
    try {
      localStorage.setItem('jobFamilies', JSON.stringify(newData));
    } catch (error) {
      console.error("Failed to save job families to localStorage", error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not save changes.'
      });
    }
  };

  const handleSaveChanges = (updatedData: Omit<JobFamily, 'id'>) => {
    if (!jobFamily) return;
    
    const allJobFamilies = getLatestData();
    const updatedJobFamilies = allJobFamilies.map(c => 
        c.id === jobFamily.id ? { ...c, ...updatedData } : c
    );
    
    updateAndStoreData(updatedJobFamilies);
    setJobFamily({ ...jobFamily, ...updatedData });
    setIsEditDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Job Family updated successfully.'
    });
  };

  const handleDeleteConfirm = () => {
    if (!jobFamily) return;
    
    const allJobFamilies = getLatestData();
    const updatedJobFamilies = allJobFamilies.filter(c => c.id !== jobFamily.id);
    
    updateAndStoreData(updatedJobFamilies);
    setIsDeleteDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Job Family deleted successfully.'
    });
    router.push('/settings/job-family');
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }
  
  if (!jobFamily) {
    return <div>Job Family not found.</div>;
  }

  return (
    <>
      <PageHeader
        title="Job Family Detail"
        description="View and manage job family details."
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
            {jobFamily.familyName} ({jobFamily.code})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
           <div className="space-y-4">
             <CardDescription>{jobFamily.description}</CardDescription>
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
                  {jobFamily.competencies && jobFamily.competencies.length > 0 ? (
                    jobFamily.competencies.map((c) => (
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
                        No competencies assigned to this job family.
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
                <DialogTitle>Edit Job Family</DialogTitle>
                <DialogDescription>
                    Make changes to the job family here. Click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <JobFamilyForm
                jobFamily={jobFamily}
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
              This action cannot be undone. This will permanently delete this job family.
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
