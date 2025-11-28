import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dummyBookings } from '@/utils/dummyData';
import { Calendar, Clock, DollarSign } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '@/components/EmptyState';
import { CalendarDays } from 'lucide-react';

const MyBookings = () => {
  const [bookings] = useState(dummyBookings);

  const upcomingBookings = bookings.filter((b) => {
    const bookingDate = new Date(b.date);
    return bookingDate >= new Date() && (b.status === 'Confirmed' || b.status === 'Pending');
  });

  const pastBookings = bookings.filter((b) => {
    const bookingDate = new Date(b.date);
    const status = b.status as string;
    return bookingDate < new Date() || status === 'Completed' || status === 'Cancelled';
  });

  const handleCancel = (bookingId: number) => {
    toast.success('Booking cancelled successfully');
    // In real app, make API call to cancel booking
  };

  const handleReschedule = (bookingId: number) => {
    toast.info('Reschedule feature coming soon');
    // In real app, navigate to reschedule page
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-success text-white';
      case 'Pending':
        return 'bg-warning text-white';
      case 'Cancelled':
        return 'bg-destructive text-white';
      case 'Completed':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted';
    }
  };

  const BookingCard = ({ booking }: { booking: typeof bookings[0] }) => (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{booking.tableName}</CardTitle>
            <p className="text-sm text-muted-foreground">Ref: {booking.referenceNumber}</p>
          </div>
          <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center text-muted-foreground">
            <Calendar className="mr-2 h-4 w-4" />
            <span>{new Date(booking.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center text-muted-foreground">
            <Clock className="mr-2 h-4 w-4" />
            <span>{booking.startTime} ({booking.duration}h)</span>
          </div>
          <div className="flex items-center text-muted-foreground">
            <DollarSign className="mr-2 h-4 w-4" />
            <span>₱{booking.totalAmount}</span>
          </div>
        </div>

        {booking.status === 'Confirmed' && (
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleReschedule(booking.id)}
              className="flex-1"
            >
              Reschedule
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => handleCancel(booking.id)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">My Bookings</h1>
          <p className="text-muted-foreground">Manage your table reservations</p>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-4">
          <TabsList>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="past">Past</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcomingBookings.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {upcomingBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="No upcoming bookings"
                description="You don't have any upcoming reservations"
                actionLabel="Browse Tables"
                onAction={() => window.location.href = '/tables'}
              />
            )}
          </TabsContent>

          <TabsContent value="past">
            {pastBookings.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pastBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="No past bookings"
                description="Your booking history will appear here"
              />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MyBookings;
