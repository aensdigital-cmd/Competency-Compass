
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import type { CompetencyCategory } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface CompetencyCategoryFormProps {
  onSave: (category: Omit<CompetencyCategory, 'id'>) => void;
  onCancel: () => void;
  category?: CompetencyCategory;
}

export function CompetencyCategoryForm({ onSave, onCancel, category }: CompetencyCategoryFormProps) {
  const [code, setCode] = useState(category?.code || '');
  const [categoryName, setCategoryName] = useState(category?.categoryName || '');
  const [description, setDescription] = useState(category?.description || '');
  const [active, setActive] = useState(category?.active ?? true);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !categoryName || !description) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
      });
      return;
    }
    onSave({ code, categoryName, description, active });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 py-4">
      <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] items-center gap-4">
        <Label htmlFor="code" className="text-right">
          Code <span className="text-destructive">*</span>
        </Label>
        <Input
          id="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Code"
          required
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] items-center gap-4">
        <Label htmlFor="categoryName" className="text-right">
          Category Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id="categoryName"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          placeholder="Category Name"
          required
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] items-center gap-4">
        <Label htmlFor="status" className="text-right">
          Status
        </Label>
        <div className="flex items-center gap-2">
            <Switch id="status" checked={active} onCheckedChange={setActive} />
            <span>Active</span>
        </div>
      </div>
       <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] items-start gap-4">
        <Label htmlFor="description" className="text-right pt-2">
          Description <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          rows={4}
          required
        />
      </div>
      <div className="flex justify-end pt-4">
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
