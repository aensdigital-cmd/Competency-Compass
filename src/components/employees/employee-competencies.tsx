import type { EmployeeCompetency } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { skillLevelValues } from '@/lib/types';

function getBadgeVariant(level: string) {
    switch (level) {
        case 'Novice': return 'outline';
        case 'Beginner': return 'secondary';
        case 'Intermediate': return 'default';
        case 'Advanced': return 'default';
        case 'Expert': return 'default';
        default: return 'secondary';
    }
}
function getProgressColor(level: string) {
    switch (level) {
        case 'Novice': return 'bg-red-500';
        case 'Beginner': return 'bg-yellow-500';
        case 'Intermediate': return 'bg-blue-500';
        case 'Advanced': return 'bg-green-500';
        case 'Expert': return 'bg-purple-500';
        default: return 'bg-gray-500';
    }
}

export default function EmployeeCompetencies({
  competencies,
}: {
  competencies: EmployeeCompetency[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Competencies & Assessments</CardTitle>
        <CardDescription>
          Tracking of assigned skills and proficiency levels.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Competency</TableHead>
              <TableHead>Proficiency</TableHead>
              <TableHead>Current Level</TableHead>
              <TableHead>Target Level</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {competencies.map(({ competency, currentLevel, targetLevel }) => {
              const currentValue = skillLevelValues[currentLevel];
              const targetValue = skillLevelValues[targetLevel];
              const progressPercentage = (currentValue / targetValue) * 100;
              return (
                <TableRow key={competency.id}>
                  <TableCell className="font-medium">{competency.name}</TableCell>
                  <TableCell>
                    <Progress value={progressPercentage} className="h-2"/>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getBadgeVariant(currentLevel)}>{skillLevelValues[currentLevel]}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{skillLevelValues[targetLevel]}</Badge>
                  </TableCell>
                </TableRow>
              );
            })}
             {competencies.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground">
                        No competencies assigned yet.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
