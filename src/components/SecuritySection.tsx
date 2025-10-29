import { Lock, Cloud, ShieldCheck } from "lucide-react";

const securityFeatures = [
  {
    icon: Lock,
    title: "End-to-End Encryption",
    description: "All data is encrypted, before it reaches you (even we do not hold the keys)",
  },
  {
    icon: Cloud,
    title: "Redundant Backups",
    description: "Multiple secure cloud backups ensure your data is never lost",
  },
  {
    icon: ShieldCheck,
    title: "Controlled Access",
    description: "One-time permission controls who sees what and when",
  },
];

const SecuritySection = () => {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Security & Privacy</h2>
          <p className="text-muted-foreground text-lg">
            Protecting what matters most with <span className="font-semibold text-foreground">trust</span> and <span className="font-semibold text-foreground">care</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-card shadow-sm mb-6">
                <feature.icon className="w-10 h-10 text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold mb-4">Privacy Commitment</h3>
          <p className="text-muted-foreground leading-relaxed">
            Your digital legacy is protected with end-to-end encryption and stored in secure, state-of-the-art 
            data centers. We automatically enable two-factor authentication, end-to-end encryption, and third-party audits 
            for all accounts to bring you trust, peace of mind, and the highest level of data protection, security, and 
            user control over your data & settings, giving you power over your family & digital afterlife.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
