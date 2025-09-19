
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
import type { JobRole, CompetencySetting, JobTitle } from '@/lib/types';
import { competencySettingsData as initialCompetencySettingsData } from '@/lib/placeholder-data';
import { jobTitleData as initialJobTitleData } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2 } from 'lucide-react';

interface JobRoleFormProps {
  onSave: (jobRole: Omit<JobRole, 'id'>) => void;
  onCancel: () => void;
  jobRole?: JobRole;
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
            Select the competencies you want to add to this job role.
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

function AddJobTitleDialog({
  open,
  onOpenChange,
  onAdd,
  allJobTitles,
  existingJobTitles,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (selected: JobTitle[]) => void;
  allJobTitles: JobTitle[];
  existingJobTitles: JobTitle[];
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const availableJobTitles = allJobTitles.filter(
    jt => !existingJobTitles.some(ejt => ejt.id === jt.id)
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
    const titlesToAdd = allJobTitles.filter(jt => selected.has(jt.id));
    onAdd(titlesToAdd);
    onOpenChange(false);
    setSelected(new Set());
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Add Job Titles</DialogTitle>
          <DialogDescription>
            Select the job titles you want to add to this job role.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"></TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Title Name</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {availableJobTitles.length > 0 ? (
                availableJobTitles.map(jobTitle => (
                  <TableRow key={jobTitle.id}>
                    <TableCell>
                      <Checkbox
                        checked={selected.has(jobTitle.id)}
                        onCheckedChange={() => handleSelect(jobTitle.id)}
                      />
                    </TableCell>
                    <TableCell>{jobTitle.code}</TableCell>
                    <TableCell>{jobTitle.titleName}</TableCell>
                    <TableCell>{jobTitle.description}</TableCell>
                  </TableRow>
                ))
              ) : (
                 <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">
                        All job titles have been added.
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


export function JobRoleForm({ onSave, onCancel, jobRole }: JobRoleFormProps) {
  const [code, setCode] = useState(jobRole?.code || '');
  const [roleName, setRoleName] = useState(jobRole?.roleName || '');
  const [description, setDescription] = useState(jobRole?.description || '');
  const [jobTitles, setJobTitles] = useState<JobTitle[]>(jobRole?.jobTitles || []);
  const [competencies, setCompetencies] = useState<CompetencySetting[]>(jobRole?.competencies || []);
  
  const [allJobTitles, setAllJobTitles] = useState<JobTitle[]>([]);
  const [allCompetencies, setAllCompetencies] = useState<CompetencySetting[]>([]);
  
  const [selectedJobTitles, setSelectedJobTitles] = useState<Set<string>>(new Set());
  const [selectedCompetencies, setSelectedCompetencies] = useState<Set<string>>(new Set());

  const [isAddJobTitleDialogOpen, setIsAddJobTitleDialogOpen] = useState(false);
  const [isAddCompetencyDialogOpen, setIsAddCompetencyDialogOpen] = useState(false);
  
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCompData = localStorage.getItem('competencySettings');
      setAllCompetencies(storedCompData ? JSON.parse(storedCompData) : initialCompetencySettingsData);
      
      const storedJtData = localStorage.getItem('jobTitles');
      setAllJobTitles(storedJtData ? JSON.parse(storedJtData) : initialJobTitleData);
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      setAllCompetencies(initialCompetencySettingsData);
      setAllJobTitles(initialJobTitleData);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !roleName) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Code and Role Name are required.',
      });
      return;
    }
    onSave({ code, roleName, description, jobTitles, competencies });
  };

  const handleAddJobTitles = (newlySelected: JobTitle[]) => {
    setJobTitles(prev => {
        const newItems = [...prev];
        newlySelected.forEach(newItem => {
            if (!newItems.some(existing => existing.id === newItem.id)) {
                newItems.push(newItem);
            }
        });
        return newItems;
    });
  };

  const handleDeleteJobTitles = () => {
    setJobTitles(jobTitles.filter(jt => !selectedJobTitles.has(jt.id)));
    setSelectedJobTitles(new Set());
  };

  const handleSelectJobTitle = (id: string) => {
    const newSelected = new Set(selectedJobTitles);
    if (newSelected.has(id)) {
        newSelected.delete(id);
    } else {
        newSelected.add(id);
    }
    setSelectedJobTitles(newSelected);
  }

  const handleAddCompetencies = (newlySelected: CompetencySetting[]) => {
    setCompetencies(prev => {
        const newItems = [...prev];
        newlySelected.forEach(newItem => {
            if (!newItems.some(existing => existing.id === newItem.id)) {
                newItems.push(newItem);
            }
        });
        return newItems;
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
                    <Label htmlFor="roleName">Role Name</Label>
                    <Input id="roleName" value={roleName} onChange={(e) => setRoleName(e.target.value)} required />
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
                    <h3 className="text-lg font-medium">Job Title List</h3>
                    <span className="text-sm font-medium text-muted-foreground">({jobTitles.length})</span>
                </div>
                <div className="flex items-center gap-2">
                    <Button 
                        type="button" 
                        variant="destructive"
                        size="sm"
                        onClick={handleDeleteJobTitles}
                        disabled={selectedJobTitles.size === 0}
                    >
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </Button>
                    <Button type="button" size="sm" onClick={() => setIsAddJobTitleDialogOpen(true)}>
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
                            <TableHead>Title Name</TableHead>
                            <TableHead>Description</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {jobTitles.length > 0 ? (
                            jobTitles.map(jt => (
                                <TableRow key={jt.id}>
                                    <TableCell>
                                        <Checkbox 
                                            checked={selectedJobTitles.has(jt.id)}
                                            onCheckedChange={() => handleSelectJobTitle(jt.id)}
                                        />
                                    </TableCell>
                                    <TableCell>{jt.code}</TableCell>
                                    <TableCell>{jt.titleName}</TableCell>
                                    <TableCell className="max-w-xs truncate">{jt.description}</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center h-24">
                                    No records found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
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
      <AddJobTitleDialog
          open={isAddJobTitleDialogOpen}
          onOpenChange={setIsAddJobTitleDialogOpen}
          onAdd={handleAddJobTitles}
          allJobTitles={allJobTitles}
          existingJobTitles={jobTitles}
      />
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
