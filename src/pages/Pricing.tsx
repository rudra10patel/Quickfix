import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Zap, Clock } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Pay Per Service",
      description: "Perfect for occasional repairs",
      price: "499",
      period: "per service",
      features: [
        "30-minute response time",
        "Verified technicians",
        "Basic service guarantee",
        "UPI & Card payments",
        "Customer support",
      ],
      highlighted: false,
    },
    {
      name: "Monthly Plan",
      description: "Best for regular maintenance",
      price: "1,999",
      period: "per month",
      features: [
        "Priority 20-minute response",
        "Verified expert technicians",
        "3 free service calls/month",
        "Extended warranty",
        "24/7 priority support",
        "10% discount on parts",
      ],
      highlighted: true,
    },
    {
      name: "Annual Plan",
      description: "Maximum value & savings",
      price: "19,999",
      period: "per year",
      features: [
        "Priority 15-minute response",
        "Dedicated account manager",
        "Unlimited service calls",
        "Premium warranty coverage",
        "24/7 VIP support",
        "20% discount on parts",
        "Free annual inspection",
      ],
      highlighted: false,
    },
  ];

  const serviceRates = [
    { service: "Electrician", emergency: "₹599", scheduled: "₹499" },
    { service: "Plumber", emergency: "₹599", scheduled: "₹499" },
    { service: "Carpenter", emergency: "₹699", scheduled: "₹599" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Choose the plan that works best for you. No hidden fees, ever.
          </p>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${
                  plan.highlighted
                    ? "border-2 border-primary shadow-strong scale-105"
                    : "shadow-soft"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emergency text-emergency-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">₹{plan.price}</span>
                    <span className="text-muted-foreground ml-2">/ {plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/signup">
                    <Button
                      variant={plan.highlighted ? "default" : "outline"}
                      className="w-full"
                      size="lg"
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Rates */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Service Rates</h2>
              <p className="text-lg text-muted-foreground">
                Base rates for our professional services
              </p>
            </div>
            <Card className="shadow-medium">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-accent">
                      <tr>
                        <th className="text-left p-4 font-semibold">Service Type</th>
                        <th className="text-center p-4 font-semibold">
                          <div className="flex items-center justify-center gap-2">
                            <Zap className="h-4 w-4 text-emergency" />
                            Emergency
                          </div>
                        </th>
                        <th className="text-center p-4 font-semibold">
                          <div className="flex items-center justify-center gap-2">
                            <Clock className="h-4 w-4 text-primary" />
                            Scheduled
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {serviceRates.map((rate, index) => (
                        <tr key={index} className="border-t border-border">
                          <td className="p-4 font-medium">{rate.service}</td>
                          <td className="p-4 text-center font-semibold text-emergency">
                            {rate.emergency}
                          </td>
                          <td className="p-4 text-center font-semibold text-primary">
                            {rate.scheduled}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-4 bg-accent text-sm text-muted-foreground">
                  * Base service charge. Final amount may vary based on repair complexity and parts required.
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
