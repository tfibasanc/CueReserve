import { useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface StaffMember {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  joinedDate: string;
}

const ManageStaff = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [staff] = useState<StaffMember[]>([
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@cuereserve.com',
      role: 'Manager',
      status: 'Active',
      joinedDate: '2024-01-10',
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bob@cuereserve.com',
      role: 'Staff',
      status: 'Active',
      joinedDate: '2024-02-15',
    },
    {
      id: 3,
      name: 'Carol White',
      email: 'carol@cuereserve.com',
      role: 'Staff',
      status: 'Inactive',
      joinedDate: '2024-03-20',
    },
  ]);

  const filteredStaff = staff.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStaff = () => {
    toast.info('Add staff dialog would open here');
  };

  const handleEdit = (id: number) => {
    toast.info(`Edit staff ${id} dialog would open here`);
  };

  const handleDelete = (id: number) => {
    toast.success('Staff member removed');
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-foreground">Manage Staff</h1>
            <p className="text-muted-foreground">Manage staff accounts and permissions</p>
          </div>
          <Button onClick={handleAddStaff}>
            <Plus className="mr-2 h-4 w-4" />
            Add Staff
          </Button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Staff List */}
        <div className="space-y-4">
          {filteredStaff.map((member) => (
            <Card key={member.id}>
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                      <Badge variant={member.status === 'Active' ? 'default' : 'secondary'}>
                        {member.status}
                      </Badge>
                      <Badge variant="outline">{member.role}</Badge>
                    </div>
                    <div className="grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
                      <div>
                        <span className="font-medium">Email:</span> {member.email}
                      </div>
                      <div>
                        <span className="font-medium">Joined:</span>{' '}
                        {new Date(member.joinedDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(member.id)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(member.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStaff.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No staff members found</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default ManageStaff;
