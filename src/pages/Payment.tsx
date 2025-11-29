import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ArrowLeft, CreditCard, Wallet } from 'lucide-react';
import { toast } from 'sonner';
import { PAYMENT_METHODS } from '@/utils/constants';

const Payment = () => {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS.CASH);
  const [gcashNumber, setGcashNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const data = sessionStorage.getItem('bookingData');
    if (!data) {
      toast.error('No booking data found');
      navigate('/tables');
      return;
    }
    setBookingData(JSON.parse(data));
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (paymentMethod === PAYMENT_METHODS.GCASH && !gcashNumber) {
      toast.error('Please enter your GCash number');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      const referenceNumber = `CR-${Date.now()}`;
      const confirmationData = {
        ...bookingData,
        paymentMethod,
        referenceNumber,
        gcashNumber: paymentMethod === PAYMENT_METHODS.GCASH ? gcashNumber : undefined,
      };
      
      sessionStorage.setItem('confirmationData', JSON.stringify(confirmationData));
      sessionStorage.removeItem('bookingData');
      
      toast.success('Payment successful!');
      navigate('/confirmation');
    }, 2000);
  };

  if (!bookingData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="mx-auto max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Payment</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Booking Summary */}
                <div className="rounded-lg bg-muted/50 p-4 space-y-2">
                  <h3 className="font-medium text-foreground">Booking Details</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Table</span>
                      <span>{bookingData.tableName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date</span>
                      <span>{new Date(bookingData.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time</span>
                      <span>{bookingData.timeSlot}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration</span>
                      <span>{bookingData.duration}h</span>
                    </div>
                    <div className="flex justify-between border-t pt-2 font-medium">
                      <span>Total Amount</span>
                      <span className="text-primary">₱{bookingData.total}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Method Selection */}
                <div className="space-y-3">
                  <Label>Select Payment Method</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-3 rounded-lg border p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value={PAYMENT_METHODS.CASH} id="cash" />
                      <Label htmlFor="cash" className="flex flex-1 cursor-pointer items-center">
                        <Wallet className="mr-3 h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">Cash</p>
                          <p className="text-xs text-muted-foreground">Pay at the venue</p>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 rounded-lg border p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value={PAYMENT_METHODS.GCASH} id="gcash" />
                      <Label htmlFor="gcash" className="flex flex-1 cursor-pointer items-center">
                        <CreditCard className="mr-3 h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">GCash</p>
                          <p className="text-xs text-muted-foreground">Digital payment</p>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* GCash Details */}
                {paymentMethod === PAYMENT_METHODS.GCASH && (
                  <div className="space-y-3 rounded-lg border p-4">
                    <Label htmlFor="gcashNumber">GCash Number</Label>
                    <Input
                      id="gcashNumber"
                      type="tel"
                      placeholder="09XX XXX XXXX"
                      value={gcashNumber}
                      onChange={(e) => setGcashNumber(e.target.value)}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      You will receive a payment request on your GCash account
                    </p>
                  </div>
                )}

                <Button type="submit" className="w-full" size="lg" disabled={isProcessing}>
                  {isProcessing ? 'Processing...' : `Pay ₱${bookingData.total}`}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Payment;
