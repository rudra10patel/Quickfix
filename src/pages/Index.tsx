import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import { Zap, Wrench, Hammer, Clock, Shield, Star, Phone } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import electricianImage from "@/assets/service-electrician.jpg";
import plumberImage from "@/assets/service-plumber.jpg";
import carpenterImage from "@/assets/service-carpenter.jpg";

const Index = () => {
  const services = [
    {
      title: "Electrician",
      description: "Professional electrical repairs and installations available 24/7",
      icon: Zap,
      image: electricianImage,
      link: "/book?service=electrician",
    },
    {
      title: "Plumber",
      description: "Expert plumbing solutions for all your water and drainage needs",
      icon: Wrench,
      image: plumberImage,
      link: "/book?service=plumber",
    },
    {
      title: "Carpenter",
      description: "Skilled carpentry services for furniture repair and installations",
      icon: Hammer,
      image: carpenterImage,
      link: "/book?service=carpenter",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "30-Min Response",
      description: "Emergency technicians arrive within 30 minutes",
    },
    {
      icon: Shield,
      title: "Verified Experts",
      description: "All technicians are background-checked and certified",
    },
    {
      icon: Star,
      title: "Rated Service",
      description: "Top-rated professionals with customer reviews",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-emergency text-emergency-foreground">
                24/7 Emergency Service
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Book Verified Repairmen Within{" "}
                <span className="text-primary">30 Minutes</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Emergency repair services for electricians, plumbers, and carpenters. Fast, reliable, and affordable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/book">
                  <Button variant="emergency" size="lg" className="w-full sm:w-auto">
                    <Phone className="mr-2 h-5 w-5" />
                    SOS - Book Now
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    View Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-strong">
                <img
                  src={heroImage}
                  alt="Professional technician"
                  className="w-full h-auto"
                />
              </div>
              {/* Floating stats */}
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-medium border border-border">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">30min</p>
                    <p className="text-sm text-muted-foreground">Avg Response</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-soft hover:shadow-medium transition-all"
              >
                <div className="p-4 bg-accent rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional repair services available 24/7 for all your emergency needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">Simple, fast, and reliable service in 3 steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Book Service", description: "Select your service type and describe the issue" },
              { step: "2", title: "Track Arrival", description: "Monitor your technician's real-time location" },
              { step: "3", title: "Get Fixed", description: "Professional repair completed and payment made" },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-border"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Emergency Repair Service?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Our verified technicians are ready to help you 24/7
          </p>
          <Link to="/book">
            <Button variant="emergency" size="lg">
              <Phone className="mr-2 h-5 w-5" />
              Book Emergency Service
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
