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
import type { CompetencySetting, Behaviour } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2 } from 'lucide-react';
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
  const [description, setDescription] = useState(competency?.description || '');
  const [active, setActive] = useState(competency?.active ?? true);
  const [behaviours, setBehaviours] = useState<Behaviour[]>(competency?.behaviours || []);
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
    onSave({ code, competencyName, type, description, active, behaviours });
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

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="flex items-center space-x-2 pt-6">
                <Switch id="active" checked={active} onCheckedChange={setActive} />
                <Label htmlFor="active">Active</Label>
            </div>
        </div>

        <div>
            <h3 className="text-lg font-medium mb-2">Behaviour</h3>
            <div className="border rounded-md">
                <div className="p-4 space-y-2">
                {behaviours.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">No behaviours added.</p>
                ) : (
                    behaviours.map(b => (
                        <div key={b.id} className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50">
                            <span className="font-medium">{b.name}</span>
                            <div className="flex items-center gap-2">
                                <Button type="button" variant="link" size="sm" onClick={() => handleEditBehaviourClick(b)}>Edit</Button>
                                <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteBehaviour(b.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))
                )}
                </div>
                 <div className="flex justify-end p-4 border-t">
                    <Button type="button" onClick={handleAddBehaviourClick}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add
                    </Button>
                 </div>
            </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
            </Button>
            <Button type="submit">Save</Button>
        </div>
      </form>
      {isBehaviourDialogOpen && (
        <BehaviourFormDialog
          behaviour={selectedBehaviour}
          onSave={handleSaveBehaviour}
          onCancel={() => setIsBehaviourDialogOpen(false)}
        />
      )}
    </>
  );
}
