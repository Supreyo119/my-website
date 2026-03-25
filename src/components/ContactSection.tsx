import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">Connect</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Get in Touch</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-12">
            Open to research collaborations, graduate opportunities, and industry positions
            in robotics, AI, and power electronics.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <a
            href="mailto:supreyopretom119@gmail.com"
            className="glass rounded-lg px-6 py-4 flex items-center gap-3 hover:border-primary/30 transition-colors duration-300"
          >
            <Mail size={20} className="text-primary" />
            <span className="text-foreground text-sm">supreyopretom119@gmail.com</span>
          </a>

          <a
            href="tel:+8801306938737"
            className="glass rounded-lg px-6 py-4 flex items-center gap-3 hover:border-primary/30 transition-colors duration-300"
          >
            <Phone size={20} className="text-primary" />
            <span className="text-foreground text-sm">+880 1306 938737</span>
          </a>

          <div className="glass rounded-lg px-6 py-4 flex items-center gap-3">
            <MapPin size={20} className="text-primary" />
            <span className="text-foreground text-sm">Barishal, Bangladesh</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
