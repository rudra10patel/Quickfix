import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  link: string;
}

const ServiceCard = ({ title, description, icon: Icon, image, link }: ServiceCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-medium transition-all duration-300 border-2 hover:border-primary">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-60"></div>
        <div className="absolute top-4 right-4 p-3 bg-primary rounded-full">
          <Icon className="h-6 w-6 text-primary-foreground" />
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        <Link to={link}>
          <Button variant="outline" className="w-full">
            Book Now
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
