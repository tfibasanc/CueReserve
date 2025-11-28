import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { dummyTables } from '@/utils/dummyData';
import { Users, DollarSign, Info, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const TableDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const table = dummyTables.find((t) => t.id === Number(id));

  if (!table) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Table not found</p>
        </div>
      </div>
    );
  }

  const handleReserve = () => {
    if (table.status !== 'Available') {
      toast.error('This table is not available for reservation');
      return;
    }
    navigate(`/booking/${table.id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/tables')}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Tables
        </Button>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image */}
          <div className="overflow-hidden rounded-lg">
            <img
              src={table.image}
              alt={table.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <h1 className="text-3xl font-bold text-foreground">{table.name}</h1>
                <Badge variant="outline">{table.type}</Badge>
              </div>
              <Badge className={table.status === 'Available' ? 'bg-success' : 'bg-destructive'}>
                {table.status}
              </Badge>
            </div>

            <Card>
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-muted-foreground">
                    <Users className="mr-2 h-5 w-5" />
                    <span>Capacity</span>
                  </div>
                  <span className="font-medium text-foreground">{table.capacity} players</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-muted-foreground">
                    <DollarSign className="mr-2 h-5 w-5" />
                    <span>Hourly Rate</span>
                  </div>
                  <span className="font-medium text-foreground">₱{table.hourlyRate}/hour</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-2 flex items-center text-muted-foreground">
                  <Info className="mr-2 h-5 w-5" />
                  <span className="font-medium">Description</span>
                </div>
                <p className="text-sm text-foreground">{table.description}</p>
              </CardContent>
            </Card>

            <Button
              size="lg"
              className="w-full"
              onClick={handleReserve}
              disabled={table.status !== 'Available'}
            >
              {table.status === 'Available' ? 'Reserve Now' : 'Not Available'}
            </Button>

            {table.status === 'Available' && (
              <p className="text-center text-sm text-muted-foreground">
                Available for immediate booking
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableDetails;
