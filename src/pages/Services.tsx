import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import { Zap, Wrench, Hammer, CheckCircle } from "lucide-react";
import electricianImage from "@/assets/service-electrician.jpg";
import plumberImage from "@/assets/service-plumber.jpg";
import carpenterImage from "@/assets/service-carpenter.jpg";

const Services = () => {
  const services = [
    {
      title: "Electrician",
      description: "Professional electrical repairs and installations available 24/7",
      icon: Zap,
      image: electricianImage,
      link: "/book?service=electrician",
      features: [
        "Electrical wiring and rewiring",
        "Circuit breaker repairs",
        "Light fixture installation",
        "Emergency power restoration",
        "Safety inspections",
      ],
    },
    {
      title: "Plumber",
      description: "Expert plumbing solutions for all your water and drainage needs",
      icon: Wrench,
      image: plumberImage,
      link: "/book?service=plumber",
      features: [
        "Leak detection and repair",
        "Drain cleaning and unclogging",
        "Pipe repairs and replacements",
        "Water heater services",
        "Fixture installation",
      ],
    },
    {
      title: "Carpenter",
      description: "Skilled carpentry services for furniture repair and installations",
      icon: Hammer,
      image: carpenterImage,
      link: "/book?service=carpenter",
      features: [
        "Furniture assembly and repair",
        "Cabinet installation",
        "Door and window repairs",
        "Custom woodwork",
        "Floor repairs",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Professional repair services available 24/7 for all your emergency needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                image={service.image}
                link={service.link}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} className="grid md:grid-cols-2 gap-8 items-center">
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-primary rounded-lg">
                      <service.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h2 className="text-3xl font-bold">{service.title} Services</h2>
                  </div>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={service.link}>
                    <Button size="lg">Book {service.title}</Button>
                  </Link>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-auto rounded-2xl shadow-medium"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
