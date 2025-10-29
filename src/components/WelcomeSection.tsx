import { FileText, Users, Bell } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Document Management",
    description: "Upload, organize, and secure your important documents with military-grade encryption",
  },
  {
    icon: Users,
    title: "Family Circle",
    description: "Invite family members and set up controlled access to your documents",
  },
  {
    icon: Bell,
    title: "Death Notification",
    description: "Automate notifications and manage the notification process",
  },
];

const WelcomeSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Welcome to Your Digital Vault</h2>
          <p className="text-muted-foreground text-lg">
            A secure solution for <span className="font-semibold text-foreground">all</span> moments in <span className="font-semibold text-foreground">all</span> memories
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-6">
                <feature.icon className="w-12 h-12 text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
