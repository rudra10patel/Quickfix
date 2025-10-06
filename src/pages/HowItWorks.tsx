import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, MapPin, Wrench, CreditCard, Shield, Clock, Star, Phone } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Select Service",
      description: "Choose from electrician, plumber, or carpenter services based on your needs.",
    },
    {
      icon: MapPin,
      title: "Enter Location",
      description: "Provide your address or use auto-detection for the fastest service.",
    },
    {
      icon: Wrench,
      title: "Get Matched",
      description: "We instantly connect you with the nearest verified technician available.",
    },
    {
      icon: Clock,
      title: "Track Arrival",
      description: "Monitor your technician's real-time location as they head to your place.",
    },
    {
      icon: Wrench,
      title: "Get Fixed",
      description: "Our expert completes the repair professionally and efficiently.",
    },
    {
      icon: CreditCard,
      title: "Pay & Rate",
      description: "Make a secure payment via UPI or card and rate the service.",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "Verified Technicians",
      description: "All professionals are background-checked, certified, and verified for quality service.",
    },
    {
      icon: Clock,
      title: "30-Min Response",
      description: "Emergency services guaranteed within 30 minutes of booking confirmation.",
    },
    {
      icon: Star,
      title: "Quality Guaranteed",
      description: "Top-rated professionals with customer reviews and satisfaction guarantee.",
    },
    {
      icon: Phone,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your service needs and queries.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">How QuickFix Works</h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Simple, fast, and reliable repair service in just a few steps
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-soft hover:shadow-medium transition-all">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mb-4 relative">
                      <Icon className="h-8 w-8" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-emergency text-emergency-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose QuickFix?</h2>
            <p className="text-lg text-muted-foreground">
              We're committed to providing the best repair service experience
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-soft"
                >
                  <div className="p-4 bg-accent rounded-full mb-4">
                    <Icon className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video/Explanation Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-hero rounded-2xl p-8 md:p-12 text-primary-foreground text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Experience Quick & Reliable Service
              </h2>
              <p className="text-lg mb-8 opacity-90">
                Join thousands of satisfied customers who trust QuickFix for all their repair needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/book">
                  <Button variant="emergency" size="lg">
                    <Phone className="mr-2 h-5 w-5" />
                    Book Emergency Service
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" size="lg" className="bg-background text-foreground hover:bg-secondary">
                    View All Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorks;
