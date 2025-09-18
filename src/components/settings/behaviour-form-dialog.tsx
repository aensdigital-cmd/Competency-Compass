'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Behaviour, BehaviourRating } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface BehaviourFormDialogProps {
  onSave: (behaviour: Omit<Behaviour, 'id'>) => void;
  onCancel: () => void;
  behaviour?: Behaviour | null;
}

const defaultRatingScale = () => Array.from({ length: 5 }, (_, i) => ({
  level: i + 1,
  description: '',
}));


export function BehaviourFormDialog({ onSave, onCancel, behaviour }: BehaviourFormDialogProps) {
  const [name, setName] = useState(behaviour?.name || '');
  const [ratingScale, setRatingScale] = useState<BehaviourRating[]>(
    behaviour?.ratingScale || defaultRatingScale()
  );
  const { toast } = useToast();
  
  const handleScaleChange = (level: number, description: string) => {
    setRatingScale(
      ratingScale.map(item =>
        item.level === level ? { ...item, description } : item
      )
    );
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Behaviour name is required.',
      });
      return;
    }
    onSave({ name, ratingScale });
  };

  return (
    <Dialog open={true} onOpenChange={(open) => !open && onCancel()}>
      <DialogContent className="sm:max-w-3xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add Behaviour to Competency</DialogTitle>
            <DialogDescription>
              Define the behaviour and its rating scale.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="behaviour-name">Behaviour</Label>
              <Input
                id="behaviour-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {ratingScale.map((item) => (
                <div key={item.level} className="grid grid-cols-[auto_1fr] items-start gap-4">
                    <Label className="pt-2 text-right">{item.level}</Label>
                    <div className="space-y-1">
                        <span className="text-sm font-medium">Description</span>
                        <Textarea
                            value={item.description}
                            onChange={(e) => handleScaleChange(item.level, e.target.value)}
                            rows={3}
                            placeholder="-"
                        />
                    </div>
                </div>
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
