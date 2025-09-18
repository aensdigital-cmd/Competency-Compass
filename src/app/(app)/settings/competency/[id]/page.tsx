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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function CompetencyDetailPage() {
  const [competency, setCompetency] = useState<CompetencySetting | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const id = typeof params.id === 'string' ? params.id : '';

  useEffect(() => {
    if (id) {
      try {
        const storedData = localStorage.getItem('competencySettings');
        let allCompetencies: CompetencySetting[] = competencySettingsData;
        if (storedData) {
          allCompetencies = JSON.parse(storedData);
        }
        
        const currentCompetency = allCompetencies.find((c) => c.id === id);
        if (currentCompetency) {
          setCompetency(currentCompetency);
        } else {
          // If not found after checking storage and placeholder, then it's a real 404
          const initialCompetency = competencySettingsData.find(c => c.id === id);
          if (initialCompetency) {
            setCompetency(initialCompetency);
          } else {
            notFound();
          }
        }
      } catch (error) {
        console.error("Failed to load competency", error);
        notFound();
      }
    }
  }, [id]);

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
    try {
        const storedData = localStorage.getItem('competencySettings');
        let allCompetencies: CompetencySetting[] = [];
        if (storedData) {
            allCompetencies = JSON.parse(storedData);
        } else {
            allCompetencies = competencySettingsData;
        }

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
        
    } catch (error) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to update competency.'
        });
    }
  };

  const handleDeleteConfirm = () => {
    if (!competency) return;
    try {
        const storedData = localStorage.getItem('competencySettings');
        let allCompetencies: CompetencySetting[] = [];
        if (storedData) {
            allCompetencies = JSON.parse(storedData);
        } else {
            allCompetencies = competencySettingsData;
        }

        const updatedCompetencies = allCompetencies.filter(c => c.id !== competency.id);
        updateAndStoreData(updatedCompetencies);
        setIsDeleteDialogOpen(false);
        toast({
            title: 'Success',
            description: 'Competency deleted successfully.'
        });
        router.push('/settings/competency');
    } catch (error) {
         toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to delete competency.'
        });
    }
  };

  if (!competency) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <PageHeader
        title="Competency"
        description="View and manage competency details."
      >
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Competency List - Detail</CardTitle>
            <div className="flex gap-2">
              <Button variant="destructive" onClick={() => setIsDeleteDialogOpen(true)}>
                <Trash2 className="mr-2 h-4 w-4" /> Delete
              </Button>
              <Button onClick={() => setIsEditDialogOpen(true)}>
                <Edit className="mr-2 h-4 w-4" /> Edit
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-muted-foreground">Code</span>
                    <p>{competency.code}</p>
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-muted-foreground">Include Performance Review</span>
                    <p>Yes</p> {/* This seems static from the image */}
                </div>
                 <div className="flex flex-col">
                    <span className="text-sm font-medium text-muted-foreground">Competency Name</span>
                    <p>{competency.competencyName}</p>
                </div>
                 <div className="flex flex-col">
                    <span className="text-sm font-medium text-muted-foreground">Status</span>
                    <p>{competency.active ? 'Active' : 'Inactive'}</p>
                </div>
                 <div className="flex flex-col">
                    <span className="text-sm font-medium text-muted-foreground">Type</span>
                    <p>{competency.type}</p>
                </div>
                 <div className="flex flex-col col-span-1 md:col-span-2">
                    <span className="text-sm font-medium text-muted-foreground">Description</span>
                    <p>{competency.description}</p>
                </div>
            </div>
            {competency.behaviours && competency.behaviours.length > 0 && (
                <div>
                    <Separator className="my-6" />
                    <h3 className="text-lg font-semibold mb-4">Behaviour</h3>
                    <div className="space-y-6">
                        {competency.behaviours.map((behaviour) => (
                            <div key={behaviour.id}>
                                <h4 className="font-semibold text-base mb-2">{behaviour.name}</h4>
                                <div className="border rounded-md">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-[150px]">Rating Scale</TableHead>
                                                <TableHead>Description</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {behaviour.ratingScale.map((rating) => (
                                                <TableRow key={rating.level}>
                                                    <TableCell className="font-medium">{rating.level}</TableCell>
                                                    <TableCell>{rating.description || '-'}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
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
