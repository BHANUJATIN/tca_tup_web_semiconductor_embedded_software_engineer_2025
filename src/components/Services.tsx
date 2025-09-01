import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Services = () => {
  const contractServices = [
    "Low-Level Firmware Development — Board bring-up, BSP development, and driver coding for custom hardware.",
    "Real-Time Operating Systems — Development and optimization on VxWorks, QNX, FreeRTOS, and embedded Linux.",
    "Safety-Critical Software — Design for ISO 26262 and DO-178C compliance in automotive and aerospace systems.",
    "Performance Optimization — Multi-core processing, cache optimization, and latency reduction for demanding workloads."
  ];

  const endToEndServices = [
    "System Architecture & Design — Scalable software frameworks for complex SoCs and edge devices.",
    "Device Driver & Middleware Development — Support for connectivity interfaces like PCIe, USB, Ethernet, and CAN.",
    "Testing & Automation — Automated test suites for integration, performance, and compliance validation.",
    "Security & Cyber-Resilience — Implementation of secure boot, encryption, and over-the-air update protocols.",
    "Lifecycle Support — Maintenance, debugging, and long-term feature updates for mission-critical systems."
  ];


  return (
    <section id="services" className="py-20 tech-grid">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What <span className="text-primary">We Do</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive FPGA engineering services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contract Engineers */}
          <Card className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover animate-slide-up">
            <CardHeader>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <Badge variant="secondary" className="bg-primary/20 text-primary">
                  On-Demand
                </Badge>
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                Contract Embedded Engineers On-Demand
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Flexible engagement models to integrate expert engineers into your teams for time-sensitive projects or specialized skills.deliverables.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {contractServices.map((service, index) => (
                  <li key={index} className="text-muted-foreground leading-relaxed flex items-start">
                    <span className="text-primary mr-3 mt-1 text-lg">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* End-to-End Services */}
          <Card className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <CardHeader>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <Badge variant="secondary" className="bg-primary/20 text-primary">
                  Full-Cycle
                </Badge>
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                End-to-End Embedded Software Services
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                From architecture design to final testing, we deliver complete software solutions for semiconductor and electronics leaders.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {endToEndServices.map((service, index) => (
                  <li key={index} className="text-muted-foreground leading-relaxed flex items-start">
                    <span className="text-primary mr-3 mt-1 text-lg">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Services;