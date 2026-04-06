import { motion } from "framer-motion";
import { GraduationCap, Cpu, BrainCircuit, Languages } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const highlights = [
  {
    icon: GraduationCap,
    title: "CUET — B.Sc. in EEE",
    desc: "Chittagong University of Engineering & Technology, 2020–2025. CGPA: 3.57 (3.79 last semester).",
  },
  {
    icon: Languages,
    title: "IELTS Academic — Band 7.0 (C1)",
    desc: "Listening: 8.0 · Reading: 7.5 · Writing: 6.0 · Speaking: 6.0. Test Date: January 30, 2026.",
  },
  {
    icon: Cpu,
    title: "Robotics & Embedded Systems",
    desc: "Self-driving robots, wall-climbing robots for crack detection, soccer robots, and EEG–EMG controlled prosthetic hand design.",
  },
  {
    icon: BrainCircuit,
    title: "AI/ML & Power Electronics",
    desc: "Machine learning for EEG analysis, LLM healthcare predictions, perovskite solar cell optimization, and THD reduction in inverters.",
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
                alt="Supreyo Chakravorty Pretom"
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
            I am Supreyo Chakravorty Pretom, a graduate in Electrical and Electronic Engineering from
            Chittagong University of Engineering &amp; Technology (CUET). My research spans robotics,
            AI-driven healthcare systems, perovskite solar cells, and power electronics. I have experience
            as a Research Assistant at CUET and as a Research Mentor at the Computational Energy Materials
            &amp; Machine Learning Lab. I am passionate about creating intelligent, efficient systems that
            solve real-world engineering challenges.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
