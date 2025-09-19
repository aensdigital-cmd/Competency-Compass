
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
import type { JobFamily, JobRole } from '@/lib/types';
import { jobRoleData as initialJobRoleData } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2 } from 'lucide-react';

interface JobFamilyFormProps {
  onSave: (jobFamily: Omit<JobFamily, 'id'>) => void;
  onCancel: () => void;
  jobFamily?: JobFamily;
}

function AddJobRoleDialog({
  open,
  onOpenChange,
  onAdd,
  allJobRoles,
  existingJobRoles,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (selected: JobRole[]) => void;
  allJobRoles: JobRole[];
  existingJobRoles: JobRole[];
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const availableJobRoles = allJobRoles.filter(
    c => !existingJobRoles.some(ec => ec.id === c.id)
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
    const jobRolesToAdd = allJobRoles.filter(c => selected.has(c.id));
    onAdd(jobRolesToAdd);
    onOpenChange(false);
    setSelected(new Set());
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Add Job Roles</DialogTitle>
          <DialogDescription>
            Select the job roles you want to add to this job family.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"></TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Role Name</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {availableJobRoles.length > 0 ? (
                availableJobRoles.map(jobRole => (
                  <TableRow key={jobRole.id}>
                    <TableCell>
                      <Checkbox
                        checked={selected.has(jobRole.id)}
                        onCheckedChange={() => handleSelect(jobRole.id)}
                      />
                    </TableCell>
                    <TableCell>{jobRole.code}</TableCell>
                    <TableCell>{jobRole.roleName}</TableCell>
                    <TableCell>{jobRole.description}</TableCell>
                  </TableRow>
                ))
              ) : (
                 <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">
                        All job roles have been added.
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
  const [jobRoles, setJobRoles] = useState<JobRole[]>(jobFamily?.jobRoles || []);
  const [allJobRoles, setAllJobRoles] = useState<JobRole[]>([]);
  const [selectedJobRoles, setSelectedJobRoles] = useState<Set<string>>(new Set());
  const [isAddJobRoleDialogOpen, setIsAddJobRoleDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('jobRoles');
      const data = storedData ? JSON.parse(storedData) : initialJobRoleData;
      setAllJobRoles(data);
    } catch (error) {
      console.error("Failed to load job roles from localStorage", error);
      setAllJobRoles(initialJobRoleData);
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
    onSave({ code, familyName, description, jobRoles });
  };

  const handleAddJobRoles = (newlySelected: JobRole[]) => {
    setJobRoles(prev => {
        const newJobRoles = [...prev];
        newlySelected.forEach(newItem => {
            if (!newJobRoles.some(existing => existing.id === newItem.id)) {
                newJobRoles.push(newItem);
            }
        });
        return newJobRoles;
    });
  };

  const handleDeleteJobRoles = () => {
    setJobRoles(jobRoles.filter(c => !selectedJobRoles.has(c.id)));
    setSelectedJobRoles(new Set());
  };

  const handleSelectJobRole = (id: string) => {
    const newSelected = new Set(selectedJobRoles);
    if (newSelected.has(id)) {
        newSelected.delete(id);
    } else {
        newSelected.add(id);
    }
    setSelectedJobRoles(newSelected);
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
                    <h3 className="text-lg font-medium">Job Role List</h3>
                    <span className="text-sm font-medium text-muted-foreground">({jobRoles.length})</span>
                </div>
                <div className="flex items-center gap-2">
                    <Button 
                        type="button" 
                        variant="destructive"
                        size="sm"
                        onClick={handleDeleteJobRoles}
                        disabled={selectedJobRoles.size === 0}
                    >
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </Button>
                    <Button type="button" size="sm" onClick={() => setIsAddJobRoleDialogOpen(true)}>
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
                            <TableHead>Role Name</TableHead>
                            <TableHead>Description</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {jobRoles.length > 0 ? (
                            jobRoles.map(jr => (
                                <TableRow key={jr.id}>
                                    <TableCell>
                                        <Checkbox 
                                            checked={selectedJobRoles.has(jr.id)}
                                            onCheckedChange={() => handleSelectJobRole(jr.id)}
                                        />
                                    </TableCell>
                                    <TableCell>{jr.code}</TableCell>
                                    <TableCell>{jr.roleName}</TableCell>
                                    <TableCell className="max-w-xs truncate">{jr.description}</TableCell>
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

        <div className="flex justify-end gap-2 pt-4 border-t sticky bottom-0 bg-background py-4">
            <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
            </Button>
            <Button type="submit">Save</Button>
        </div>
      </form>
      <AddJobRoleDialog
          open={isAddJobRoleDialogOpen}
          onOpenChange={setIsAddJobRoleDialogOpen}
          onAdd={handleAddJobRoles}
          allJobRoles={allJobRoles}
          existingJobRoles={jobRoles}
      />
    </>
  );
}
