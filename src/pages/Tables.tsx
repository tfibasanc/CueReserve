import { useState } from 'react';
import Navbar from '@/components/Navbar';
import TableCard from '@/components/TableCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import EmptyState from '@/components/EmptyState';
import { dummyTables } from '@/utils/dummyData';
import { Table2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TABLE_TYPES, TABLE_STATUS } from '@/utils/constants';

const Tables = () => {
  const [isLoading] = useState(false);
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredTables = dummyTables.filter((table) => {
    const matchesType = typeFilter === 'all' || table.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || table.status === statusFilter;
    return matchesType && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Floating Billiard Ball Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/20 blur-xl animate-[float-slow_15s_ease-in-out_infinite]" />
        <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-success/15 blur-xl animate-[float-slow_18s_ease-in-out_infinite_2s]" />
        <div className="absolute bottom-32 left-1/4 w-28 h-28 rounded-full bg-primary/15 blur-xl animate-[float-slow_20s_ease-in-out_infinite_4s]" />
        <div className="absolute bottom-20 right-1/3 w-36 h-36 rounded-full bg-primary/10 blur-2xl animate-[float-slow_22s_ease-in-out_infinite_6s]" />
        <div className="absolute top-1/3 left-1/2 w-20 h-20 rounded-full bg-success/20 blur-xl animate-[float-slow_16s_ease-in-out_infinite_3s]" />
      </div>

      <Navbar />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Available Tables</h1>
          <p className="text-muted-foreground">Choose from our selection of premium billiards tables</p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Table Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {Object.values(TABLE_TYPES).map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {Object.values(TABLE_STATUS).map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Tables Grid */}
        {isLoading ? (
          <LoadingSpinner size="lg" text="Loading tables..." />
        ) : filteredTables.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTables.map((table) => (
              <TableCard key={table.id} {...table} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Table2}
            title="No tables found"
            description="Try adjusting your filters or check back later"
          />
        )}
      </div>
    </div>
  );
};

export default Tables;
