import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "2 Brews made our wedding day even more special. Guests are still talking about the personalized latte art!",
    name: "Sarah & Michael",
    title: "Wedding Couple",
  },
  {
    quote:
      "The perfect addition to our product launch. Professional service, incredible coffee, and a unique experience for clients.",
    name: "David Chen",
    title: "Marketing Director",
  },
  {
    quote:
      "From setup to service, everything was seamless. Our team felt truly appreciated with this premium coffee experience.",
    name: "Amanda Ross",
    title: "HR Manager",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-espresso mt-4">
            What Our <span className="italic">Clients Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-card rounded-xl p-8 shadow-soft relative"
            >
              <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-serif text-espresso font-medium">
                  {testimonial.name}
                </p>
                <p className="text-sm text-taupe">{testimonial.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
