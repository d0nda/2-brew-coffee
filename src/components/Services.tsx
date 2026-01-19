import { motion } from "framer-motion";
import { Printer, Coffee, Heart, Building2 } from "lucide-react";

const services = [
  {
    icon: Printer,
    title: "3D Latte Art Creations",
    description:
      "Stunning, customized latte art printed right onto your cup — logos, portraits, messages, and more.",
  },
  {
    icon: Coffee,
    title: "Canned Coffee & Matcha",
    description:
      "Premium ready-to-drink cold brew and matcha, perfect for welcome bags, favors, and guest refreshments.",
  },
  {
    icon: Heart,
    title: "Private Events & Weddings",
    description:
      "Elegant coffee bars that seamlessly integrate into your celebration, creating memorable experiences.",
  },
  {
    icon: Building2,
    title: "Corporate Functions & Launches",
    description:
      "Impress clients and energize teams with professional barista service at your next corporate event.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            What We Do
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-espresso mt-4">
            Coffee Experiences,{" "}
            <span className="italic">Crafted for You</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl p-8 shadow-soft hover:shadow-medium transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-serif text-espresso mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
