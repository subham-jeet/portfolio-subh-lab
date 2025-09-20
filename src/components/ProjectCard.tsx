import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  title: string;
  imageUrl: string;
  description?: string;
  projectUrl: string;
}

const ProjectCard = ({
  title = "Project Title",
  imageUrl = "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
  description = "A brief description of the project and the technologies used.",
  projectUrl = "#",
}: ProjectCardProps) => {
  return (
    <motion.div
      className="relative bg-white"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03 }}
    >
      {/* Chemistry element decorations with Breaking Bad colors */}
      <div className="absolute -z-10 opacity-20">
        <div className="absolute top-5 left-5 w-12 h-20 border-2 rounded-full" style={{ borderColor: "#8aa624" }} />
        <div className="absolute bottom-10 right-5 w-16 h-16 border-2 rounded-md transform rotate-45" style={{ borderColor: "#ffff0f" }} />
        <div className="absolute top-1/2 right-10 w-8 h-8 border-2 rounded-full" style={{ borderColor: "#ea4055" }} />
      </div>

      {/* Accent background elements */}
      <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-5" style={{ backgroundColor: "#dbe4c9" }}></div>
      <div className="absolute bottom-0 left-0 w-16 h-16 rounded-full opacity-8" style={{ backgroundColor: "#8aa624" }}></div>

      <Card className="w-[350px] h-[400px] overflow-hidden backdrop-blur-sm bg-white/80 border border-gray-200 shadow-lg rounded-xl">
        <div className="relative h-48 overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-gray-600 text-sm line-clamp-3">{description}</p>
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <Button
            className="w-full text-black font-medium hover:scale-105 transition-transform"
            style={{ 
              background: `linear-gradient(135deg, #8aa624 0%, #ffff0f 100%)`,
            }}
            asChild
          >
            <a href={projectUrl} target="_blank" rel="noopener noreferrer">
              See Project
            </a>
          </Button>
        </CardFooter>
      </Card>

      {/* Animated smoke effect with Breaking Bad colors */}
      <motion.div
        className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-3/4 h-20 opacity-0"
        animate={{
          opacity: [0, 0.2, 0],
          y: [0, -30],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut",
        }}
      >
        <div 
          className="w-full h-full rounded-full blur-xl" 
          style={{ 
            background: `linear-gradient(to top, #dbe4c9, transparent)` 
          }} 
        />
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;