import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const publications = [
  {
    title: "Deep Learning-Based Automated Inspection of PCB Solder Joints: A Comparative Study",
    venue: "IEEE International Conference on Industrial Technology (ICIT), 2024",
    authors: "A. Researcher, B. Advisor, C. Collaborator",
    type: "Conference",
  },
  {
    title: "Surrogate-Assisted Optimization of Power Converters Using Bayesian Neural Networks",
    venue: "Journal of Power Electronics, Vol. 23, No. 4, 2024",
    authors: "A. Researcher, D. Faculty",
    type: "Journal",
  },
  {
    title: "Sim-to-Real Transfer of Reinforcement Learning Policies for Robotic Manipulation",
    venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2023",
    authors: "A. Researcher, E. Labmate, B. Advisor",
    type: "Conference",
  },
];

const PublicationsSection = () => {
  return (
    <section id="publications" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">Academic Output</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Publications</h2>
        </motion.div>

        <div className="space-y-4">
          {publications.map((pub, i) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="glass rounded-lg p-6 flex gap-4 items-start hover:border-primary/30 transition-colors duration-300"
            >
              <div className="mt-1 shrink-0">
                <FileText size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="text-foreground font-medium leading-snug mb-1">{pub.title}</h3>
                <p className="text-muted-foreground text-sm mb-1">{pub.authors}</p>
                <p className="text-sm">
                  <span className="text-primary/80 font-mono text-xs">{pub.type}</span>
                  <span className="text-muted-foreground ml-2">— {pub.venue}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;
