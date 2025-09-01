import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TechStack = () => {
  const techCategories = [
  {
    title: "Languages & Frameworks",
    items: "C, C++, Embedded C, Python, Java, Bash, MATLAB"
  },
  {
    title: "Operating Systems",
    items: "Linux (Buildroot, Yocto), VxWorks, QNX, FreeRTOS, RTEMS"
  },
  {
    title: "Hardware Platforms",
    items: "ARM Cortex-M/A, DSPs (TI C2000/C6000), Infineon TriCore, STM32, PIC32, TI MSP430"
  },
  {
    title: "Interfaces & Protocols",
    items: "I2C, SPI, UART, PCIe, Ethernet, CAN-FD, USB, BLE, Wi-Fi"
  },
  {
    title: "Tools & IDEs",
    items: "Code Composer Studio, IAR Embedded Workbench, Lauterbach, STM32CubeIDE, MPLAB X, JTAG debuggers"
  },
  {
    title: "Debug & Validation Tools",
    items: " Oscilloscopes, Logic Analyzers, RF Spectrum Analyzers, Lauterbach Trace32, In-Circuit Emulators"
  }
];


  return (
    <section className="py-20 tech-grid">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Technology Stack & <span className="text-primary">Tools</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our FPGA engineers are fluent in industry-standard tools, languages, and test platforms used across leading semiconductor programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map((category, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground text-center">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {category.items}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;