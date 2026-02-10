import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Autonomous Mobile Robot for Indoor Navigation",
    tags: ["ROS", "SLAM", "LiDAR", "Path Planning"],
    description:
      "Developed an autonomous mobile robot platform using ROS2 with simultaneous localization and mapping (SLAM) for real-time indoor navigation. Integrated LiDAR and IMU sensor fusion with an Extended Kalman Filter for robust state estimation.",
    status: "Completed",
  },
  {
    title: "AI-Based Visual Inspection for PCB Defect Detection",
    tags: ["CNN", "Computer Vision", "YOLOv8", "Python"],
    description:
      "Designed and trained a convolutional neural network pipeline for automated printed circuit board (PCB) defect detection. Achieved 97.3% mAP on a custom dataset using YOLOv8 with transfer learning and data augmentation strategies.",
    status: "Published",
  },
  {
    title: "Power Electronics Converter Optimization using ML",
    tags: ["MATLAB", "Optimization", "Neural Networks", "Power Systems"],
    description:
      "Applied machine learning-based surrogate models to optimize the efficiency of DC-DC buck converters under varying load conditions. Reduced simulation time by 85% compared to traditional finite element methods.",
    status: "In Progress",
  },
  {
    title: "Reinforcement Learning for Robotic Arm Control",
    tags: ["RL", "PyTorch", "Simulation", "MuJoCo"],
    description:
      "Implemented deep reinforcement learning algorithms (PPO, SAC) for 6-DOF robotic arm manipulation tasks in MuJoCo simulation. Achieved successful pick-and-place with 94% success rate in sim-to-real transfer.",
    status: "Completed",
  },
];

const statusColor: Record<string, string> = {
  Completed: "bg-primary/15 text-primary",
  Published: "bg-green-500/15 text-green-400",
  "In Progress": "bg-yellow-500/15 text-yellow-400",
};

const ResearchSection = () => {
  return (
    <section id="research" className="section-padding bg-card/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Research Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass rounded-lg p-6 group hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-mono px-2 py-1 rounded ${statusColor[project.status]}`}>
                  {project.status}
                </span>
                <ExternalLink
                  size={16}
                  className="text-muted-foreground group-hover:text-primary transition-colors"
                />
              </div>
              <h3 className="text-foreground font-semibold text-lg mb-3 leading-snug">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2 py-1 rounded bg-secondary text-secondary-foreground"
                  >
                    {tag}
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

export default ResearchSection;
