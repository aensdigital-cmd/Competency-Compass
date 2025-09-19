
'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Search, RotateCcw, Trash2, Plus } from 'lucide-react';
import type { JobFamily } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { JobFamilyForm } from './job-family-form';
import { jobFamilyData } from '@/lib/placeholder-data';

export function JobFamilyListTable({ initialData }: { initialData: JobFamily[] }) {
  const [data, setData] = useState<JobFamily[]>(initialData);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  const updateAndStoreData = (newData: JobFamily[]) => {
    setData(newData);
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

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        item.code.toLowerCase().includes(searchLower) ||
        item.familyName.toLowerCase().includes(searchLower) ||
        (item.description && item.description.toLowerCase().includes(searchLower))
      );
    });
  }, [data, searchQuery]);

  const handleSelectRow = (id: string) => {
    const newSelectedRows = new Set(selectedRows);
    if (newSelectedRows.has(id)) {
      newSelectedRows.delete(id);
    } else {
      newSelectedRows.add(id);
    }
    setSelectedRows(newSelectedRows);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(new Set(filteredData.map((item) => item.id)));
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleDelete = () => {
    const newData = data.filter((item) => !selectedRows.has(item.id));
    updateAndStoreData(newData);
    setSelectedRows(new Set());
    setIsDeleteDialogOpen(false);
    toast({
        title: 'Success',
        description: `${selectedRows.size} job family(s) have been deleted.`,
    });
  };

  const handleAddJobFamily = (newJobFamilyData: Omit<JobFamily, 'id'>) => {
    const newJobFamily: JobFamily = {
      id: `jf-${Date.now()}`,
      ...newJobFamilyData,
    };
    updateAndStoreData([...data, newJobFamily]);
    setIsAddDialogOpen(false);
    toast({
      title: 'Success',
      description: 'New job family added successfully.',
    });
  };
  
  const handleReset = () => {
    updateAndStoreData(jobFamilyData);
    setSearchQuery('');
    setSelectedRows(new Set());
    toast({
        title: 'Data Reset',
        description: 'Job families have been reset to the initial data.',
    });
  }
  
  const handleRowClick = (id: string) => {
    router.push(`/settings/job-family/${id}`);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Job Family</CardTitle>
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
              <Button variant="outline" size="icon" onClick={handleReset}>
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="destructive" 
                onClick={() => setIsDeleteDialogOpen(true)}
                disabled={selectedRows.size === 0}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                   <TableHead className="w-[50px]">
                    <Checkbox
                      checked={
                        selectedRows.size > 0 && selectedRows.size === filteredData.length
                      }
                      onCheckedChange={(checked) => handleSelectAll(!!checked)}
                      suppressHydrationWarning
                    />
                  </TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Family Name</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.length > 0 ? (
                  filteredData.map((item) => (
                    <TableRow 
                      key={item.id} 
                      onClick={() => handleRowClick(item.id)}
                      className="cursor-pointer"
                    >
                       <TableCell onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selectedRows.has(item.id)}
                          onCheckedChange={() => handleSelectRow(item.id)}
                          suppressHydrationWarning
                        />
                      </TableCell>
                      <TableCell>{item.code}</TableCell>
                      <TableCell className="font-medium">{item.familyName}</TableCell>
                      <TableCell>{item.description || '-'}</TableCell>
                    </TableRow>
                  ))
                ) : (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">
                            No results found.
                        </TableCell>
                    </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-4xl">
            <DialogHeader>
                <DialogTitle>Add Job Family</DialogTitle>
            </DialogHeader>
            <JobFamilyForm
                onSave={handleAddJobFamily}
                onCancel={() => setIsAddDialogOpen(false)}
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
              This action cannot be undone. This will permanently delete the selected job families.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
