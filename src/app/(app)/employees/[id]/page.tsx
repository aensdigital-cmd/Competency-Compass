import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { employees, employeeCompetencies } from '@/lib/placeholder-data';
import EmployeeProfileCard from '@/components/employees/employee-profile-card';
import EmployeeCompetencies from '@/components/employees/employee-competencies';
import { ArrowLeft } from 'lucide-react';

export default function EmployeeDetailPage({ params }: { params: { id: string } }) {
  const employee = employees.find((e) => e.id === params.id);
  const competencies = employeeCompetencies[params.id] || [];

  if (!employee) {
    notFound();
  }

  return (
    <div>
      <PageHeader title={employee.name} description={`Profile for ${employee.role}`}>
        <Button variant="outline" asChild>
          <Link href="/employees">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Employees
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <EmployeeProfileCard employee={employee} />
        </div>
        <div className="md:col-span-2">
          <EmployeeCompetencies competencies={competencies} />
        </div>
      </div>
    </div>
  );
}
