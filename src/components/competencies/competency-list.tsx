'use client';

import { useState } from 'react';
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
  DialogFooter,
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
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { DefineCompetencyForm } from './define-competency-form';


export default function CompetencyList() {
  const [competencies, setCompetencies] =
    useState<Competency[]>(initialCompetencies);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedCompetency, setSelectedCompetency] =
    useState<Competency | null>(null);
  const { toast } = useToast();

  const handleEditClick = (competency: Competency) => {
    setSelectedCompetency({ ...competency });
    setIsEditDialogOpen(true);
  };

  const handleDeleteClick = (competency: Competency) => {
    setSelectedCompetency(competency);
    setIsDeleteDialogOpen(true);
  };

  const handleSaveChanges = () => {
    if (!selectedCompetency) return;
    setCompetencies(
      competencies.map((c) =>
        c.id === selectedCompetency.id ? selectedCompetency : c
      )
    );
    setIsEditDialogOpen(false);
    setSelectedCompetency(null);
    toast({
      title: 'Success',
      description: 'Competency updated successfully.',
    });
  };

  const handleDeleteConfirm = () => {
    if (!selectedCompetency) return;
    setCompetencies(competencies.filter((c) => c.id !== selectedCompetency.id));
    setIsDeleteDialogOpen(false);
    setSelectedCompetency(null);
    toast({
      title: 'Success',
      description: 'Competency has been deleted.',
    });
  };

  const handleAddCompetency = (newCompetencyData: Omit<Competency, 'id'>) => {
    const newCompetency: Competency = {
      id: `c${competencies.length + 1}`,
      ...newCompetencyData
    };
    setCompetencies([...competencies, newCompetency]);
    setIsAddDialogOpen(false);
    toast({
      title: 'Success',
      description: 'New competency has been defined.',
    });
  }

  const handleFieldChange = (
    field: keyof Omit<Competency, 'proficiencyScale'>,
    value: string
  ) => {
    if (selectedCompetency) {
      setSelectedCompetency({ ...selectedCompetency, [field]: value });
    }
  };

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

       {/* Add Dialog */}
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


      {/* Edit Dialog */}
      <Dialog
        open={isEditDialogOpen}
        onOpenChange={(open) => {
          setIsEditDialogOpen(open);
          if (!open) {
            setSelectedCompetency(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Competency</DialogTitle>
            <DialogDescription>
              Make changes to the competency here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={selectedCompetency?.name || ''}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="code" className="text-right">
                Code
              </Label>
              <Input
                id="code"
                value={selectedCompetency?.code || ''}
                onChange={(e) => handleFieldChange('code', e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Select
                value={selectedCompetency?.category}
                onValueChange={(value) => handleFieldChange('category', value as any)}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Technical">Technical</SelectItem>
                  <SelectItem value="Leadership">Leadership</SelectItem>
                  <SelectItem value="Communication">Communication</SelectItem>
                  <SelectItem value="Business Acumen">
                    Business Acumen
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="definition" className="text-right pt-2">
                Definition
              </Label>
              <Textarea
                id="definition"
                value={selectedCompetency?.definition || ''}
                onChange={(e) =>
                  handleFieldChange('definition', e.target.value)
                }
                className="col-span-3"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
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
