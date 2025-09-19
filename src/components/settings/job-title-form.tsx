'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { JobTitle } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface JobTitleFormProps {
  onSave: (jobTitle: Omit<JobTitle, 'id'>) => void;
  onCancel: () => void;
  jobTitle?: JobTitle;
}

export function JobTitleForm({ onSave, onCancel, jobTitle }: JobTitleFormProps) {
  const [code, setCode] = useState(jobTitle?.code || '');
  const [titleName, setTitleName] = useState(jobTitle?.titleName || '');
  const [description, setDescription] = useState(jobTitle?.description || '');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !titleName) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Code and Title Name are required.',
      });
      return;
    }
    onSave({ code, titleName, description });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="code">Code</Label>
        <Input
          id="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="titleName">Title Name</Label>
        <Input
          id="titleName"
          value={titleName}
          onChange={(e) => setTitleName(e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
