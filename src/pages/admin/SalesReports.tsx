import AdminSidebar from '@/components/AdminSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { dummyStats } from '@/utils/dummyData';
import { DollarSign, TrendingUp, Calendar, Table2 } from 'lucide-react';
import { useState } from 'react';

const SalesReports = () => {
  const [period, setPeriod] = useState('month');

  const reportData = {
    totalRevenue: dummyStats.monthRevenue,
    totalBookings: 87,
    averageBookingValue: Math.round(dummyStats.monthRevenue / 87),
    tableUtilization: 68,
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-foreground">Sales Reports</h1>
            <p className="text-muted-foreground">Financial overview and analytics</p>
          </div>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold text-foreground">
                    ₱{reportData.totalRevenue.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-full bg-primary/10 p-3">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Bookings</p>
                  <p className="text-2xl font-bold text-foreground">{reportData.totalBookings}</p>
                </div>
                <div className="rounded-full bg-primary/10 p-3">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg. Booking Value</p>
                  <p className="text-2xl font-bold text-foreground">
                    ₱{reportData.averageBookingValue}
                  </p>
                </div>
                <div className="rounded-full bg-primary/10 p-3">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Table Utilization</p>
                  <p className="text-2xl font-bold text-foreground">{reportData.tableUtilization}%</p>
                </div>
                <div className="rounded-full bg-primary/10 p-3">
                  <Table2 className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Reports */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="text-sm text-muted-foreground">Standard Tables</span>
                  <span className="font-medium">₱{(reportData.totalRevenue * 0.4).toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="text-sm text-muted-foreground">VIP Tables</span>
                  <span className="font-medium">₱{(reportData.totalRevenue * 0.35).toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="text-sm text-muted-foreground">Premium Tables</span>
                  <span className="font-medium">₱{(reportData.totalRevenue * 0.25).toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-medium text-foreground">Total</span>
                  <span className="text-lg font-bold text-primary">
                    ₱{reportData.totalRevenue.toLocaleString()}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Booking Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="text-sm text-muted-foreground">Confirmed Bookings</span>
                  <span className="font-medium">{Math.round(reportData.totalBookings * 0.7)}</span>
                </div>
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="text-sm text-muted-foreground">Pending Bookings</span>
                  <span className="font-medium">{Math.round(reportData.totalBookings * 0.2)}</span>
                </div>
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="text-sm text-muted-foreground">Cancelled Bookings</span>
                  <span className="font-medium">{Math.round(reportData.totalBookings * 0.1)}</span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-medium text-foreground">Total</span>
                  <span className="text-lg font-bold text-primary">{reportData.totalBookings}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default SalesReports;
