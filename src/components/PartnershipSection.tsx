import { Button } from "@/components/ui/button";
import { ExternalLink, Award, Building2, Globe2 } from "lucide-react";

const partnerBenefits = [
  {
    icon: Award,
    title: "Official Certification",
    description: "Fully certified and authorized by Logo ERP Turkey",
  },
  {
    icon: Building2,
    title: "Enterprise Grade",
    description: "Solutions used by 50,000+ companies globally",
  },
  {
    icon: Globe2,
    title: "Global Standards",
    description: "International best practices with local adaptation",
  },
];

const PartnershipSection = () => {
  return (
    <section id="partnership" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="absolute bottom-1/4 -left-64 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Partnership Badge */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 glass px-6 py-3 rounded-full mb-8">
            <Award className="w-5 h-5 text-accent" />
            <span className="text-accent font-semibold">
              Official Partnership
            </span>
          </div>

          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Powered by <span className="text-gradient-accent">Logo ERP</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Logo ERP is Turkey's leading enterprise software provider, trusted
            by over 50,000 companies worldwide. As their official partner in
            Azerbaijan, we bring this proven excellence to your doorstep.
          </p>
        </div>

        {/* Partnership Card */}
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 border border-accent/20">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Logo ERP Visual */}
              <div className="text-center">
                <div className="inline-block p-8 rounded-2xl bg-secondary/50 mb-6">
                  <div className="font-display text-5xl font-bold">
                    <span className="text-foreground">Logo</span>
                    <span className="text-accent">ERP</span>
                  </div>
                  <div className="text-sm text-muted-foreground mt-2">
                    Enterprise Resource Planning
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2 text-accent">
                  <span className="text-sm">Learn more about Logo ERP</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-6">
                {partnerBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modules Preview */}
        <div className="mt-16 text-center">
          <h3 className="font-display text-2xl font-bold mb-8">
            Comprehensive ERP Modules
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Financial Management",
              "HR & Payroll",
              "Inventory Control",
              "Manufacturing",
              "CRM",
              "E-Commerce",
              "Business Intelligence",
              "Supply Chain",
            ].map((module) => (
              <div
                key={module}
                className="px-5 py-2.5 glass rounded-full text-sm font-medium hover:border-primary/50 transition-colors duration-300 cursor-default"
              >
                {module}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipSection;
