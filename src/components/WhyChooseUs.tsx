import { motion } from "framer-motion";
import { Award, Users, Sparkles, Clock } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Premium Craft",
    description: "Bespoke coffee service tailored to your vision",
  },
  {
    icon: Users,
    title: "Expert Baristas",
    description: "Professional team with years of specialty experience",
  },
  {
    icon: Sparkles,
    title: "Unique Experiences",
    description: "3D latte art and custom branding your guests will love",
  },
  {
    icon: Clock,
    title: "Seamless Setup",
    description: "We handle everything — just enjoy the day",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24 bg-espresso relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground mt-4">
            The <span className="italic">2 Brews</span> Difference
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-3xl mx-auto mt-6">
            At 2 Brews Coffee Co., we specialize in 3D-printed latte art and freshly canned drinks, designed to elevate any occasion. Our signature offerings — from personalized lattes to premium matcha in a can — are crafted for both private celebrations and corporate functions.
          </p>
          <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-3xl mx-auto mt-4">
            Whether you're hosting a wedding, launching a product, or planning an office event, we bring a premium coffee experience that's interactive, stylish, and unforgettable.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-5">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-serif text-primary-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
