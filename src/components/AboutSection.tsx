import { motion } from "framer-motion";
import { GraduationCap, Cpu, BrainCircuit } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const highlights = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    desc: "B.Sc. & M.Sc. in Electrical and Electronics Engineering with focus on intelligent systems and control theory.",
  },
  {
    icon: Cpu,
    title: "Robotics & Embedded Systems",
    desc: "Designing and implementing autonomous robotic platforms with real-time sensor fusion and control architectures.",
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning & AI",
    desc: "Applying deep learning and reinforcement learning to industrial inspection, predictive maintenance, and optimization.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">Background</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">About Me</h2>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-10 items-start mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="shrink-0 mx-auto md:mx-0"
          >
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-xl overflow-hidden border-2 border-primary/20 shadow-lg shadow-primary/10">
              <img
                src={profilePhoto}
                alt="Profile photo"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-muted-foreground leading-relaxed max-w-3xl text-lg"
          >
            I am a graduate researcher in Electrical and Electronics Engineering with a passion for
            bridging hardware and intelligence. My work spans the development of robotic systems,
            AI-based visual inspection pipelines, power electronics optimization, and machine learning
            models for real-world engineering challenges. I am driven by the goal of creating autonomous,
            efficient, and reliable systems that push the boundaries of modern engineering.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="glass rounded-lg p-6 hover:border-primary/30 transition-colors duration-300"
            >
              <item.icon className="text-primary mb-4" size={28} />
              <h3 className="text-foreground font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
