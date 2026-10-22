import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink, ShieldCheck } from "lucide-react";
import certificateImg from "@/assets/solidworks-certificate.png";
import matlabImg from "@/assets/matlab-certificate.jpg.asset.json";

const certificates = [
  {
    title: "Certified SOLIDWORKS Design Associate (CSWDA)",
    issuer: "Dassault Systèmes",
    description:
      "Industry certification validating competency in 3D CAD design, part modeling, assemblies, and engineering drawings using SOLIDWORKS.",
    links: [
      { label: "Digital Badge — Credly", url: "https://www.credly.com/badges/f0b10ad9-e3f5-4b1d-b323-48e42be413cf/public_url" },
      { label: "Credential Verification", url: "https://cv.virtualtester.com/qr/?b=SLDWRKS&i=C-PRK3NDT6Q8" },
    ],
    image: certificateImg,
  },
  {
    title: "Engineering Design & Analysis with MATLAB",
    issuer: "Bangladesh Computer Council (EDGE Project, ICT Division)",
    description:
      "80-hour EDGE training on engineering design and numerical analysis with MATLAB, conducted by the Institute of Information and Communication Technology (IICT), Chittagong University of Engineering & Technology. Credential ID: EDGE-DSTS-119-1135-00010 · Issued July 2025.",
    links: [{ label: "Credential Verification", url: "https://training.edge.gov.bd/certificate-validation" }],
    image: matlabImg.url,
  },
];

const CertificatesSection = () => {
  return (
    <section id="certificates" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">Credentials</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Certifications</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="glass rounded-lg p-6 flex flex-col hover:border-primary/30 transition-colors duration-300"
            >
              <div className="flex items-start gap-3 mb-4">
                <BadgeCheck size={28} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-foreground font-semibold leading-snug mb-1">{cert.title}</h3>
                  <p className="text-primary text-sm font-medium">{cert.issuer}</p>
                </div>
              </div>

              {cert.image && (
                <a
                  href={cert.links[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the Credly digital badge for ${cert.title}`}
                  className="block mb-4 rounded-lg overflow-hidden border border-primary/15 hover:border-primary/40 transition-colors"
                >
                  <img
                    src={certificateImg}
                    alt={`Certificate — ${cert.title}, issued by ${cert.issuer}`}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </a>
              )}

              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{cert.description}</p>

              <div className="mt-auto flex flex-wrap gap-2">
                {cert.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} for ${cert.title} — opens in a new tab`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                  >
                    {link.label === "Credential Verification" ? (
                      <ShieldCheck size={13} />
                    ) : (
                      <ExternalLink size={13} />
                    )}
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
