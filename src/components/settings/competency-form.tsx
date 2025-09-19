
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
import type { CompetencySetting, Behaviour, ProficiencyIndicator } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2, X, PlusCircle } from 'lucide-react';
import { BehaviourFormDialog } from './behaviour-form-dialog';

interface CompetencyFormProps {
  onSave: (data: Omit<CompetencySetting, 'id'>) => void;
  onCancel: () => void;
  competency?: CompetencySetting;
}

export function CompetencyForm({ onSave, onCancel, competency }: CompetencyFormProps) {
  const [code, setCode] = useState(competency?.code || '');
  const [competencyName, setCompetencyName] = useState(competency?.competencyName || '');
  const [type, setType] = useState<CompetencySetting['type'] | ''>(competency?.type || '');
  const [definition, setDefinition] = useState(competency?.definition || '');
  const [active, setActive] = useState(competency?.active ?? true);
  const [behaviours, setBehaviours] = useState<Behaviour[]>(competency?.behaviours || []);
  const [proficiencyScale, setProficiencyScale] = useState<ProficiencyIndicator[]>(
    competency?.proficiencyScale || [{ level: 1, description: '' }]
  );
  const [isBehaviourDialogOpen, setIsBehaviourDialogOpen] = useState(false);
  const [selectedBehaviour, setSelectedBehaviour] = useState<Behaviour | null>(null);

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
    onSave({ code, competencyName, type, definition, active, behaviours, proficiencyScale });
  };

  const handleAddBehaviourClick = () => {
    setSelectedBehaviour(null);
    setIsBehaviourDialogOpen(true);
  };

  const handleEditBehaviourClick = (behaviour: Behaviour) => {
    setSelectedBehaviour(behaviour);
    setIsBehaviourDialogOpen(true);
  }

  const handleDeleteBehaviour = (behaviourId: string) => {
    setBehaviours(behaviours.filter(b => b.id !== behaviourId));
  }

  const handleSaveBehaviour = (behaviour: Omit<Behaviour, 'id'>) => {
    if (selectedBehaviour) {
        // Update existing
        setBehaviours(behaviours.map(b => b.id === selectedBehaviour.id ? { ...b, ...behaviour } : b));
    } else {
        // Add new
        const newBehaviour: Behaviour = {
            id: `b-${Date.now()}`,
            ...behaviour,
        };
        setBehaviours([...behaviours, newBehaviour]);
    }
    setIsBehaviourDialogOpen(false);
    setSelectedBehaviour(null);
  }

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


  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto pr-4">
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
             <div className="flex items-center space-x-2 pt-6">
                <Switch id="active" checked={active} onCheckedChange={setActive} />
                <Label htmlFor="active">Active</Label>
            </div>
            <div className="space-y-2 md:col-span-2">
                <Label htmlFor="definition">Definition</Label>
                <Textarea id="definition" value={definition} onChange={(e) => setDefinition(e.target.value)} />
            </div>

            <div className="space-y-4 md:col-span-2">
              <h4 className="font-medium text-lg">Proficiency Scale (Skala Kecakapan)</h4>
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

        <div className="flex justify-end gap-2 pt-4 border-t sticky bottom-0 bg-background py-4">
            <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
            </Button>
            <Button type="submit">Save</Button>
        </div>
      </form>
    </>
  );
}
