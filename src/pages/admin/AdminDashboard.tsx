import AdminSidebar from '@/components/AdminSidebar';
import StatCard from '@/components/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { dummyStats, dummyBookings, dummyTables } from '@/utils/dummyData';
import { Calendar, Users, DollarSign, Table2, Clock } from 'lucide-react';

const AdminDashboard = () => {
  const todayBookings = dummyBookings.filter((b) => {
    const bookingDate = new Date(b.date);
    const today = new Date();
    return bookingDate.toDateString() === today.toDateString();
  });

  const occupiedTables = dummyTables.filter((t) => t.status === 'Occupied');

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your billiards venue</p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Today's Bookings"
            value={dummyStats.todayBookings}
            icon={Calendar}
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Current Occupancy"
            value={`${dummyStats.currentOccupancy}/${dummyStats.totalTables}`}
            icon={Table2}
          />
          <StatCard
            title="Today's Revenue"
            value={`₱${dummyStats.todayRevenue.toLocaleString()}`}
            icon={DollarSign}
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Pending Checkouts"
            value={dummyStats.pendingCheckouts}
            icon={Clock}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Today's Reservations */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Reservations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todayBookings.length > 0 ? (
                  todayBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div>
                        <p className="font-medium text-foreground">{booking.tableName}</p>
                        <p className="text-sm text-muted-foreground">
                          {booking.userName} • {booking.startTime}
                        </p>
                      </div>
                      <Badge>{booking.status}</Badge>
                    </div>
                  ))
                ) : (
                  <p className="py-8 text-center text-sm text-muted-foreground">
                    No reservations for today
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Table Status */}
          <Card>
            <CardHeader>
              <CardTitle>Table Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dummyTables.slice(0, 5).map((table) => (
                  <div
                    key={table.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div>
                      <p className="font-medium text-foreground">{table.name}</p>
                      <p className="text-sm text-muted-foreground">{table.type}</p>
                    </div>
                    <Badge
                      className={
                        table.status === 'Available'
                          ? 'bg-success'
                          : table.status === 'Occupied'
                          ? 'bg-destructive'
                          : 'bg-warning'
                      }
                    >
                      {table.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Revenue Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Today</span>
                  <span className="font-medium">₱{dummyStats.todayRevenue.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">This Week</span>
                  <span className="font-medium">₱{dummyStats.weekRevenue.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between border-t pt-3">
                  <span className="text-sm font-medium text-foreground">This Month</span>
                  <span className="text-lg font-bold text-primary">
                    ₱{dummyStats.monthRevenue.toLocaleString()}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Tables</span>
                  <span className="font-medium">{dummyStats.totalTables}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Occupied</span>
                  <span className="font-medium">{occupiedTables.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Utilization Rate</span>
                  <span className="font-medium">
                    {Math.round((occupiedTables.length / dummyStats.totalTables) * 100)}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
