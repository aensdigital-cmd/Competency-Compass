
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import type { JobFamily, CompetencySetting } from '@/lib/types';
import { competencySettingsData as initialCompetencySettingsData } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2 } from 'lucide-react';

interface JobFamilyFormProps {
  onSave: (jobFamily: Omit<JobFamily, 'id'>) => void;
  onCancel: () => void;
  jobFamily?: JobFamily;
}

function AddCompetencyDialog({
  open,
  onOpenChange,
  onAdd,
  allCompetencies,
  existingCompetencies,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (selected: CompetencySetting[]) => void;
  allCompetencies: CompetencySetting[];
  existingCompetencies: CompetencySetting[];
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const availableCompetencies = allCompetencies.filter(
    c => !existingCompetencies.some(ec => ec.id === c.id)
  );

  const handleSelect = (id: string) => {
    const newSelected = new Set(selected);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelected(newSelected);
  };

  const handleConfirmAdd = () => {
    const competenciesToAdd = allCompetencies.filter(c => selected.has(c.id));
    onAdd(competenciesToAdd);
    onOpenChange(false);
    setSelected(new Set());
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Add Competencies</DialogTitle>
          <DialogDescription>
            Select the competencies you want to add to this job family.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"></TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Competency Name</TableHead>
                <TableHead>Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {availableCompetencies.length > 0 ? (
                availableCompetencies.map(competency => (
                  <TableRow key={competency.id}>
                    <TableCell>
                      <Checkbox
                        checked={selected.has(competency.id)}
                        onCheckedChange={() => handleSelect(competency.id)}
                      />
                    </TableCell>
                    <TableCell>{competency.code}</TableCell>
                    <TableCell>{competency.competencyName}</TableCell>
                    <TableCell>{competency.type}</TableCell>
                  </TableRow>
                ))
              ) : (
                 <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">
                        All competencies have been added.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleConfirmAdd} disabled={selected.size === 0}>Add Selected</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function JobFamilyForm({ onSave, onCancel, jobFamily }: JobFamilyFormProps) {
  const [code, setCode] = useState(jobFamily?.code || '');
  const [familyName, setFamilyName] = useState(jobFamily?.familyName || '');
  const [description, setDescription] = useState(jobFamily?.description || '');
  const [competencies, setCompetencies] = useState<CompetencySetting[]>(jobFamily?.competencies || []);
  const [allCompetencies, setAllCompetencies] = useState<CompetencySetting[]>([]);
  const [selectedCompetencies, setSelectedCompetencies] = useState<Set<string>>(new Set());
  const [isAddCompetencyDialogOpen, setIsAddCompetencyDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('competencySettings');
      const data = storedData ? JSON.parse(storedData) : initialCompetencySettingsData;
      setAllCompetencies(data);
    } catch (error) {
      console.error("Failed to load competency settings from localStorage", error);
      setAllCompetencies(initialCompetencySettingsData);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !familyName) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Code and Family Name are required.',
      });
      return;
    }
    onSave({ code, familyName, description, competencies });
  };

  const handleAddCompetencies = (newlySelected: CompetencySetting[]) => {
    setCompetencies(prev => {
        const newCompetencies = [...prev];
        newlySelected.forEach(newItem => {
            if (!newCompetencies.some(existing => existing.id === newItem.id)) {
                newCompetencies.push(newItem);
            }
        });
        return newCompetencies;
    });
  };

  const handleDeleteCompetencies = () => {
    setCompetencies(competencies.filter(c => !selectedCompetencies.has(c.id)));
    setSelectedCompetencies(new Set());
  };

  const handleSelectCompetency = (id: string) => {
    const newSelected = new Set(selectedCompetencies);
    if (newSelected.has(id)) {
        newSelected.delete(id);
    } else {
        newSelected.add(id);
    }
    setSelectedCompetencies(newSelected);
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6 py-4 max-h-[70vh] overflow-y-auto pr-4">
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="code">Code</Label>
                    <Input id="code" value={code} onChange={(e) => setCode(e.target.value)} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="familyName">Family Name</Label>
                    <Input id="familyName" value={familyName} onChange={(e) => setFamilyName(e.target.value)} required />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
        </div>

        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <h3 className="text-lg font-medium">Competency List</h3>
                    <span className="text-sm font-medium text-muted-foreground">({competencies.length})</span>
                </div>
                <div className="flex items-center gap-2">
                    <Button 
                        type="button" 
                        variant="destructive"
                        size="sm"
                        onClick={handleDeleteCompetencies}
                        disabled={selectedCompetencies.size === 0}
                    >
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </Button>
                    <Button type="button" size="sm" onClick={() => setIsAddCompetencyDialogOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" /> Add
                    </Button>
                </div>
            </div>
            <div className="rounded-md border max-h-64 overflow-y-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]"></TableHead>
                            <TableHead>Code</TableHead>
                            <TableHead>Competency Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Description</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {competencies.length > 0 ? (
                            competencies.map(c => (
                                <TableRow key={c.id}>
                                    <TableCell>
                                        <Checkbox 
                                            checked={selectedCompetencies.has(c.id)}
                                            onCheckedChange={() => handleSelectCompetency(c.id)}
                                        />
                                    </TableCell>
                                    <TableCell>{c.code}</TableCell>
                                    <TableCell>{c.competencyName}</TableCell>
                                    <TableCell>{c.type}</TableCell>
                                    <TableCell className="max-w-xs truncate">{c.definition}</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center h-24">
                                    No records found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t sticky bottom-0 bg-background py-4">
            <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
            </Button>
            <Button type="submit">Save</Button>
        </div>
      </form>
      <AddCompetencyDialog
          open={isAddCompetencyDialogOpen}
          onOpenChange={setIsAddCompetencyDialogOpen}
          onAdd={handleAddCompetencies}
          allCompetencies={allCompetencies}
          existingCompetencies={competencies}
      />
    </>
  );
}
