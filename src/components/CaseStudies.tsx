import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import CaseStudyModal from "./CaseStudyModal";

interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  context: string;
  problem: string;
  solution: string[];
  impact: string[];
  tools: string;
}

const caseStudiesData: CaseStudy[] = [

  {
    id: "5",
    title: "Accelerating Board Bring-Up for a 5G CPE Platform",
    subtitle: "Arcadyan Technology",
    description: "Designed and deployed an optimized firmware stack for ARM-based broadband platforms, enabling rapid market rollout.",
    context: "Designed and deployed an optimized firmware stack for ARM-based broadband platforms, enabling rapid market rollout.",
    problem: "The client needed rapid BSP development and driver integration for a next-gen 5G CPE platform under strict delivery timelines.",
    solution: [
      "Developed a custom BSP on OpenWrt for ARM Cortex-A55.",
      "Integrated PCIe, I2C, and Ethernet drivers, and optimized the network stack for high throughput.",
      "Implemented automated validation scripts for stability testing."
    ],
    impact: [
      "Reduced bring-up time significantly.",
      "Enabled a faster product launch while ensuring performance and reliability standards for telecom-grade hardware."
    ],
    tools: "ARM Cortex-A55, Linux/OpenWrt, PCIe, I2C, SPI, Git, Python"
  },
  {
    id: "6",
    title: "Safety-Critical Software for Missile Control Systems",
    subtitle: "Lockheed Martin",
    description: "Developed embedded real-time software modules for missile flight control systems under DO-178C compliance.",
    context: "Developed embedded real-time software modules for missile flight control systems under DO-178C compliance.",
    problem: "Implement deterministic control algorithms with stringent timing and safety requirements for military-grade missile systems.",
    solution: [
      "Designed modular RTOS-based software in C for flight control surfaces.",
      "Integrated MISRA-compliant coding practices.",
      "Conducted extensive HIL (Hardware-in-the-Loop) testing for fail-safe reliability."
    ],
    impact: [
      "Delivered a certified, safety-compliant system.",
      "Enhanced operational stability for mission-critical defense applications."
    ],
    tools: "FreeRTOS, ARM, C, MISRA, JTAG, custom avionics APIs"
  },
  {
    id: "7",
    title: "High-Performance Firmware for NVMe RAID Controllers",
    subtitle: "Dell",
    description: "Created a multi-threaded testing framework for validating storage controllers in hyperscale environments.",
    context: "Created a multi-threaded testing framework for validating storage controllers in hyperscale environments.",
    problem: "Client needed a robust, modular framework to validate NVMe RAID controllers across multiple configurations with minimal manual effort.",
    solution: [
      "Built a hybrid Python-C++ test suite supporting concurrent stress tests.",
      "Integrated with Jenkins CI/CD pipelines.",
      "Implemented advanced logging and error-handling features for reliability."
    ],
    impact: [
      "Accelerated validation cycles.",
      "Improved test coverage.",
      "Reduced human error—enabling faster readiness for hyperscale deployments."
    ],
    tools: "Python 3, C++, NVMe, Linux, Jenkins, Agile"
  },
  {
    id: "8",
    title: "Flight Software for Deep Space Missions",
    subtitle: "ASI by Rocket Lab",
    description: "Engineered real-time fault-tolerant flight software for spacecraft avionics under extreme operating conditions.",
    context: "Engineered real-time fault-tolerant flight software for spacecraft avionics under extreme operating conditions.",
    problem: "Develop a fault-tolerant software stack capable of handling harsh environmental factors and ensuring operational continuity during critical mission phases.",
    solution: [
      "Created a multi-threaded C++ application on VxWorks RTOS with advanced watchdog timers, built-in redundancy logic, and recovery algorithms for autonomous fault management.",
      "Conducted simulation-based stress testing for mission validation."
    ],
    impact: [
      "Delivered a robust and resilient flight software solution.",
      "Minimized mission risk and ensured real-time performance for deep-space navigation."
    ],
    tools: "VxWorks, C++, ARM, RTOS, custom simulation frameworks"
  }


];

const CaseStudies = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCaseStudyClick = (caseStudy: CaseStudy) => {
    setSelectedCase(caseStudy);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-20 tech-grid">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-primary">Case Studies</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world FPGA engineering solutions that delivered measurable results
            for leading semiconductor companies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">


          {caseStudiesData.map((caseStudy, index) => (
            <Card
              key={caseStudy.id}
              className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 glow-hover group cursor-pointer animate-slide-up flex flex-col h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => handleCaseStudyClick(caseStudy)}
            >
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {caseStudy.title}
                </CardTitle>
                <CardDescription className="text-primary ">
                  {caseStudy.subtitle}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col h-full">
                <p className="text-muted-foreground leading-relaxed flex-1">
                  {caseStudy.description}
                </p>
                <Button
                  variant="outline"
                  className="w-full sm:w-1/2 px-6 py-2 border-primary text-primary 
             hover:bg-primary hover:text-primary-foreground 
             transition-all duration-300 mt-4"
                >
                  Read Full Case Study
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <CaseStudyModal
        caseStudy={selectedCase}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default CaseStudies;