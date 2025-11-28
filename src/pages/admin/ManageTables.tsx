import { useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { dummyTables } from '@/utils/dummyData';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { toast } from 'sonner';

const ManageTables = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [tables] = useState(dummyTables);

  const filteredTables = tables.filter((table) =>
    table.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    table.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddTable = () => {
    toast.info('Add table dialog would open here');
  };

  const handleEditTable = (id: number) => {
    toast.info(`Edit table ${id} dialog would open here`);
  };

  const handleDeleteTable = (id: number) => {
    toast.success('Table deleted successfully');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-success';
      case 'Occupied':
        return 'bg-destructive';
      case 'Reserved':
        return 'bg-warning';
      case 'Maintenance':
        return 'bg-muted';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-foreground">Manage Tables</h1>
            <p className="text-muted-foreground">Add, edit, or remove billiards tables</p>
          </div>
          <Button onClick={handleAddTable}>
            <Plus className="mr-2 h-4 w-4" />
            Add Table
          </Button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search tables..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Tables Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTables.map((table) => (
            <Card key={table.id} className="overflow-hidden">
              <div className="relative h-48">
                <img
                  src={table.image}
                  alt={table.name}
                  className="h-full w-full object-cover"
                />
                <Badge className={`absolute right-2 top-2 ${getStatusColor(table.status)}`}>
                  {table.status}
                </Badge>
              </div>
              <CardContent className="p-4">
                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-foreground">{table.name}</h3>
                    <Badge variant="outline">{table.type}</Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p className="text-muted-foreground">Capacity: {table.capacity} players</p>
                    <p className="font-medium">₱{table.hourlyRate}/hour</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleEditTable(table.id)}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteTable(table.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ManageTables;
