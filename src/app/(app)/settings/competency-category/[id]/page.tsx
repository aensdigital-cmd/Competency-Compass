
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
import { CompetencyCategoryForm } from '@/components/settings/competency-category-form';
import type { CompetencyCategory } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Edit, Trash2, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { competencyCategoryData } from '@/lib/placeholder-data';
import { Separator } from '@/components/ui/separator';

function LoadingSkeleton() {
    return (
      <div>
        <PageHeader title="Category Detail" description="Loading category details..." />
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

export default function CompetencyCategoryDetailPage() {
  const [category, setCategory] = useState<CompetencyCategory | null>(null);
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
    let allCategories: CompetencyCategory[];
    try {
        const storedData = localStorage.getItem('competencyCategories');
        allCategories = storedData ? JSON.parse(storedData) : competencyCategoryData;
    } catch (error) {
        console.error("Failed to load category data", error);
        allCategories = competencyCategoryData;
    }

    const currentCategory = allCategories.find((c) => c.id === id);

    if (currentCategory) {
        setCategory(currentCategory);
    } else {
        notFound();
    }
    setIsLoading(false);

  }, [id]);

  const getLatestData = (): CompetencyCategory[] => {
    try {
        const storedData = localStorage.getItem('competencyCategories');
        return storedData ? JSON.parse(storedData) : competencyCategoryData;
    } catch {
        return competencyCategoryData;
    }
  };

  const updateAndStoreData = (newData: CompetencyCategory[]) => {
    try {
      localStorage.setItem('competencyCategories', JSON.stringify(newData));
    } catch (error) {
      console.error("Failed to save competency categories to localStorage", error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not save changes.'
      });
    }
  };

  const handleSaveChanges = (updatedData: Omit<CompetencyCategory, 'id'>) => {
    if (!category) return;
    
    const allCategories = getLatestData();
    const updatedCategories = allCategories.map(c => 
        c.id === category.id ? { ...c, ...updatedData } : c
    );
    
    updateAndStoreData(updatedCategories);
    setCategory({ ...category, ...updatedData });
    setIsEditDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Category updated successfully.'
    });
  };

  const handleDeleteConfirm = () => {
    if (!category) return;
    
    const allCategories = getLatestData();
    const updatedCategories = allCategories.filter(c => c.id !== category.id);
    
    updateAndStoreData(updatedCategories);
    setIsDeleteDialogOpen(false);
    toast({
        title: 'Success',
        description: 'Category deleted successfully.'
    });
    router.push('/settings/competency-category');
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }
  
  if (!category) {
    return <div>Category not found.</div>;
  }

  return (
    <>
      <PageHeader
        title="Category Detail"
        description="View and manage category details."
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
            {category.categoryName} ({category.code})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
           <div className="space-y-4">
             <CardDescription>{category.description}</CardDescription>
             <div className="flex items-center gap-2">
                <span className="font-semibold">Status:</span>
                {category.active ? (
                    <span className="flex items-center gap-1 text-green-600">
                        <CheckCircle2 className="h-4 w-4" /> Active
                    </span>
                ) : (
                    <span className="text-muted-foreground">Inactive</span>
                )}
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
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {category.competencies && category.competencies.length > 0 ? (
                    category.competencies.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell>{c.code}</TableCell>
                        <TableCell>{c.competencyName}</TableCell>
                        <TableCell className="max-w-xs truncate">{c.definition}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center h-24">
                        No competencies assigned to this category.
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
                <DialogTitle>Edit Competency Category</DialogTitle>
                <DialogDescription>
                    Make changes to the category here. Click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <CompetencyCategoryForm
                category={category}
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
              This action cannot be undone. This will permanently delete this category.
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
