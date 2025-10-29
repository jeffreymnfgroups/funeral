import { useState } from "react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "1",
    title: "Automatic Trigger",
    description: "System detects passing through various verification methods",
  },
  {
    number: "2",
    title: "Contact Notification",
    description: "Designated contacts receive secure access instructions",
  },
  {
    number: "3",
    title: "Controlled Access",
    description: "Family accesses information according to your preferences",
  },
  {
    number: "4",
    title: "Memorial Creation",
    description: "Digital memorial is activated for friends and family",
  },
];

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState<"before" | "after">("before");

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg mb-8">
            A simple guide through every step
          </p>

          <div className="inline-flex rounded-lg border border-border p-1 bg-card">
            <Button
              variant={activeTab === "before" ? "accent" : "ghost"}
              onClick={() => setActiveTab("before")}
              className="rounded-md"
            >
              Before Death
            </Button>
            <Button
              variant={activeTab === "after" ? "secondary" : "ghost"}
              onClick={() => setActiveTab("after")}
              className="rounded-md"
            >
              After Death
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-[hsl(var(--step-background))] flex items-center justify-center">
                    <span className="text-2xl font-bold text-[hsl(var(--step-icon))]">
                      {step.number}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-2 text-muted-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
