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
import { X, PlusCircle } from 'lucide-react';
import type { Competency, ProficiencyIndicator } from '@/lib/types';

interface DefineCompetencyFormProps {
  onSave: (competency: Omit<Competency, 'id'>) => void;
  onCancel: () => void;
  competency?: Competency;
}

export function DefineCompetencyForm({ onSave, onCancel, competency }: DefineCompetencyFormProps) {
  const [name, setName] = useState(competency?.name || '');
  const [code, setCode] = useState(competency?.code || '');
  const [category, setCategory] = useState<Competency['category'] | ''>(competency?.category || '');
  const [definition, setDefinition] = useState(competency?.definition || '');
  const [proficiencyScale, setProficiencyScale] = useState<ProficiencyIndicator[]>(
    competency?.proficiencyScale || [{ level: 1, description: '' }]
  );

  const handleAddScale = () => {
    const nextLevel = proficiencyScale.length > 0 ? Math.max(...proficiencyScale.map(p => p.level)) + 1 : 1;
    setProficiencyScale([...proficiencyScale, { level: nextLevel, description: '' }]);
  };

  const handleRemoveScale = (index: number) => {
    setProficiencyScale(proficiencyScale.filter((_, i) => i !== index));
  };

  const handleScaleChange = (index: number, field: keyof ProficiencyIndicator, value: string | number) => {
    const newScale = [...proficiencyScale];
    const item = newScale[index];
    (item[field] as any) = value;
    setProficiencyScale(newScale);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !category || !definition) {
        // Basic validation
        return;
    }
    onSave({ name, code, category, definition, proficiencyScale });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-rows-[1fr_auto] gap-6 max-h-[80vh]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pr-4">
        <div className="space-y-2">
          <Label htmlFor="competency-name">Competency Name</Label>
          <Input
            id="competency-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="competency-code">Code</Label>
          <Input
            id="competency-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="competency-category">Category</Label>
          <Select
            value={category}
            onValueChange={(value) => setCategory(value as Competency['category'])}
            required
          >
            <SelectTrigger id="competency-category">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Technical">Technical</SelectItem>
              <SelectItem value="Leadership">Leadership</SelectItem>
              <SelectItem value="Communication">Communication</SelectItem>
              <SelectItem value="Business Acumen">Business Acumen</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="competency-definition">Definition</Label>
          <Textarea
            id="competency-definition"
            value={definition}
            onChange={(e) => setDefinition(e.target.value)}
            rows={3}
            required
          />
        </div>
        <div className="space-y-4 md:col-span-2">
            <h4 className="font-medium text-lg">Proficiency Scale</h4>
            <div className="space-y-4">
            {proficiencyScale.map((scale, index) => (
                <div key={index} className="flex items-start gap-4 p-4 border rounded-md">
                    <div className="grid grid-cols-1 md:grid-cols-[80px_1fr] gap-4 flex-1">
                        <div className="space-y-2">
                            <Label htmlFor={`level-${index}`}>Level</Label>
                            <Input
                                id={`level-${index}`}
                                type="number"
                                value={scale.level}
                                onChange={(e) => handleScaleChange(index, 'level', parseInt(e.target.value))}
                                min={1}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor={`indicator-${index}`}>Indicator</Label>
                            <Textarea
                                id={`indicator-${index}`}
                                value={scale.description}
                                onChange={(e) => handleScaleChange(index, 'description', e.target.value)}
                                rows={2}
                            />
                        </div>
                </div>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveScale(index)}
                    className="shrink-0 mt-6"
                >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Remove Scale</span>
                </Button>
                </div>
            ))}
            </div>
            <Button type="button" variant="outline" onClick={handleAddScale}>
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Level
            </Button>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save Competency</Button>
      </div>
    </form>
  );
}
