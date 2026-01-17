import {
  BarChart3,
  Shield,
  Zap,
  Globe,
  Layers,
  HeadphonesIcon,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Real-time insights and comprehensive reporting to drive data-informed decisions across your organization.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-grade security protocols protecting your sensitive business data with multi-layer encryption.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized performance ensuring rapid response times even with millions of transactions.",
  },
  {
    icon: Globe,
    title: "Multi-Language",
    description:
      "Full support for Azerbaijani, Turkish, Russian, and English interfaces for your diverse team.",
  },
  {
    icon: Layers,
    title: "Modular Design",
    description:
      "Flexible modules that adapt to your specific industry needs—from manufacturing to retail.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Local Support",
    description:
      "Dedicated Azerbaijan-based support team ensuring seamless implementation and ongoing assistance.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="solutions" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
            Powerful <span className="text-gradient-primary">Solutions</span>{" "}
            for Modern Business
          </h2>
          <p className="text-muted-foreground text-lg">
            Logo ERP delivers comprehensive enterprise tools designed for the
            demands of today's competitive market.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass rounded-2xl p-8 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300 group-hover:glow-primary">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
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

export default FeaturesSection;
