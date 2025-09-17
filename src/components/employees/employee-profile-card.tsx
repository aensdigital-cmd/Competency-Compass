import Image from 'next/image';
import type { Employee } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Mail, Briefcase, Users, CalendarDays, UserCheck } from 'lucide-react';

export default function EmployeeProfileCard({ employee }: { employee: Employee }) {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <Image
          src={employee.avatarUrl}
          alt={employee.name}
          width={100}
          height={100}
          className="rounded-full mb-2"
          data-ai-hint="employee avatar"
        />
        <CardTitle>{employee.name}</CardTitle>
        <CardDescription>{employee.role}</CardDescription>
      </CardHeader>
      <CardContent>
        <Separator className="my-4" />
        <ul className="space-y-4 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span>{employee.email}</span>
            </li>
            <li className="flex items-center gap-3">
                <Briefcase className="h-4 w-4" />
                <span>{employee.department}</span>
            </li>
            <li className="flex items-center gap-3">
                <UserCheck className="h-4 w-4" />
                <span>Manager: {employee.manager || 'N/A'}</span>
            </li>
            <li className="flex items-center gap-3">
                <CalendarDays className="h-4 w-4" />
                <span>Hired on: {new Date(employee.hireDate).toLocaleDateString()}</span>
            </li>
        </ul>
      </CardContent>
    </Card>
  );
}
