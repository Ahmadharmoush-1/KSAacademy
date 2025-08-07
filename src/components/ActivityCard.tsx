import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface ActivityCardProps {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  onRegister: () => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  title,
  description,
  image,
  icon,
  onRegister
}) => {
  return (
    <Card className="activity-card group cursor-pointer">
      <div className="relative h-48 overflow-hidden rounded-t-2xl">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            {icon}
            <h3 className="font-bold text-lg">{title}</h3>
          </div>
        </div>
      </div>
      
      <CardContent className="p-6">
        <p className="text-muted-foreground mb-4">{description}</p>
        <Button 
          onClick={onRegister}
          variant="outline"
          className="w-full group/btn hover:bg-primary hover:text-primary-foreground"
        >
          Register Now
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );
};