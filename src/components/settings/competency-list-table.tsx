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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  RotateCcw,
  Trash2,
  Plus,
  CheckCircle2,
  XCircle,
  Upload,
  Download,
} from 'lucide-react';
import type { CompetencySetting, ProficiencyIndicator } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { CompetencyForm } from './competency-form';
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
import * as XLSX from 'xlsx';
import { Label } from '../ui/label';

export function CompetencyListTable({ initialData }: { initialData: CompetencySetting[] }) {
  const [data, setData] = useState<CompetencySetting[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('competencySettings');
      if (storedData) {
        setData(JSON.parse(storedData));
      } else {
        setData(initialData);
        // Also set initial data to localStorage
        localStorage.setItem('competencySettings', JSON.stringify(initialData));
      }
    } catch (error) {
      console.error("Failed to parse competency settings from localStorage", error);
      setData(initialData);
    }
  }, [initialData]);

  const updateAndStoreData = (newData: CompetencySetting[]) => {
    setData(newData);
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
  
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch =
        item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.competencyName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && item.active) ||
        (statusFilter === 'inactive' && !item.active);
      return matchesSearch && matchesStatus;
    });
  }, [data, searchQuery, statusFilter]);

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

  const handleAddCompetency = (newItem: Omit<CompetencySetting, 'id'>) => {
    const newCompetency: CompetencySetting = {
      id: `comp-${Date.now()}`,
      ...newItem,
    };
    updateAndStoreData([...data, newCompetency]);
    setIsAddDialogOpen(false);
    toast({
        title: 'Success',
        description: 'New competency added successfully.',
    });
  };

  const handleDelete = () => {
    const newData = data.filter((item) => !selectedRows.has(item.id));
    updateAndStoreData(newData);
    setSelectedRows(new Set());
    setIsDeleteDialogOpen(false);
    toast({
        title: 'Success',
        description: `${selectedRows.size} item(s) have been deleted.`,
    });
  };

  const handleRowClick = (id: string) => {
    router.push(`/settings/competency/${id}`);
  };

  const handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const fileContent = e.target?.result;
        const workbook = XLSX.read(fileContent, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][];

        if (jsonData.length < 2) {
          throw new Error("Excel file is empty or has only headers.");
        }
        
        // Skip header row
        const rows = jsonData.slice(1);
        const newCompetencies: CompetencySetting[] = rows.map((row, index) => {
          if (!row[0] || !row[1] || !row[2]) {
             throw new Error(`Row ${index + 2} is missing required data (Code, Name, or Type).`);
          }
          const proficiencyScale: ProficiencyIndicator[] = [];
          for (let i = 5; i < row.length; i += 2) {
            if (row[i] && row[i+1]) {
               proficiencyScale.push({ level: parseInt(row[i]), description: row[i+1] });
            }
          }

          return {
            id: `comp-${Date.now()}-${index}`,
            code: row[0],
            competencyName: row[1],
            type: row[2] as any,
            definition: row[3] || '',
            active: String(row[4]).toLowerCase() === 'true',
            behaviours: [], // Behaviours are not imported from this simple template
            proficiencyScale,
          };
        });

        updateAndStoreData([...data, ...newCompetencies]);
        setIsImportDialogOpen(false);
        toast({
          title: 'Success',
          description: `${newCompetencies.length} competencies imported successfully.`
        });
      } catch (error: any) {
        console.error("Failed to import file", error);
        toast({
          variant: 'destructive',
          title: 'Import Error',
          description: error.message || 'An unexpected error occurred during import.'
        });
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleDownloadTemplate = () => {
    const headers = [
      "Code", 
      "Competency Name", 
      "Type", 
      "Definition", 
      "Active",
      "Level 1",
      "Description 1",
      "Level 2",
      "Description 2",
      "Level 3",
      "Description 3"
    ];
    const sampleData = [
      ["FIN-01", "Financial Analysis", "Skill", "Ability to analyze financial data.", true, 1, "Basic understanding", 2, "Can create reports", 3, "Advanced modeling"],
      ["LEAD-02", "Team Leadership", "Personal Characteristic / Behaviour", "Ability to lead and motivate a team.", true, 1, "Understands theory", 2, "Can lead small projects", 3, "Leads complex teams"]
    ];

    const worksheetData = [headers, ...sampleData];
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Competency Template");
    XLSX.writeFile(workbook, "Competency_Template.xlsx");
  };

  const handleDownloadData = () => {
    if (data.length === 0) {
        toast({
            variant: 'destructive',
            title: 'No Data',
            description: 'There is no competency data to download.',
        });
        return;
    }

    const maxLevels = Math.max(...data.map(c => c.proficiencyScale.length), 0);
    
    const headers = ["Code", "Competency Name", "Type", "Definition", "Active"];
    for (let i = 1; i <= maxLevels; i++) {
        headers.push(`Level ${i}`, `Description ${i}`);
    }
    
    const rows = data.map(item => {
        const rowData: (string | boolean | number)[] = [
            item.code,
            item.competencyName,
            item.type,
            item.definition,
            item.active
        ];
        
        const scaleMap = new Map(item.proficiencyScale.map(p => [p.level, p.description]));
        for (let i = 1; i <= maxLevels; i++) {
            rowData.push(i);
            rowData.push(scaleMap.get(i) || "");
        }
        
        return rowData;
    });

    const worksheetData = [headers, ...rows];
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Competency Data");
    XLSX.writeFile(workbook, "Competency_Data.xlsx");
  };


  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Competency List</CardTitle>
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 w-48"
                />
              </div>
              <Button variant="outline" size="icon">
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Select
                value={statusFilter}
                onValueChange={setStatusFilter}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleDownloadData}>
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
              <Button variant="outline" onClick={() => setIsImportDialogOpen(true)}>
                <Upload className="mr-2 h-4 w-4" />
                Import
              </Button>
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
                <TableRow>
                  <TableHead className="w-[50px]">
                    <Checkbox
                      checked={
                        selectedRows.size > 0 && selectedRows.size === filteredData.length
                      }
                      onCheckedChange={(checked) => handleSelectAll(!!checked)}
                    />
                  </TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Competency Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Definition</TableHead>
                  <TableHead>Active</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((item) => (
                  <TableRow 
                    key={item.id}
                    onClick={() => handleRowClick(item.id)}
                    className="cursor-pointer"
                  >
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedRows.has(item.id)}
                        onCheckedChange={() => handleSelectRow(item.id)}
                      />
                    </TableCell>
                    <TableCell>{item.code}</TableCell>
                    <TableCell className="font-medium">{item.competencyName}</TableCell>
                    <TableCell>{item.type}</TableCell>
                    <TableCell className="max-w-xs truncate">{item.definition}</TableCell>
                    <TableCell>
                      {item.active ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
                <DialogTitle>Add New Competency</DialogTitle>
                <DialogDescription>
                    Fill in the details for the new competency.
                </DialogDescription>
            </DialogHeader>
            <CompetencyForm
                onSave={handleAddCompetency}
                onCancel={() => setIsAddDialogOpen(false)}
            />
        </DialogContent>
      </Dialog>
      
      <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Import Competencies from Excel</DialogTitle>
            <DialogDescription>
               Unggah file .xlsx untuk mengimpor data. Pastikan format kolom sesuai dengan template.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="excel-file">1. Upload File</Label>
              <Input id="excel-file" type="file" accept=".xlsx" onChange={handleImportFile} />
            </div>
             <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label>2. Download Template</Label>
              <Button variant="outline" onClick={handleDownloadTemplate}>
                <Download className="mr-2 h-4 w-4" />
                Download Template
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsImportDialogOpen(false)}>Close</Button>
          </DialogFooter>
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
              This action cannot be undone. This will permanently delete the selected competencies.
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
