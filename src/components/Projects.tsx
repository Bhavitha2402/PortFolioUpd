import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Globe, Code, Smartphone } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const projects = [
    {
      title: "PortFolio",
      description: "AI & sensor-powered waste management app with citizen reporting, recycling marketplace, and live tracking for cleaner cities.",
      technologies: ["React", "Node.js", "JavaScript"],
      icon: Globe,
      gradient: "from-primary to-secondary",
      liveDemoUser: "https://pure-city1.vercel.app/",
      liveDemoAdmin: "https://admin-dashboard-ten-murex-77.vercel.app/"
    },
    {
      title: "GlowPathWay",
      description: "A digital platform that helps users build balanced habits through personalized tracking and guidance.",
      technologies: ["HTML","CSS","JavaScript", "Tailwind"],
      icon: Code,
      gradient: "from-secondary to-accent",
      liveDemo: "https://bhavitha2402.github.io/website/"
    },
    {
      title: "Spotify Clone",
      description: "A full-featured Spotify clone with user authentication, music playback, playlists, and responsive UI for a seamless music streaming experience.",
      technologies: ["HTML","CSS","JavaScript", "Tailwind"],
      icon: Smartphone,
      gradient: "from-accent to-primary",
      liveDemo: "https://bhavitha2402.github.io/Spotify-Clone/"
    },
    {
      title: "Biznest",
      description: "BizNest is a basic AI-powered tool that helps businesses explore automation and smarter decision-making.",
      technologies: ["HTML","CSS","JavaScript", "Tailwind","AI Tools"],
      icon: Globe,
      gradient: "from-primary via-secondary to-accent",
      liveDemo: " https://bhavitha2402.github.io/BizNest/"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="projects" className="portfolio-section bg-background-secondary">
      <div className="portfolio-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Featured Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="portfolio-card group cursor-pointer"
              >
                {/* Project Icon */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 rounded-xl bg-gradient-to-r ${project.gradient} bg-opacity-10`}>
                    <project.icon className="text-primary" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Project Description */}
                <p className="text-foreground-muted mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-muted text-foreground-muted text-sm rounded-full border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  {project.title === "PureCity" ? (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => window.open(project.liveDemoUser, "_blank")}
                        className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/30 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <ExternalLink size={16} />
                        User Dashboard
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => window.open(project.liveDemoAdmin, "_blank")}
                        className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/30 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <ExternalLink size={16} />
                        Admin Dashboard
                      </motion.button>
                    </>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.open(project.liveDemo, "_blank")}
                      className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/30 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Projects */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://github.com/bhavitha2402', '_blank')}
              className="btn-outline"
            >
              View All Projects on GitHub
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
