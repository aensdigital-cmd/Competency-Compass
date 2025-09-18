'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { employees as initialEmployees, competencies as allCompetencies, employeeCompetencies as initialEmployeeCompetencies } from '@/lib/placeholder-data';
import { MoreHorizontal, Search, PlusCircle, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState, useMemo, useEffect } from 'react';
import type { Employee, EmployeeCompetency, Competency, SkillLevel } from '@/lib/types';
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
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { skillLevelValues } from '@/lib/types';

export default function EmployeeTable() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [employeeCompetencies, setEmployeeCompetencies] = useState<Record<string, EmployeeCompetency[]>>(initialEmployeeCompetencies);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [selectedEmployeeCompetencies, setSelectedEmployeeCompetencies] = useState<EmployeeCompetency[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  const [competencies, setCompetencies] = useState<Competency[]>([]);

  useEffect(() => {
    const storedCompetencies = localStorage.getItem('competencies');
    if (storedCompetencies) {
      setCompetencies(JSON.parse(storedCompetencies));
    } else {
      setCompetencies(allCompetencies);
    }
  }, []);

  const filteredEmployees = useMemo(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    if (!lowercasedQuery) {
      return employees;
    }
    return employees.filter(employee =>
      employee.name.toLowerCase().includes(lowercasedQuery) ||
      employee.email.toLowerCase().includes(lowercasedQuery) ||
      employee.role.toLowerCase().includes(lowercasedQuery) ||
      employee.department.toLowerCase().includes(lowercasedQuery)
    );
  }, [employees, searchQuery]);

  const handleEditClick = (employee: Employee) => {
    setSelectedEmployee({ ...employee });
    setSelectedEmployeeCompetencies(employeeCompetencies[employee.id] || []);
    setIsEditDialogOpen(true);
  };

  const handleDeleteClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsDeleteDialogOpen(true);
  };

  const handleSaveChanges = () => {
    if (!selectedEmployee) return;
    setEmployees(
      employees.map((e) => (e.id === selectedEmployee.id ? selectedEmployee : e))
    );
    setEmployeeCompetencies({
      ...employeeCompetencies,
      [selectedEmployee.id]: selectedEmployeeCompetencies,
    });
    setIsEditDialogOpen(false);
    setSelectedEmployee(null);
    toast({
      title: 'Success',
      description: 'Employee details updated successfully.',
    });
  };

  const handleDeleteConfirm = () => {
    if (!selectedEmployee) return;
    setEmployees(employees.filter((e) => e.id !== selectedEmployee.id));
    const newEmployeeCompetencies = { ...employeeCompetencies };
    delete newEmployeeCompetencies[selectedEmployee.id];
    setEmployeeCompetencies(newEmployeeCompetencies);
    setIsDeleteDialogOpen(false);
    setSelectedEmployee(null);
     toast({
      title: 'Success',
      description: 'Employee has been deleted.',
    });
  };

  const handleFieldChange = (field: keyof Employee, value: string) => {
    if (selectedEmployee) {
      setSelectedEmployee({ ...selectedEmployee, [field]: value });
    }
  };

  const handleAddCompetency = () => {
    const unassignedCompetencies = competencies.filter(c => !selectedEmployeeCompetencies.some(ec => ec.competency.id === c.id));
    if (unassignedCompetencies.length > 0) {
      setSelectedEmployeeCompetencies([
        ...selectedEmployeeCompetencies,
        {
          competency: unassignedCompetencies[0],
          currentLevel: 'Novice',
          targetLevel: 'Novice',
          assessments: []
        }
      ]);
    } else {
      toast({
        variant: 'destructive',
        title: 'No more competencies',
        description: 'All available competencies have been assigned.',
      });
    }
  };

  const handleRemoveCompetency = (index: number) => {
    setSelectedEmployeeCompetencies(selectedEmployeeCompetencies.filter((_, i) => i !== index));
  }

  const handleCompetencyChange = (index: number, competencyId: string) => {
    const newCompetencies = [...selectedEmployeeCompetencies];
    const newCompetency = competencies.find(c => c.id === competencyId);
    if (newCompetency) {
      newCompetencies[index].competency = newCompetency;
      setSelectedEmployeeCompetencies(newCompetencies);
    }
  };
  
  const handleLevelChange = (index: number, levelType: 'currentLevel' | 'targetLevel', value: SkillLevel) => {
    const newCompetencies = [...selectedEmployeeCompetencies];
    newCompetencies[index][levelType] = value;
    setSelectedEmployeeCompetencies(newCompetencies);
  };

  return (
    <>
      <Card>
        <CardHeader>
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search employees..."
                    className="pl-8 sm:w-[300px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <Image
                          src={employee.avatarUrl}
                          alt={employee.name}
                          width={40}
                          height={40}
                          className="rounded-full"
                          data-ai-hint="employee avatar"
                        />
                        <div className="flex flex-col">
                          <span className="font-semibold">{employee.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {employee.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{employee.role}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{employee.department}</Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/employees/${employee.id}`}>
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditClick(employee)}>
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeleteClick(employee)} className="text-destructive">
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                      No results found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {/* Edit Dialog */}
      <Dialog
        open={isEditDialogOpen}
        onOpenChange={(open) => {
          setIsEditDialogOpen(open);
          if (!open) {
            setSelectedEmployee(null);
          }
        }}
      >
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Employee</DialogTitle>
            <DialogDescription>
              Make changes to the employee profile here. Click save when you're
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={selectedEmployee?.name || ''}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={selectedEmployee?.email || ''}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="role" className="text-right">
                Role
              </Label>
              <Input
                id="role"
                value={selectedEmployee?.role || ''}
                onChange={(e) => handleFieldChange('role', e.target.value)}
                className="col-span-3"
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="department" className="text-right">
                Department
              </Label>
              <Input
                id="department"
                value={selectedEmployee?.department || ''}
                onChange={(e) => handleFieldChange('department', e.target.value)}
                className="col-span-3"
              />
            </div>
            
            <div className="col-span-4">
              <h4 className="font-semibold mt-4 mb-2">Assigned Competencies</h4>
              <div className="space-y-4">
                {selectedEmployeeCompetencies.map((ec, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-2 items-center p-2 border rounded-md">
                    <Select value={ec.competency.id} onValueChange={(value) => handleCompetencyChange(index, value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Competency" />
                      </SelectTrigger>
                      <SelectContent>
                        {competencies
                          .filter(c => 
                            !selectedEmployeeCompetencies.some((sec, secIndex) => sec.competency.id === c.id && secIndex !== index) || c.id === ec.competency.id
                          )
                          .map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Select value={ec.currentLevel} onValueChange={(value) => handleLevelChange(index, 'currentLevel', value as SkillLevel)}>
                      <SelectTrigger className="w-[120px]">
                         <SelectValue placeholder="Current" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(skillLevelValues).map(level => (
                           <SelectItem key={level} value={level}>{level}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                     <Select value={ec.targetLevel} onValueChange={(value) => handleLevelChange(index, 'targetLevel', value as SkillLevel)}>
                      <SelectTrigger className="w-[120px]">
                         <SelectValue placeholder="Target" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(skillLevelValues).map(level => (
                           <SelectItem key={level} value={level}>{level}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button variant="ghost" size="icon" onClick={() => handleRemoveCompetency(index)}>
                      <X className="h-4 w-4"/>
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="outline" size="sm" className="mt-4" onClick={handleAddCompetency}>
                <PlusCircle className="h-4 w-4 mr-2" />
                Assign Competency
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Delete Confirmation Dialog */}
       <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the employee record.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
