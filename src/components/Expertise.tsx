import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Expertise = () => {
  const expertiseAreas = [
    {
      title: "Real-Time OS Development",
      description: "VxWorks, FreeRTOS, QNX, and Linux-based embedded systems.",
      icon: "🔧"
    },
    {
      title: "Safety & Compliance",
      description: "Software for ISO 26262, DO-178C, IEC 62304-certified environments.",
      icon: "🔧"
    },
    {
      title: "Device Driver Development",
      description: "PCIe, Ethernet, USB, CAN, and custom protocol implementations.",
      icon: "🔧"
    },
    {
      title: "Board Bring-Up & BSP",
      description: "Low-level initialization and hardware abstraction layers for custom SoCs.",
      icon: "🔧"
    },
    {
      title: "System Performance Tuning",
      description: "Multi-threading, memory optimization, and fault-tolerant design.",
      icon: "🔧"
    },
    {
      title: "Security & Reliability",
      description: "Secure bootloaders, firmware updates, and cryptographic frameworks.",
      icon: "🔧"
    }
  ];

  return (
    <section id="expertise" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Areas of Our <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
            Our FPGA engineers bring the expertise to manage complex designs end-to-end — from high-speed interface integration and low-power implementations to verification, prototyping, and compliance with safety-critical standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <Card
              key={index}
              className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground mb-4">
                  {area.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {area.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;