'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Wand2, Loader2, CheckCircle } from 'lucide-react';
import { suggestCompetenciesBasedOnRole, type SuggestCompetenciesBasedOnRoleOutput } from '@/ai/flows/suggest-competencies-based-on-role';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type Suggestion = SuggestCompetenciesBasedOnRoleOutput['suggestedCompetencies'][0];

export default function AiSuggestions() {
    const [jobDescription, setJobDescription] = useState('');
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!jobDescription.trim()) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Please enter a job role description.',
            });
            return;
        }

        setIsLoading(true);
        setSuggestions([]);

        try {
            const result = await suggestCompetenciesBasedOnRole({ jobRoleDescription: jobDescription });
            setSuggestions(result.suggestedCompetencies);
        } catch (error) {
            console.error('AI suggestion failed:', error);
            toast({
                variant: 'destructive',
                title: 'AI Suggestion Failed',
                description: 'Could not generate suggestions. Please try again.',
            });
        } finally {
            setIsLoading(false);
        }
    };


  return (
    <div className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="job-description">Job Role Description</Label>
                <Textarea 
                    id="job-description"
                    placeholder="e.g., Senior Frontend Engineer responsible for building and maintaining our React-based design system..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    rows={5}
                    disabled={isLoading}
                />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                    <Wand2 className="h-4 w-4 mr-2" />
                )}
                <span>{isLoading ? 'Generating...' : 'Get Suggestions'}</span>
            </Button>
        </form>

        {suggestions.length > 0 && (
            <div className="space-y-3 pt-4">
                <h4 className="font-semibold flex items-center gap-2"><CheckCircle className="text-primary h-5 w-5"/> Suggested Competencies</h4>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Competency</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Level</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {suggestions.map((suggestion, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">{suggestion.competency}</TableCell>
                                    <TableCell>{suggestion.description}</TableCell>
                                    <TableCell>{suggestion.level}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        )}
    </div>
  );
}
