import { PageHeader } from '@/components/shared/page-header';
import AiSuggestions from '@/components/competencies/ai-suggestions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AiSuggestionsPage() {
  return (
    <div>
      <PageHeader
        title="AI Suggestions"
        description="Get AI-powered suggestions for role-based competencies."
      />
      <Card>
        <CardHeader>
          <CardTitle>AI Competency Suggestions</CardTitle>
          <CardDescription>
            Enter a job role description to get competency suggestions from our AI assistant.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AiSuggestions />
        </CardContent>
      </Card>
    </div>
  );
}
