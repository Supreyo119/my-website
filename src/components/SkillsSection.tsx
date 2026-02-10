import { motion } from "framer-motion";

const skillCategories = [
  {
    category: "Programming & Frameworks",
    skills: ["Python", "C/C++", "MATLAB", "ROS/ROS2", "PyTorch", "TensorFlow", "OpenCV"],
  },
  {
    category: "Robotics & Control",
    skills: ["SLAM", "Sensor Fusion", "PID/MPC Control", "Motion Planning", "Gazebo", "MuJoCo"],
  },
  {
    category: "Machine Learning & AI",
    skills: ["Deep Learning", "Reinforcement Learning", "Computer Vision", "NLP", "Bayesian Optimization"],
  },
  {
    category: "Hardware & Electronics",
    skills: ["PCB Design", "Power Electronics", "Embedded Systems", "FPGA", "Arduino", "STM32"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git", "Docker", "Linux", "LaTeX", "SOLIDWORKS", "Altium Designer"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-card/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">Expertise</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Technical Skills</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="glass rounded-lg p-6"
            >
              <h3 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wider">
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-primary/15 hover:text-primary transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
