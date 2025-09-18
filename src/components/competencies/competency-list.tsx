'use client';

import { useState, useEffect } from 'react';
import type { Competency } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { competencies as initialCompetencies } from '@/lib/placeholder-data';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '../ui/button';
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
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { DefineCompetencyForm } from './define-competency-form';


export default function CompetencyList() {
  const [competencies, setCompetencies] = useState<Competency[]>([]);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedCompetency, setSelectedCompetency] =
    useState<Competency | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const storedCompetencies = localStorage.getItem('competencies');
    if (storedCompetencies) {
      setCompetencies(JSON.parse(storedCompetencies));
    } else {
      setCompetencies(initialCompetencies);
    }
  }, []);

  const updateAndStoreCompetencies = (newCompetencies: Competency[]) => {
    setCompetencies(newCompetencies);
    localStorage.setItem('competencies', JSON.stringify(newCompetencies));
  };


  const handleEditClick = (competency: Competency) => {
    setSelectedCompetency({ ...competency });
    setIsEditDialogOpen(true);
  };

  const handleDeleteClick = (competency: Competency) => {
    setSelectedCompetency(competency);
    setIsDeleteDialogOpen(true);
  };

  const handleSaveChanges = (updatedCompetencyData: Omit<Competency, 'id'>) => {
    if (!selectedCompetency) return;
    const updatedCompetency = {
        ...selectedCompetency,
        ...updatedCompetencyData
    };
    const newCompetencies = competencies.map((c) =>
        c.id === updatedCompetency.id ? updatedCompetency : c
      );
    updateAndStoreCompetencies(newCompetencies);
    setIsEditDialogOpen(false);
    setSelectedCompetency(null);
    toast({
      title: 'Success',
      description: 'Competency updated successfully.',
    });
  };

  const handleDeleteConfirm = () => {
    if (!selectedCompetency) return;
    const newCompetencies = competencies.filter((c) => c.id !== selectedCompetency.id);
    updateAndStoreCompetencies(newCompetencies);
    setIsDeleteDialogOpen(false);
    setSelectedCompetency(null);
    toast({
      title: 'Success',
      description: 'Competency has been deleted.',
    });
  };

  const handleAddCompetency = (newCompetencyData: Omit<Competency, 'id'>) => {
    const newCompetency: Competency = {
      id: `c${Date.now()}`,
      ...newCompetencyData
    };
    const newCompetencies = [...competencies, newCompetency];
    updateAndStoreCompetencies(newCompetencies);
    setIsAddDialogOpen(false);
    toast({
      title: 'Success',
      description: 'New competency has been defined.',
    });
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Competency Library</CardTitle>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <PlusCircle />
            Define Competency
          </Button>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {competencies.map((c) => (
              <AccordionItem value={c.id} key={c.id}>
                <div className="flex items-center">
                    <AccordionTrigger className="flex-1">
                        <div className="flex items-center gap-4">
                            <span className="font-semibold text-lg">{c.name} {c.code && `(${c.code})`}</span>
                            <Badge variant="outline">{c.category}</Badge>
                        </div>
                    </AccordionTrigger>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditClick(c)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDeleteClick(c)}
                          className="text-destructive"
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                </div>
                <AccordionContent>
                    <div className="space-y-4 pl-2">
                        <div>
                            <h4 className="font-semibold">Definisi</h4>
                            <p className="text-muted-foreground">{c.definition}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Skala Kecakapan</h4>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[100px]">Level</TableHead>
                                        <TableHead>Indikator</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {c.proficiencyScale.map(indicator => (
                                        <TableRow key={indicator.level}>
                                            <TableCell className="font-medium">{indicator.level}</TableCell>
                                            <TableCell>{indicator.description}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Define New Competency</DialogTitle>
            <DialogDescription>
              Fill in the details for the new competency.
            </DialogDescription>
          </DialogHeader>
          <DefineCompetencyForm 
            onSave={handleAddCompetency} 
            onCancel={() => setIsAddDialogOpen(false)} 
          />
        </DialogContent>
      </Dialog>

      <Dialog
        open={isEditDialogOpen}
        onOpenChange={(open) => {
          setIsEditDialogOpen(open);
          if (!open) {
            setSelectedCompetency(null);
          }
        }}
      >
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Competency</DialogTitle>
            <DialogDescription>
              Make changes to the competency here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          {selectedCompetency && (
             <DefineCompetencyForm 
                competency={selectedCompetency}
                onSave={handleSaveChanges} 
                onCancel={() => setIsEditDialogOpen(false)} 
            />
          )}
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
              This action cannot be undone. This will permanently delete the
              competency.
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
