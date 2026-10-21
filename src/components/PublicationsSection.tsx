import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const publications = [
  {
    title: "Alcoholism Detection from Electroencephalogram Using Machine Learning and Deep Learning",
    authors: "S. C. Pretom, K. Akter, M. H. H. Dipto, M. F. Mia and A. Chowdhury",
    venue: "ECCE 2025, IEEE",
    type: "Published",
    doi: "10.1109/ECCE64574.2025.11013821",
  },
  {
    title: "LlamaHealth: Assessing LLaMA's Performance in Multi-Class Healthcare Test Result Prediction",
    authors: "U. Bhattacharjee, T. Roy, S. Pretom, A. Kaium, et al.",
    venue: "ICERIE 2025",
    type: "Published",
    doi: "10.13140/RG.2.2.22632.38406",
  },
  {
    title: "Design and Implementation of an Ultra-Low-Cost Wall-Climbing Robot for Infrastructure Crack Detection",
    authors: "M. Modak, S. C. Pretom, S. Tarafdar, and D. Drew",
    venue: "IEEE/RSJ IROS",
    type: "Accepted",
  },
  {
    title: "Performance Analysis and Current Matching Optimization of KGeCl3-Based Tandem Solar Cell Using SCAPS-1D with a Machine Learning Approach",
    authors: "M. A. F. Siddique, R. Talukder, M. A. Ove, S. C. Pretom, and M. A. M. Bhuiyan",
    venue: "Next Materials (Elsevier)",
    type: "Published",
    doi: "10.1016/j.nxmate.2026.101978",
  },
  {
    title: "High-Efficiency Stable Ba3PBr3-Based Lead-Free Perovskite Solar Cells: Insights from DFT and SCAPS-1D Modeling",
    authors: "R. Talukder, F. Karim, S. C. Pretom, D. Banik, K. M. M. Hassan, and M. H. R. Aslam",
    venue: "Results in Materials (Elsevier)",
    type: "Published",
    doi: "10.1016/j.rinma.2026.101000",
  },
  {
    title: "A Novel Destructive Interference Method for THD Reduction in Seven-Level Cascaded H-Bridge Inverters",
    authors: "S. C. Pretom, F. Karim, R. Talukder, and M. H. R. Aslam",
    venue: "Engineering Reports",
    type: "Accepted",
  },
  {
    title: "Modeling and Simulation of a Seven-Level Inverter with a Novel Harmonic Reduction Strategy",
    authors: "S. C. Pretom, et al.",
    venue: "IET",
    type: "Published",
    doi: "10.1049/PBPO1120e",
  },
  {
    title: "Hybrid EEG–EMG Controlled Prosthetic Hand",
    authors: "S. C. Pretom, et al.",
    venue: "Research in progress, CUET EEE Department",
    type: "In Progress",
  },
];

const typeColor: Record<string, string> = {
  Published: "bg-green-500/15 text-green-800",
  Accepted: "bg-blue-500/15 text-blue-800",
  "Under Review": "bg-yellow-500/15 text-yellow-800",
  "In Progress": "bg-orange-500/15 text-orange-800",
};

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
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-mono px-2 py-0.5 rounded ${typeColor[pub.type]}`}>
                    {pub.type}
                  </span>
                </div>
                <h3 className="text-foreground font-medium leading-snug mb-1">{pub.title}</h3>
                <p className="text-muted-foreground text-sm mb-1">{pub.authors}</p>
                <p className="text-sm text-muted-foreground">
                  {pub.venue}
                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 text-primary hover:underline font-mono text-xs"
                    >
                      DOI ↗
                    </a>
                  )}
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
