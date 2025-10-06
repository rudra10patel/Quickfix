import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Zap, Wrench, Hammer, Calendar, Clock, MapPin, Phone } from "lucide-react";

const Booking = () => {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get("service") || "electrician";
  
  const [selectedService, setSelectedService] = useState(serviceParam);
  const [bookingType, setBookingType] = useState("emergency");
  
  const services = [
    { id: "electrician", name: "Electrician", icon: Zap },
    { id: "plumber", name: "Plumber", icon: Wrench },
    { id: "carpenter", name: "Carpenter", icon: Hammer },
  ];

  const serviceIcon = services.find(s => s.id === selectedService)?.icon || Zap;
  const ServiceIcon = serviceIcon;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Book a Service</h1>
              <p className="text-muted-foreground">Fill in the details below to book your repair service</p>
            </div>

            {/* Booking Form */}
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Service Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Service Selection */}
                <div className="space-y-2">
                  <Label>Select Service Type</Label>
                  <RadioGroup value={selectedService} onValueChange={setSelectedService}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {services.map((service) => {
                        const Icon = service.icon;
                        return (
                          <Label
                            key={service.id}
                            htmlFor={service.id}
                            className={`cursor-pointer border-2 rounded-lg p-4 flex items-center gap-3 transition-all ${
                              selectedService === service.id
                                ? "border-primary bg-accent"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            <RadioGroupItem value={service.id} id={service.id} className="sr-only" />
                            <div className="p-2 bg-primary rounded-lg">
                              <Icon className="h-5 w-5 text-primary-foreground" />
                            </div>
                            <span className="font-medium">{service.name}</span>
                          </Label>
                        );
                      })}
                    </div>
                  </RadioGroup>
                </div>

                {/* Booking Type */}
                <div className="space-y-2">
                  <Label>Booking Type</Label>
                  <RadioGroup value={bookingType} onValueChange={setBookingType}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Label
                        htmlFor="emergency"
                        className={`cursor-pointer border-2 rounded-lg p-4 transition-all ${
                          bookingType === "emergency"
                            ? "border-emergency bg-emergency/10"
                            : "border-border hover:border-emergency/50"
                        }`}
                      >
                        <RadioGroupItem value="emergency" id="emergency" className="sr-only" />
                        <div className="flex items-start gap-3">
                          <Phone className="h-5 w-5 text-emergency mt-0.5" />
                          <div>
                            <p className="font-semibold">Emergency (30 min)</p>
                            <p className="text-sm text-muted-foreground">Immediate assistance needed</p>
                          </div>
                        </div>
                      </Label>
                      <Label
                        htmlFor="scheduled"
                        className={`cursor-pointer border-2 rounded-lg p-4 transition-all ${
                          bookingType === "scheduled"
                            ? "border-primary bg-accent"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <RadioGroupItem value="scheduled" id="scheduled" className="sr-only" />
                        <div className="flex items-start gap-3">
                          <Calendar className="h-5 w-5 text-primary mt-0.5" />
                          <div>
                            <p className="font-semibold">Schedule Later</p>
                            <p className="text-sm text-muted-foreground">Choose a convenient time</p>
                          </div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <Label htmlFor="address">Service Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="address"
                      placeholder="Enter your complete address"
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Date & Time (for scheduled) */}
                {bookingType === "scheduled" && (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Preferred Date</Label>
                      <Input id="date" type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Preferred Time</Label>
                      <Input id="time" type="time" />
                    </div>
                  </div>
                )}

                {/* Problem Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Describe the Problem</Label>
                  <Textarea
                    id="description"
                    placeholder="Please provide details about the issue you're facing..."
                    rows={4}
                  />
                </div>

                {/* Contact Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name</Label>
                    <Input id="name" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                  </div>
                </div>

                {/* Pricing Estimate */}
                <div className="bg-accent p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Estimated Cost</span>
                    <span className="text-2xl font-bold text-primary">₹499</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Base service charge. Final amount may vary based on repair complexity.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    variant={bookingType === "emergency" ? "emergency" : "default"}
                    size="lg"
                    className="flex-1"
                  >
                    {bookingType === "emergency" ? (
                      <>
                        <Phone className="mr-2 h-5 w-5" />
                        Request Emergency Service
                      </>
                    ) : (
                      <>
                        <Calendar className="mr-2 h-5 w-5" />
                        Schedule Service
                      </>
                    )}
                  </Button>
                  <Link to="/services" className="flex-1">
                    <Button variant="outline" size="lg" className="w-full">
                      Cancel
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Booking;
