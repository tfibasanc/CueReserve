import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface TableCardProps {
  id: number;
  name: string;
  type: string;
  status: string;
  capacity: number;
  hourlyRate: number;
  image: string;
}

const TableCard = ({ id, name, type, status, capacity, hourlyRate, image }: TableCardProps) => {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-success text-white';
      case 'Occupied':
        return 'bg-destructive text-white';
      case 'Reserved':
        return 'bg-warning text-white';
      case 'Maintenance':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted';
    }
  };

  const isAvailable = status === 'Available';

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform hover:scale-105"
        />
        <Badge className={cn('absolute right-2 top-2', getStatusColor(status))}>
          {status}
        </Badge>
      </div>
      
      <CardContent className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">{name}</h3>
          <Badge variant="outline">{type}</Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="mr-2 h-4 w-4" />
            <span>Capacity: {capacity} players</span>
          </div>
          <div className="flex items-center text-sm font-medium text-foreground">
            <DollarSign className="mr-2 h-4 w-4" />
            <span>₱{hourlyRate}/hour</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={() => navigate(`/table/${id}`)}
          disabled={!isAvailable}
        >
          {isAvailable ? 'View Details' : 'Not Available'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TableCard;
