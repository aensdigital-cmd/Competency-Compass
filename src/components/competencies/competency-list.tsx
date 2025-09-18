'use client';

import { useState, useEffect, useMemo } from 'react';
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
import { MoreHorizontal, PlusCircle, ArrowUpDown, Search } from 'lucide-react';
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
import { DefineCompetencyForm } from './define-competency-form';
import { Input } from '@/components/ui/input';

type SortKey = keyof Competency;
type SortDirection = 'asc' | 'desc';

export default function CompetencyList() {
  const [competencies, setCompetencies] = useState<Competency[]>([]);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedCompetency, setSelectedCompetency] =
    useState<Competency | null>(null);
  const { toast } = useToast();
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection } | null>({ key: 'name', direction: 'asc' });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const storedCompetencies = localStorage.getItem('competencies');
    if (storedCompetencies) {
      setCompetencies(JSON.parse(storedCompetencies));
    } else {
      setCompetencies(initialCompetencies);
    }
  }, []);

  const filteredCompetencies = useMemo(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    if (!lowercasedQuery) {
      return competencies;
    }
    return competencies.filter(competency =>
      competency.name.toLowerCase().includes(lowercasedQuery) ||
      competency.category.toLowerCase().includes(lowercasedQuery) ||
      (competency.code && competency.code.toLowerCase().includes(lowercasedQuery))
    );
  }, [competencies, searchQuery]);

  const sortedCompetencies = useMemo(() => {
    let sortableItems = [...filteredCompetencies];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredCompetencies, sortConfig]);


  const requestSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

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
  
  const handleViewClick = (competency: Competency) => {
    setSelectedCompetency(competency);
    setIsViewDialogOpen(true);
  }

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

  const getSortIndicator = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-50" />;
    }
    return sortConfig.direction === 'asc' ? ' ▲' : ' ▼';
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Competency Library</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search competencies..."
                    className="pl-8 sm:w-[300px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <Button onClick={() => setIsAddDialogOpen(true)}>
                <PlusCircle className="h-4 w-4 mr-2" />
                Define Competency
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>
                            <Button variant="ghost" onClick={() => requestSort('name')} className="group px-0">
                                Competency
                                {getSortIndicator('name')}
                            </Button>
                        </TableHead>
                        <TableHead>
                            <Button variant="ghost" onClick={() => requestSort('category')} className="group px-0">
                                Category
                                {getSortIndicator('category')}
                            </Button>
                        </TableHead>
                        <TableHead>Definition</TableHead>
                        <TableHead><span className="sr-only">Actions</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sortedCompetencies.length > 0 ? (
                        sortedCompetencies.map((c) => (
                            <TableRow key={c.id}>
                                <TableCell className="font-medium">
                                    <div className="flex flex-col">
                                        <span className="font-semibold">{c.name}</span>
                                        {c.code && <span className="text-sm text-muted-foreground">{c.code}</span>}
                                    </div>
                                </TableCell>
                                <TableCell><Badge variant="outline">{c.category}</Badge></TableCell>
                                <TableCell className="max-w-sm truncate">{c.definition}</TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                        <MoreHorizontal className="h-4 w-4" />
                                        <span className="sr-only">Toggle menu</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => handleViewClick(c)}>
                                            View Details
                                        </DropdownMenuItem>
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
          </div>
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
      
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
            {selectedCompetency && (
                 <>
                    <DialogHeader>
                        <DialogTitle>{selectedCompetency.name} {selectedCompetency.code && `(${selectedCompetency.code})`}</DialogTitle>
                        <DialogDescription asChild>
                           <div className="pt-1">
                             <Badge variant="outline">{selectedCompetency.category}</Badge>
                           </div>
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-4">
                        <div>
                            <h4 className="font-semibold">Definition</h4>
                            <p className="text-muted-foreground">{selectedCompetency.definition}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Proficiency Scale</h4>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[100px]">Level</TableHead>
                                        <TableHead>Indicator</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {selectedCompetency.proficiencyScale.map(indicator => (
                                        <TableRow key={indicator.level}>
                                            <TableCell className="font-medium">{indicator.level}</TableCell>
                                            <TableCell>{indicator.description}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </>
            )}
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
