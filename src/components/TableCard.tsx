import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Coins } from 'lucide-react';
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
        return 'bg-[#34d399] text-white';
      case 'Occupied':
        return 'bg-[#f87171] text-white';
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
    <Card className={cn(
      "overflow-hidden transition-all duration-300 ease-out hover:translate-y-[-8px] group rounded-2xl relative",
      "border-2 border-border/50 bg-card/50 backdrop-blur-sm",
      "shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.18)]",
      "hover:border-border/80",
      isAvailable && "before:absolute before:inset-0 before:z-10 before:pointer-events-none before:animate-shimmer before:bg-gradient-to-r before:from-transparent before:via-white/5 before:to-transparent"
    )}>
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110 group-hover:brightness-110"
        />
        <Badge className={cn('absolute right-4 top-4 shadow-md font-medium', getStatusColor(status))}>
          {status}
        </Badge>
      </div>

      <div className="h-px bg-border/30" />
      
      <CardContent className="p-6 space-y-4">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-2">{name}</h3>
          <Badge variant="outline" className="border-border/50 text-xs font-medium">{type}</Badge>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground/80">
            <Users className="h-4 w-4" />
            <span>Capacity: {capacity} players</span>
          </div>
          <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Coins className="h-5 w-5" />
            <span>₱{hourlyRate}/hour</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button
          className={cn(
            "w-full font-semibold transition-all duration-300 ease-out",
            isAvailable 
              ? "bg-[#34d399] hover:bg-[#34d399]/90 text-white hover:shadow-[0_4px_16px_rgba(52,211,153,0.3)] hover:translate-y-[-1px]" 
              : "bg-muted/50 text-muted-foreground cursor-not-allowed"
          )}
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
