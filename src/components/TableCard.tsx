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

  const getBorderGlow = (status: string) => {
    switch (status) {
      case 'Available':
        return 'border-2 border-success shadow-[0_0_20px_rgba(34,197,94,0.6)] hover:shadow-[0_0_30px_rgba(34,197,94,0.8)]';
      case 'Occupied':
        return 'border-2 border-destructive shadow-[0_0_20px_rgba(239,68,68,0.6)] hover:shadow-[0_0_30px_rgba(239,68,68,0.8)]';
      case 'Reserved':
        return 'border-2 border-warning shadow-[0_0_20px_rgba(251,191,36,0.6)] hover:shadow-[0_0_30px_rgba(251,191,36,0.8)]';
      default:
        return 'border-2 border-muted shadow-lg';
    }
  };

  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-300 hover:scale-[1.02] bg-gradient-card group",
      getBorderGlow(status)
    )}>
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-125 brightness-90 contrast-125"
        />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#24342A] via-[#24342A]/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <Badge className={cn('absolute right-3 top-3 shadow-[0_0_15px_rgba(0,0,0,0.8)]', getStatusColor(status))}>
          {status}
        </Badge>
      </div>
      
      <CardContent className="p-4 relative">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-1">{name}</h3>
          <Badge variant="outline" className="border-primary/30 text-xs">{type}</Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="mr-2 h-4 w-4" />
            <span>Capacity: {capacity} players</span>
          </div>
          <div className="flex items-center text-base font-semibold text-primary">
            <DollarSign className="mr-2 h-5 w-5" />
            <span>₱{hourlyRate}/hour</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button
          className={cn(
            "w-full font-semibold",
            isAvailable && "bg-success hover:bg-success/90 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] hover:-translate-y-0.5 transition-all"
          )}
          variant={isAvailable ? "default" : "outline"}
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
