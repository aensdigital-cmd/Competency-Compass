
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
import { JobTitleForm } from '@/components/settings/job-title-form';
import type { JobTitle } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { jobTitleData } from '@/lib/placeholder-data';
import { Separator } from '@/components/ui/separator';

function LoadingSkeleton() {
    return (
      <div>
        <PageHeader title="Job Title Detail" description="Loading job title details..." />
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

export default function JobTitleDetailPage() {
  const [jobTitle, setJobTitle] = useState<JobTitle | null>(null);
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
    let allJobTitles: JobTitle[];
    try {
        const storedData = localStorage.getItem('jobTitles');
        allJobTitles = storedData ? JSON.parse(storedData) : jobTitleData;
    } catch (error) {
        console.error("Failed to load job title data", error);
        allJobTitles = jobTitleData;
    }

    const currentJobTitle = allJobTitles.find((c) => c.id === id);

    if (currentJobTitle) {
        setJobTitle(currentJobTitle);
    } else {
        notFound();
    }
    setIsLoading(false);

  }, [id]);

  const getLatestData = (): JobTitle[] => {
    try {
        const storedData = localStorage.getItem('jobTitles');
        return storedData ? JSON.parse(storedData) : jobTitleData;
    } catch {
        return jobTitleData;
    }
  };

  const updateAndStoreData = (newData: JobTitle[]) => {
    try {
      localStorage.setItem('jobTitles', JSON.stringify(newData));
    } catch (error) {
      console.error("Failed to save job titles to localStorage", error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not save changes.'
      });
    }
  };

  const handleSaveChanges = (updatedData: Omit<JobTitle, 'id'>) => {
    if (!jobTitle) return;
    
    const allJobTitles = getLatestData();
    const updatedJobTitles = allJobTitles.map(c => 
        c.id === jobTitle.id ? { ...c, ...updatedData } : c
    );
    
    updateAndStoreData(updatedJobTitles);
    setJobTitle({ ...jobTitle, ...updatedData });
    setIsEditDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Job Title updated successfully.'
    });
  };

  const handleDeleteConfirm = () => {
    if (!jobTitle) return;
    
    const allJobTitles = getLatestData();
    const updatedJobTitles = allJobTitles.filter(c => c.id !== jobTitle.id);
    
    updateAndStoreData(updatedJobTitles);
    setIsDeleteDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Job Title deleted successfully.'
    });
    router.push('/settings/job-title');
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }
  
  if (!jobTitle) {
    return <div>Job Title not found.</div>;
  }

  return (
    <>
      <PageHeader
        title="Job Title Detail"
        description="View and manage job title details."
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
            {jobTitle.titleName} ({jobTitle.code})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
           <div className="space-y-4">
             <CardDescription>{jobTitle.description}</CardDescription>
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
                  {jobTitle.competencies && jobTitle.competencies.length > 0 ? (
                    jobTitle.competencies.map((c) => (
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
                        No competencies assigned to this job title.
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
                <DialogTitle>Edit Job Title</DialogTitle>
                <DialogDescription>
                    Make changes to the job title here. Click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <JobTitleForm
                jobTitle={jobTitle}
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
              This action cannot be undone. This will permanently delete this job title.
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
