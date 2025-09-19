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
import { CompetencyForm } from '@/components/settings/competency-form';
import type { CompetencySetting } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { competencySettingsData } from '@/lib/placeholder-data';
import { Separator } from '@/components/ui/separator';

function LoadingSkeleton() {
    return (
      <div>
        <PageHeader title="Competency Detail" description="Loading competency details..." />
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

export default function CompetencyDetailPage() {
  const [competency, setCompetency] = useState<CompetencySetting | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const id = typeof params.id === 'string' ? params.id : '';

  useEffect(() => {
    if (!id) return;

    // This logic runs only on the client-side
    setIsLoading(true);
    let allCompetencies: CompetencySetting[];
    try {
        const storedData = localStorage.getItem('competencySettings');
        allCompetencies = storedData ? JSON.parse(storedData) : competencySettingsData;
    } catch (error) {
        console.error("Failed to load competency data", error);
        allCompetencies = competencySettingsData;
    }

    const currentCompetency = allCompetencies.find((c) => c.id === id);

    if (currentCompetency) {
        setCompetency(currentCompetency);
    } else {
        // If it's not found in either localStorage or placeholder data, it's a 404.
        notFound();
    }
    setIsLoading(false);

  }, [id]);

  const getLatestData = (): CompetencySetting[] => {
    try {
        const storedData = localStorage.getItem('competencySettings');
        return storedData ? JSON.parse(storedData) : competencySettingsData;
    } catch {
        return competencySettingsData;
    }
  };

  const updateAndStoreData = (newData: CompetencySetting[]) => {
    try {
      localStorage.setItem('competencySettings', JSON.stringify(newData));
    } catch (error) {
      console.error("Failed to save competency settings to localStorage", error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not save changes.'
      });
    }
  };

  const handleSaveChanges = (updatedData: Omit<CompetencySetting, 'id'>) => {
    if (!competency) return;
    
    const allCompetencies = getLatestData();
    const updatedCompetencies = allCompetencies.map(c => 
        c.id === competency.id ? { ...c, ...updatedData } : c
    );
    
    updateAndStoreData(updatedCompetencies);
    setCompetency({ ...competency, ...updatedData });
    setIsEditDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Competency updated successfully.'
    });
  };

  const handleDeleteConfirm = () => {
    if (!competency) return;
    
    const allCompetencies = getLatestData();
    const updatedCompetencies = allCompetencies.filter(c => c.id !== competency.id);
    
    updateAndStoreData(updatedCompetencies);
    setIsDeleteDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Competency deleted successfully.'
    });
    router.push('/settings/competency');
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }
  
  if (!competency) {
    // This case should ideally be handled by the notFound() in useEffect
    return <div>Competency not found.</div>;
  }


  return (
    <>
      <PageHeader
        title="Competency Detail"
        description="View and manage competency details."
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
            {competency.competencyName} ({competency.code})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">Definisi</h3>
            <p className="text-muted-foreground">{competency.definition}</p>
          </div>
          <Separator />
          <div>
            <h3 className="font-semibold text-lg mb-2">Skala Kecakapan</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-[80px_1fr] items-start font-semibold">
                <span>Level</span>
                <span>Indikator</span>
              </div>
              <Separator />
              {competency.proficiencyScale && competency.proficiencyScale.map((scale) => (
                <div key={scale.level} className="grid grid-cols-[80px_1fr] items-start">
                  <span className="font-medium">{scale.level}</span>
                  <p className="text-muted-foreground">{scale.description}</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Edit Competency</DialogTitle>
                <DialogDescription>
                    Make changes to the competency here. Click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <CompetencyForm
                competency={competency}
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
              This action cannot be undone. This will permanently delete this competency.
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
