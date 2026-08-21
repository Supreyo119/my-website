import { motion } from "framer-motion";
import { Briefcase, Award, BookOpen, Users } from "lucide-react";

const experiences = [
  {
    icon: Briefcase,
    title: "Lecturer — Department of EEE, University of Global Village (UGV)",
    description: "July 14, 2025 – Present · Teaching Control Systems, Digital Signal Processing (DSP), and C++ programming. Responsibilities include delivering lectures, developing course materials, evaluating assessments, and guiding undergraduate projects in the EEE department.",
  },
  {
    icon: Briefcase,
    title: "Internee — Bangladesh Telecommunication Company Limited (BTCL)",
    description: "Introduction to telecom network infrastructure and database systems.",
  },
  {
    icon: Briefcase,
    title: "Internee — Karnafuli Hydropower Station",
    description: "Studied hydropower generation, distribution, and control systems.",
  },
];

const awards = [
  {
    icon: Award,
    title: "Board Scholarship (SSC)",
    description: "Recognized for outstanding academic performance in the Secondary School Certificate examination.",
  },
  {
    icon: Award,
    title: "Engineering Scholarship",
    description: "Awarded for academic excellence from 1st to 8th semester finals at CUET.",
  },
];

const trainings = [
  {
    icon: BookOpen,
    title: "EDGE Training — MATLAB & Machine Learning",
    description: "Specialized training on MATLAB programming and machine learning techniques.",
  },
  {
    icon: BookOpen,
    title: "Solar System Planning, Design & Installation",
    description: "Comprehensive training on solar energy system planning, design, installation, and operations.",
  },
];

const organizations = [
  {
    icon: Users,
    title: "Vice President — Greater Barisal Association, CUET",
    description: "Led organizational activities and community engagement initiatives.",
  },
  {
    icon: Users,
    title: "General Member",
    description: "CUET Career Club · Robo-Mechatronics Club · Computer Club · Debating Society",
  },
];

const sections = [
  { label: "Experience", items: experiences },
  { label: "Awards & Scholarships", items: awards },
  { label: "Special Training", items: trainings },
  { label: "Organizations", items: organizations },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">Background</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Experience & Achievements</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {sections.map((section, si) => (
            <motion.div
              key={section.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * si }}
            >
              <h3 className="text-foreground font-semibold text-sm uppercase tracking-wider mb-4">
                {section.label}
              </h3>
              <div className="space-y-3">
                {section.items.map((item, i) => (
                  <div
                    key={i}
                    className="glass rounded-lg p-5 hover:border-primary/30 transition-colors duration-300"
                  >
                    <div className="flex gap-3 items-start">
                      <item.icon size={20} className="text-primary mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-foreground font-medium text-sm leading-snug mb-1">
                          {item.title}
                        </h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
