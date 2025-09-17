import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BookCopy, AlertTriangle, CheckCircle } from 'lucide-react';
import { employees, competencies, employeeCompetencies } from '@/lib/placeholder-data';
import { skillLevelValues } from '@/lib/types';

export default function StatsCards() {
    const totalEmployees = employees.length;
    const totalCompetencies = competencies.length;
    
    let totalGaps = 0;
    Object.values(employeeCompetencies).flat().forEach(ec => {
        if(skillLevelValues[ec.currentLevel] < skillLevelValues[ec.targetLevel]) {
            totalGaps++;
        }
    });

    const atTarget = Object.values(employeeCompetencies).flat().length - totalGaps;

    const stats = [
        { title: 'Total Employees', value: totalEmployees, icon: Users },
        { title: 'Defined Competencies', value: totalCompetencies, icon: BookCopy },
        { title: 'Competency Gaps', value: totalGaps, icon: AlertTriangle },
        { title: 'Competencies at Target', value: atTarget, icon: CheckCircle },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
            <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
            </Card>
        ))}
        </div>
    );
}
