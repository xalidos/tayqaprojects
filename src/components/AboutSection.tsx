import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";

const highlights = [
  "15+ years of enterprise software expertise",
  "Certified Logo ERP implementation specialists",
  "Customized solutions for Azerbaijani market",
  "Proven track record with 100+ successful deployments",
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/2 -right-64 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              About Tayqa Projects
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
              Your Trusted{" "}
              <span className="text-gradient-accent">Technology Partner</span>{" "}
              in Azerbaijan
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Tayqa Projects stands as the official Logo ERP distributor in
              Azerbaijan, bridging the gap between world-class enterprise
              software and local business needs. Our mission is to empower
              organizations with cutting-edge technology while providing
              unmatched local expertise and support.
            </p>

            {/* Highlights */}
            <div className="space-y-4 mb-10">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <Button variant="hero" size="lg">
              Learn More About Us
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Right Visual */}
          <div className="relative">
            {/* Main Card */}
            <div className="glass rounded-3xl p-8 relative z-10">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 rounded-2xl bg-secondary/50">
                  <div className="font-display text-4xl md:text-5xl font-bold text-gradient-primary mb-2">
                    100+
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Enterprise Clients
                  </div>
                </div>
                <div className="text-center p-6 rounded-2xl bg-secondary/50">
                  <div className="font-display text-4xl md:text-5xl font-bold text-gradient-accent mb-2">
                    15+
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Years Experience
                  </div>
                </div>
                <div className="text-center p-6 rounded-2xl bg-secondary/50">
                  <div className="font-display text-4xl md:text-5xl font-bold text-gradient-primary mb-2">
                    50+
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Expert Consultants
                  </div>
                </div>
                <div className="text-center p-6 rounded-2xl bg-secondary/50">
                  <div className="font-display text-4xl md:text-5xl font-bold text-gradient-accent mb-2">
                    99%
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Client Satisfaction
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-primary/30 rounded-2xl" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-accent/30 rounded-2xl" />
            <div className="absolute top-1/2 -left-12 w-4 h-4 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
