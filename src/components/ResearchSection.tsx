import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import crackDataset from "@/assets/research/crack-dataset.jpg";
import robotPlatform from "@/assets/research/robot-platform.jpg";
import crackDetection from "@/assets/research/crack-detection.jpg";
import foodOverview from "@/assets/research/food-overview.png";
import foodArchitecture from "@/assets/research/food-architecture.png";
import foodConnection from "@/assets/research/food-connection.png";
import foodBoxCircuit from "@/assets/research/food-box-circuit.png";
import foodMeatFish from "@/assets/research/food-meat-fish.png";
import foodEgg from "@/assets/research/food-egg.png";
import foodMlRealtime from "@/assets/research/food-ml-realtime.png";
import thdSpectrum from "@/assets/research/thd-proposed-spectrum.jpg";
import thdBlockAbc from "@/assets/research/thd-block-abc.png";
import thdVoltage from "@/assets/research/thd-voltage.jpg";
import thdModel from "@/assets/research/thd-proposed-model.png";
import thdCircuit from "@/assets/research/thd-circuit.png";
import prostheticHand from "@/assets/research/prosthetic-hand.jpg";
import rosAuto1 from "@/assets/research/ros-automation-1.png";
import rosAuto2 from "@/assets/research/ros-automation-2.png";
import wallClimbVideo from "@/assets/research/wall-climbing-robot.mp4.asset.json";
import gazeboWallClimbing from "@/assets/research/gazebo-wall-climbing.gif.asset.json";
import gazeboWallClimbingWide from "@/assets/research/gazebo-wall-climbing-wide-fast.gif.asset.json";
import wallClimbingSimulation from "@/assets/research/wall-climbing-simulation.gif.asset.json";
import multiRobots from "@/assets/research/multirobots.gif.asset.json";

const projects = [
  {
    title: "Robotics and Automation using ROS2 & RViz",
    tags: ["ROS2", "RViz", "URDF", "Automation", "Robotics"],
    description:
      "Developed robotics and automation simulations using ROS2 and RViz. Built URDF models, configured controllers, and visualized robot kinematics for automation applications.",
    status: "Completed",
    images: [rosAuto1, rosAuto2],
    link: "https://github.com/Supreyo119/Autonmous_differential_drive_Robot_-ongoing-ros2",
  },
  {
    title: "Multi-Robot Navigation in ROS 2 and Gazebo",
    tags: ["ROS 2 Jazzy", "Gazebo Harmonic", "Multi-Agent", "A*", "Formation Control", "Deep Q-Learning"],
    description:
      "Built a three-robot leader–follower simulation for autonomous navigation and formation control. The leader uses A* path planning with LiDAR and camera sensing, while two followers coordinate around obstacles using reinforcement-learning-based control and ROS 2 communication.",
    status: "In Progress",
    images: [multiRobots.url],
    link: "https://github.com/Supreyo119/Multi_ROBOTS",
  },
  {
    title: "Wall-Climbing Robot Simulation in ROS2 & Gazebo",
    tags: ["ROS2", "Gazebo", "Simulation", "URDF", "Robotics"],
    description:
      "Developed a wall-climbing robot simulation environment using ROS2 and Gazebo. Built custom URDF models, configured physics properties, and tested locomotion strategies in a virtual environment.",
    status: "Completed",
    images: [gazeboWallClimbing.url, gazeboWallClimbingWide.url, wallClimbingSimulation.url],
    link: "https://github.com/Supreyo119/WallClimbingROBOt",
  },
  {
    title: "Self-Driving Robot using RRT/RRT* with Deep Learning",
    tags: ["ROS2", "Gazebo", "Deep Learning", "Path Planning"],
    description:
      "Developed an autonomous self-driving robot platform utilizing RRT/RRT* algorithms enhanced with deep learning for real-time path planning and obstacle avoidance.",
    status: "Completed",
  },
  {
    title: "Ultra-Low-Cost Wall-Climbing Robot for Crack Detection",
    tags: ["Robotics", "Computer Vision", "Infrastructure", "IROS"],
    description:
      "Designed and implemented a wall-climbing robot for automated infrastructure crack detection. Accepted at IEEE/RSJ IROS.",
    status: "Accepted",
    images: [robotPlatform, crackDataset, crackDetection],
    videos: [
      { src: wallClimbVideo.url, label: "Demo video" },
    ],
    link: "https://github.com/Supreyo119/Wall-Climbing-Robot",
  },
  {
    title: "Hybrid EEG–EMG Controlled Prosthetic Hand",
    tags: ["BME", "EEG", "EMG", "Signal Processing", "Research Assistant"],
    description:
      "Research Assistant at CUET EEE Department. Designing a prosthetic hand controlled via hybrid EEG and EMG signals, combining brain-computer interface and muscle activity for intuitive control.",
    status: "In Progress",
    images: [prostheticHand],
  },
  {
    title: "AI-Driven Syndemic Management for University Students",
    tags: ["Reinforcement Learning", "Healthcare", "AI"],
    description:
      "Building an intelligent health intervention system using reinforcement learning for syndemic management among university students.",
    status: "In Progress",
  },
  {
    title: "Driver Vigilance Assist Goggles",
    tags: ["IR Sensor", "Embedded Systems", "Safety"],
    description:
      "Designed driver vigilance assist goggles using IR sensors to detect drowsiness and alert the driver in real-time.",
    status: "Completed",
  },
  {
    title: "IoT-Enabled Deep Learning for Food Quality Monitoring",
    tags: ["IoT", "Deep Learning", "ESP32", "Monitoring"],
    description:
      "Developed an IoT-enabled deep learning framework for real-time food quality monitoring: ESP32 with gas, pH, temperature and humidity sensors streams data to the cloud, and a web app predicts a spoilage index for meat, fish and eggs.",
    status: "Completed",
    images: [foodOverview, foodArchitecture, foodConnection, foodBoxCircuit, foodMeatFish, foodEgg, foodMlRealtime],
    link: "https://github.com/Supreyo119/IOT-based-Food-Monitoring",
  },
  {
    title: "Electrical Service Design of Canteen",
    tags: ["Electrical Design", "AutoCAD", "Load Analysis"],
    description:
      "Complete electrical service design including earthing, load calculation, and budgeting for a canteen facility.",
    status: "Completed",
  },
  {
    title: "Microstrip Antenna & Transmission Line Simulation",
    tags: ["ADS", "Antenna", "RF Engineering"],
    description:
      "Designed microstrip antennas and performed transmission line simulations for RF applications.",
    status: "Completed",
  },
  {
    title: "Machine Learning on Current Matching for Tandem Solar Cells",
    tags: ["Machine Learning", "SCAPS-1D", "Solar Cells", "Python"],
    description:
      "Machine learning framework for current matching optimization in KGeCl3-based tandem solar cells, integrating SCAPS-1D simulation data with predictive ML models.",
    status: "Completed",
    link: "https://github.com/Supreyo119/Machine-_learning_on_currentmatching",
  },
  {
    title: "THD Reduction in Cascaded H-Bridge Inverters",
    tags: ["Power Electronics", "MATLAB", "Inverters"],
    description:
      "Proposed a novel destructive interference method for total harmonic distortion reduction in seven-level cascaded H-bridge inverters. Accepted in Engineering Reports.",
    status: "Accepted",
    images: [thdModel, thdCircuit, thdVoltage, thdSpectrum, thdBlockAbc],
  },
];
const statusColor: Record<string, string> = {
  Completed: "bg-primary/10 text-primary border border-primary/20",
  Accepted: "bg-blue-500/10 text-blue-500 border border-blue-500/30",
  "Under Review": "bg-accent/10 text-accent border border-accent/30",
  "In Progress": "bg-secondary text-secondary-foreground border border-border",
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
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Research & Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project: any, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass rounded-lg p-6 group hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-mono px-2 py-1 rounded ${statusColor[project.status]}`}>
                  {project.status}
                </span>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} repository`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-secondary text-primary hover:bg-primary hover:text-primary-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
              <h3 className="text-foreground font-semibold text-lg mb-3 leading-snug">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              {project.images && (
                <div className={`grid gap-2 mb-4 ${project.images.length <= 3 ? 'grid-cols-3' : 'grid-cols-3 md:grid-cols-5'}`}>
                  {project.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${project.title} - image ${idx + 1}`}
                      className="rounded w-full h-24 object-cover border border-border"
                    />
                  ))}
                </div>
              )}
              {project.videos && (
                <div className="grid gap-2 mb-4 sm:grid-cols-2">
                  {project.videos.map((video, idx) => (
                    <video
                      key={idx}
                      src={video.src}
                      controls
                      preload="metadata"
                      playsInline
                      aria-label={`${project.title} — ${video.label}`}
                      className="rounded w-full aspect-video object-cover border border-border bg-background"
                    />
                  ))}
                </div>
              )}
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
