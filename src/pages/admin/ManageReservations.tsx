import { useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { dummyBookings } from '@/utils/dummyData';
import { Search, Edit, X, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const ManageReservations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [bookings] = useState(dummyBookings);

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.referenceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.tableName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (id: number) => {
    toast.success('Reservation approved');
  };

  const handleCancel = (id: number) => {
    toast.success('Reservation cancelled');
  };

  const handleEdit = (id: number) => {
    toast.info('Edit reservation dialog would open here');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-success';
      case 'Pending':
        return 'bg-warning';
      case 'Cancelled':
        return 'bg-destructive';
      case 'Completed':
        return 'bg-muted';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Manage Reservations</h1>
          <p className="text-muted-foreground">View and manage all table reservations</p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, reference, or table..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Confirmed">Confirmed</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reservations List */}
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <Card key={booking.id}>
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-foreground">{booking.userName}</h3>
                      <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                    </div>
                    <div className="grid gap-1 text-sm text-muted-foreground sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <span className="font-medium">Ref:</span> {booking.referenceNumber}
                      </div>
                      <div>
                        <span className="font-medium">Table:</span> {booking.tableName}
                      </div>
                      <div>
                        <span className="font-medium">Date:</span>{' '}
                        {new Date(booking.date).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Time:</span> {booking.startTime}
                      </div>
                      <div>
                        <span className="font-medium">Duration:</span> {booking.duration}h
                      </div>
                      <div>
                        <span className="font-medium">Amount:</span> ₱{booking.totalAmount}
                      </div>
                      <div>
                        <span className="font-medium">Payment:</span> {booking.paymentMethod}
                      </div>
                      <div>
                        <span className="font-medium">Email:</span> {booking.userEmail}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 sm:flex-col">
                    {booking.status === 'Pending' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 sm:flex-none"
                        onClick={() => handleApprove(booking.id)}
                      >
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Approve
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 sm:flex-none"
                      onClick={() => handleEdit(booking.id)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    {(booking.status as string) !== 'Cancelled' && (booking.status as string) !== 'Completed' && (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleCancel(booking.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBookings.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No reservations found</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default ManageReservations;
