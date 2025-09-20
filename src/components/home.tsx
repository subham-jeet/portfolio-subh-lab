import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, ArrowDown } from "lucide-react";
import Navigation from "./Navigation";
import HeroSection from "./HeroSection";
import ProjectCard from "./ProjectCard";
import ChemistrySkill from "./ChemistrySkill";
import ContactForm from "./ContactForm";
import JeetImage from "/images/jeet.jpeg";
import ScreenshotImage from "/images/Screenshot 2025-09-14 213540.png";
import BBImage from "/images/bb.png";

const HomePage = () => {
  // Updated projects data with more details
  const projects = [
    {
      id: 1,
      title: "CMS Dashboard",
      description: "A comprehensive Content Management System with admin panel, user management, and analytics dashboard built with React and Node.js",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      link: "#",
      technologies: ["React", "Node.js", "MongoDB", "Express"]
    },
    {
      id: 2,
      title: "FitFlex App", 
      description: "A fitness tracking mobile application with workout plans, progress tracking, and social features for fitness enthusiasts",
      image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80",
      link: "#",
      technologies: ["React Native", "Firebase", "Redux", "Node.js"]
    },
    {
      id: 3,
      title: "GadgetWeb Store",
      description: "E-commerce platform for electronics with payment integration, inventory management, and responsive design",
      image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=800&q=80",
      link: "#",
      technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"]
    },
    {
      id: 4,
      title: "Doctor Finder",
      description: "Healthcare platform connecting patients with doctors, featuring appointment booking and telemedicine capabilities",
      image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80",
      link: "#",
      technologies: ["React", "Express", "MySQL", "Socket.io"]
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "Personal portfolio showcasing projects and skills with modern design and smooth animations",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
      link: "#",
      technologies: ["React", "Framer Motion", "Tailwind CSS", "Vite"]
    },
    {
      id: 6,
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates, team collaboration, and project tracking",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
      link: "#",
      technologies: ["Vue.js", "Firebase", "Vuex", "CSS3"]
    }
  ];

  // Enhanced skills data with more details
  const skills = [
    { name: "Java", icon: "flask", level: 85, description: "Backend Development & OOP" },
    { name: "Web Dev", icon: "tube", level: 95, description: "Full Stack Development" },
    { name: "SQL/DBMS", icon: "jar", level: 80, description: "Database Management" },
    { name: "Cyber Security", icon: "flask", level: 75, description: "Security & Penetration Testing" },
    { name: "GitHub", icon: "dropper", level: 90, description: "Version Control & Collaboration" },
    { name: "React", icon: "tube", level: 92, description: "Frontend Framework" },
    { name: "Node.js", icon: "jar", level: 88, description: "Backend Runtime" },
    { name: "UI/UX", icon: "flask", level: 85, description: "Design & User Experience" }
  ];

  // Enhanced tech icons for the scrolling banner
  const techIcons = [
    { name: "Figma", icon: "🎨" },
    { name: "Web Dev", icon: "💻" },
    { name: "Java", icon: "☕" },
    { name: "Hosting", icon: "🌐" },
    { name: "React", icon: "⚛️" },
    { name: "Node.js", icon: "🟢" },
    { name: "MongoDB", icon: "🍃" },
    { name: "MySQL", icon: "🐬" },
    { name: "JavaScript", icon: "🟨" },
    { name: "TypeScript", icon: "🔷" },
    { name: "Python", icon: "🐍" },
    { name: "Git", icon: "📝" }
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* About Me Section */}
      <section id="about" className="py-20 px-4 md:px-10 lg:px-20 relative">
        {/* Breaking Bad color accents */}
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-8" style={{ backgroundColor: "#dbe4c9" }}></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 rounded-full opacity-10" style={{ backgroundColor: "#8aa624" }}></div>
        
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About Me
          </motion.h2>

          <div className="flex flex-col md:flex-row items-center gap-10">
            <motion.div 
              className="w-full md:w-1/3"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-lg overflow-hidden aspect-square">
                {/* Color accent border */}
                <div className="absolute inset-0 rounded-lg p-1" style={{ background: `linear-gradient(135deg, #8aa624, #ffff0f, #ea4055)` }}>
                  <div className="w-full h-full rounded-lg overflow-hidden">
                    <img
                      src={JeetImage}
                      alt="Subham Kumar Senapati"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="w-full md:w-2/3"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="backdrop-blur-sm bg-white/30 border border-white/20 rounded-xl p-6 md:p-8 shadow-lg relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20" style={{ backgroundColor: "#8aa624" }}></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full blur-3xl opacity-20" style={{ backgroundColor: "#dbe4c9" }}></div>

                <h3 className="text-2xl font-semibold mb-4">
                  Full Stack Developer & UI/UX Designer
                </h3>
                <p className="text-gray-700 mb-4">
                  Hello! I'm Subham Kumar Senapati, a passionate Full Stack Developer and UI/UX Designer with over 3 years of experience in creating digital solutions. I specialize in building responsive web applications, mobile apps, and designing intuitive user interfaces.
                </p>
                <p className="text-gray-700 mb-4">
                  My expertise spans across modern technologies including React, Node.js, Java, Python, and various databases. I have a strong background in cybersecurity and enjoy solving complex problems with clean, efficient code.
                </p>
                <p className="text-gray-700 mb-6">
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community. I believe in continuous learning and staying updated with the latest industry trends.
                </p>

                {/* Skills highlight */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3" style={{ color: "#8aa624" }}>Core Expertise:</h4>
                  <div className="flex flex-wrap gap-2">
                    {["React", "Node.js", "Java", "Python", "MongoDB", "MySQL", "UI/UX Design", "Cybersecurity"].map((skill) => (
                      <span 
                        key={skill}
                        className="px-3 py-1 text-sm rounded-full text-white"
                        style={{ backgroundColor: "#8aa624" }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.a
                  href="#"
                  className="inline-flex items-center justify-center px-6 py-3 text-white font-medium rounded-md transition-colors"
                  style={{ 
                    background: `linear-gradient(135deg, #8aa624 0%, #ea4055 100%)` 
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Download Resume
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 px-4 md:px-10 lg:px-20 relative"
        style={{ backgroundColor: "#dbe4c9", backgroundOpacity: 0.1 }}
      >
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent"></div>

        <div className="max-w-6xl mx-auto relative">
          <div className="absolute -top-10 -right-20 w-40 h-40 rounded-full blur-3xl opacity-30" style={{ backgroundColor: "#ffff0f" }}></div>
          <div className="absolute top-40 -left-20 w-40 h-40 rounded-full blur-3xl opacity-30" style={{ backgroundColor: "#8aa624" }}></div>

          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            My Work
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Experiments & Projects - A showcase of my technical skills and creativity
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProjectCard
                  title={project.title}
                  imageUrl={project.image}
                  projectUrl={project.link}
                  description={project.description}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 md:px-10 lg:px-20 relative">
        {/* Breaking Bad color accents */}
        <div className="absolute top-20 right-10 w-28 h-28 rounded-full opacity-8" style={{ backgroundColor: "#ffff0f" }}></div>
        <div className="absolute bottom-10 left-20 w-20 h-20 rounded-full opacity-10" style={{ backgroundColor: "#ea4055" }}></div>
        
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            My Skills
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Technical expertise and tools I work with
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ChemistrySkill 
                  skillName={skill.name} 
                  iconType={skill.icon}
                  level={skill.level}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education Section */}
      <section className="py-20 px-4 md:px-10 lg:px-20 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Experience & Education
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-6" style={{ color: "#8aa624" }}>Experience</h3>
              <div className="space-y-6">
                <div className="border-l-4 pl-6" style={{ borderColor: "#8aa624" }}>
                  <h4 className="text-xl font-semibold">Full Stack Developer</h4>
                  <p className="text-gray-600">Freelance • 2022 - Present</p>
                  <p className="text-gray-700 mt-2">Developing web applications and mobile apps for various clients, specializing in React, Node.js, and modern web technologies.</p>
                </div>
                <div className="border-l-4 pl-6" style={{ borderColor: "#dbe4c9" }}>
                  <h4 className="text-xl font-semibold">UI/UX Designer</h4>
                  <p className="text-gray-600">Various Projects • 2021 - Present</p>
                  <p className="text-gray-700 mt-2">Creating user-centered designs and prototypes using Figma, focusing on responsive design and user experience optimization.</p>
                </div>
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-6" style={{ color: "#8aa624" }}>Education</h3>
              <div className="space-y-6">
                <div className="border-l-4 pl-6" style={{ borderColor: "#8aa624" }}>
                  <h4 className="text-xl font-semibold">Bachelor's in Computer Science</h4>
                  <p className="text-gray-600">University • 2020 - 2024</p>
                  <p className="text-gray-700 mt-2">Specialized in software development, data structures, algorithms, and cybersecurity fundamentals.</p>
                </div>
                <div className="border-l-4 pl-6" style={{ borderColor: "#dbe4c9" }}>
                  <h4 className="text-xl font-semibold">Certifications</h4>
                  <p className="text-gray-600">Various Platforms • 2021 - Present</p>
                  <p className="text-gray-700 mt-2">AWS Cloud Practitioner, Google UX Design Certificate, Meta Frontend Developer Certificate</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Motivation Banner with Breaking Bad yellow */}
      <section className="py-16 px-4 relative overflow-hidden" style={{ backgroundColor: "#ffff0f" }}>
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url(${BBImage})` }}></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center mb-8 text-black"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Every code has a reaction, let's create yours 💻🧪
          </motion.h2>

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-8 py-4"
              animate={{ x: ["-20%", "-100%"] }}
              transition={{
                repeat: Infinity,
                duration: 25,
                ease: "linear",
              }}
            >
              {[...techIcons, ...techIcons].map((tech, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-2xl md:text-3xl whitespace-nowrap text-black font-medium"
                >
                  <span>{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 md:px-10 lg:px-20 relative"
        style={{ backgroundColor: "#dbe4c9", backgroundOpacity: 0.05 }}
      >
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent"></div>

        <div className="max-w-4xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-2 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Better Call Subh ☎️
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Ready to start your next project? Let's discuss how we can work together to bring your ideas to life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* Footer with Breaking Bad accent */}
      <footer className="py-10 px-4 text-white relative" style={{ backgroundColor: "#8aa624" }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-white/90 text-lg font-medium">
                © 2025 Subham Kumar Senapati | All Rights Reserved.
              </p>
              <p className="text-white/70 text-sm mt-1">
                Full Stack Developer & UI/UX Designer
              </p>
            </div>

            <div className="flex gap-4">
              <motion.a
                href="#"
                className="text-white hover:text-yellow-300 transition-colors p-2 rounded-full hover:bg-white/10"
                title="GitHub"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                href="#"
                className="text-white hover:text-yellow-300 transition-colors p-2 rounded-full hover:bg-white/10"
                title="LinkedIn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin size={24} />
              </motion.a>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top button with Breaking Bad colors */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 p-3 text-white rounded-full shadow-lg z-50"
        style={{ backgroundColor: "#8aa624" }}
        whileHover={{ scale: 1.1, backgroundColor: "#ffff0f", color: "#000" }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowDown className="transform rotate-180" size={20} />
      </motion.button>
    </div>
  );
};

export default HomePage;