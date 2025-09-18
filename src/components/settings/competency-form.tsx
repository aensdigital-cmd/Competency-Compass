'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import type { CompetencySetting } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface CompetencyFormProps {
  onSave: (data: Omit<CompetencySetting, 'id'>) => void;
  onCancel: () => void;
  competency?: CompetencySetting;
}

export function CompetencyForm({ onSave, onCancel, competency }: CompetencyFormProps) {
  const [code, setCode] = useState(competency?.code || '');
  const [competencyName, setCompetencyName] = useState(competency?.competencyName || '');
  const [type, setType] = useState<CompetencySetting['type'] | ''>(competency?.type || '');
  const [description, setDescription] = useState(competency?.description || '');
  const [active, setActive] = useState(competency?.active ?? true);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !competencyName || !type) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
      });
      return;
    }
    onSave({ code, competencyName, type, description, active });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="code">Code</Label>
        <Input id="code" value={code} onChange={(e) => setCode(e.target.value)} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="competencyName">Competency Name</Label>
        <Input id="competencyName" value={competencyName} onChange={(e) => setCompetencyName(e.target.value)} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="type">Type</Label>
        <Select value={type} onValueChange={(value) => setType(value as CompetencySetting['type'])} required>
          <SelectTrigger id="type">
            <SelectValue placeholder="Select a type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Personal Characteristic / Behaviour">Personal Characteristic / Behaviour</SelectItem>
            <SelectItem value="Knowledge">Knowledge</SelectItem>
            <SelectItem value="Skill">Skill</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="active" checked={active} onCheckedChange={setActive} />
        <Label htmlFor="active">Active</Label>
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
