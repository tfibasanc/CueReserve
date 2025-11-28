import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const Confirmation = () => {
  const navigate = useNavigate();
  const [confirmationData, setConfirmationData] = useState<any>(null);

  useEffect(() => {
    const data = sessionStorage.getItem('confirmationData');
    if (!data) {
      toast.error('No confirmation data found');
      navigate('/tables');
      return;
    }
    setConfirmationData(JSON.parse(data));
  }, [navigate]);

  if (!confirmationData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-2xl">
          {/* Success Message */}
          <div className="mb-8 text-center">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-success/10 p-4">
                <CheckCircle className="h-16 w-16 text-success" />
              </div>
            </div>
            <h1 className="mb-2 text-3xl font-bold text-foreground">Booking Confirmed!</h1>
            <p className="text-muted-foreground">Your reservation has been successfully processed</p>
          </div>

          {/* Booking Details */}
          <Card>
            <CardHeader>
              <CardTitle>Booking Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Reference Number */}
              <div className="rounded-lg bg-primary/10 p-4 text-center">
                <p className="mb-1 text-sm text-muted-foreground">Reference Number</p>
                <p className="text-2xl font-bold text-primary">{confirmationData.referenceNumber}</p>
              </div>

              {/* Details */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Table</span>
                  <span className="font-medium">{confirmationData.tableName}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium">
                    {new Date(confirmationData.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Time</span>
                  <span className="font-medium">{confirmationData.timeSlot}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">{confirmationData.duration} hours</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Payment Method</span>
                  <span className="font-medium">{confirmationData.paymentMethod}</span>
                </div>
                <div className="flex justify-between pt-2 text-base">
                  <span className="font-medium">Total Amount</span>
                  <span className="font-bold text-primary">₱{confirmationData.total}</span>
                </div>
              </div>

              {/* Important Notes */}
              <div className="rounded-lg bg-muted/50 p-4">
                <h4 className="mb-2 font-medium text-foreground">Important Notes:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Please arrive 10 minutes before your scheduled time</li>
                  <li>• Bring your reference number for check-in</li>
                  <li>• Cancellations must be made 24 hours in advance</li>
                  <li>• Late arrivals may result in reduced playing time</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                <Button className="flex-1" onClick={() => navigate('/my-bookings')}>
                  View My Bookings
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => navigate('/tables')}>
                  Book Another Table
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
