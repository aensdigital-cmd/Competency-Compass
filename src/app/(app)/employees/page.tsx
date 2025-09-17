import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import EmployeeTable from '@/components/employees/employee-table';
import { PlusCircle } from 'lucide-react';

export default function EmployeesPage() {
  return (
    <div>
      <PageHeader
        title="Employees"
        description="Manage your organization's employee profiles."
      >
        <Button>
          <PlusCircle />
          Add Employee
        </Button>
      </PageHeader>
      <EmployeeTable />
    </div>
  );
}
