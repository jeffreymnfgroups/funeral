import { Shield, Heart, BookOpen, Bell, Check } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Encrypted Storage",
    description: "Securely store important documents, passwords, and digital assets with military-grade encryption",
    items: [
      "Unlimited storage",
      "Secure document storage",
      "Personal belongings list",
      "Asset management",
      "Audit document vault",
    ],
  },
  {
    icon: Heart,
    title: "Final Wishes",
    description: "Record and preserve your final wishes, funeral preferences, and personal messages to loved ones",
    items: [
      "Post-death message delivery",
      "Personal messages to family",
      "Funeral preferences",
      "Medical directives",
      "Follow-up engagements",
    ],
  },
  {
    icon: BookOpen,
    title: "Digital Memorialization",
    description: "Create lasting digital memories with profiles, videos, and special videos using photo collections",
    items: [
      "Living memorial pages",
      "Photo and video galleries",
      "Memorial website creation",
      "Guest book & tributes",
      "Service event integration",
    ],
  },
  {
    icon: Bell,
    title: "Notification Services",
    description: "Automated notifications to designated contacts when an event is detected or flagged for life",
    items: [
      "Emergency contact alerts",
      "Beneficiary notifications",
      "Automated trigger notifications",
      "Legal and financial notifications",
      "Secure access invitation",
    ],
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Comprehensive Digital Legacy Management
          </h2>
          <p className="text-muted-foreground text-lg">
            Thoughtful <span className="font-semibold text-foreground">protection</span> for your day to <span className="font-semibold text-foreground">life</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-lg bg-muted">
                  <feature.icon className="w-6 h-6 text-foreground" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {feature.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
