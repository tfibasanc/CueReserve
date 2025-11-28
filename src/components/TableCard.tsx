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
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-elevated hover:scale-105 bg-gradient-card border-border hover:border-primary/30 group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Badge className={cn('absolute right-2 top-2 shadow-lg', getStatusColor(status))}>
          {status}
        </Badge>
      </div>
      
      <CardContent className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{name}</h3>
          <Badge variant="outline" className="border-primary/30">{type}</Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">
            <Users className="mr-2 h-4 w-4" />
            <span>Capacity: {capacity} players</span>
          </div>
          <div className="flex items-center text-sm font-medium text-foreground">
            <DollarSign className="mr-2 h-4 w-4 text-primary" />
            <span className="text-primary">₱{hourlyRate}/hour</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          variant={isAvailable ? "premium" : "outline"}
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
