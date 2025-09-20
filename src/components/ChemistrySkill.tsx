import React from "react";
import { motion } from "framer-motion";

interface ChemistrySkillProps {
  skillName: string;
  iconType: "flask" | "tube" | "jar" | "dropper" | "beaker";
  color?: string;
  level?: number;
}

const ChemistrySkill = ({
  skillName = "Web Development",
  iconType = "flask",
  color = "#8aa624", // Updated to Breaking Bad green
  level = 80,
}: ChemistrySkillProps) => {
  // Determine which SVG to use based on iconType
  const renderIcon = () => {
    switch (iconType) {
      case "flask":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full absolute top-0 left-0"
          >
            <path
              d="M35,20 v30 l-10,30 q-2,10 10,10 h30 q12,0 10,-10 l-10,-30 v-30"
              fill="none"
              stroke="#333"
              strokeWidth="2"
              className="z-10"
            />
            <rect
              x="35"
              y="10"
              width="30"
              height="10"
              rx="2"
              fill="#333"
              className="z-10"
            />
            <path
              d="M35,50 l-10,30 q-2,10 10,10 h30 q12,0 10,-10 l-10,-30"
              fill={color}
              fillOpacity="0.7"
              className="skill-liquid"
              style={{
                clipPath: `polygon(0% ${100 - level}%, 100% ${100 - level}%, 100% 100%, 0% 100%)`,
              }}
            />
          </svg>
        );
      case "tube":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full absolute top-0 left-0"
          >
            <rect
              x="40"
              y="10"
              width="20"
              height="80"
              rx="10"
              fill="none"
              stroke="#333"
              strokeWidth="2"
              className="z-10"
            />
            <rect
              x="40"
              y={`${90 - level}`}
              width="20"
              height={level}
              rx="10"
              fill={color}
              fillOpacity="0.7"
              className="skill-liquid"
            />
            <ellipse
              cx="50"
              cy="90"
              rx="10"
              ry="5"
              fill={color}
              fillOpacity="0.7"
              className="z-10"
            />
          </svg>
        );
      case "jar":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full absolute top-0 left-0"
          >
            <path
              d="M30,30 v50 q0,10 10,10 h20 q10,0 10,-10 v-50"
              fill="none"
              stroke="#333"
              strokeWidth="2"
              className="z-10"
            />
            <rect
              x="30"
              y="20"
              width="40"
              height="10"
              rx="2"
              fill="#333"
              className="z-10"
            />
            <path
              d="M30,30 v50 q0,10 10,10 h20 q10,0 10,-10 v-50"
              fill={color}
              fillOpacity="0.7"
              className="skill-liquid"
              style={{
                clipPath: `polygon(0% ${100 - level}%, 100% ${100 - level}%, 100% 100%, 0% 100%)`,
              }}
            />
          </svg>
        );
      case "dropper":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full absolute top-0 left-0"
          >
            <path
              d="M45,10 v30 l-5,5 v35 q0,10 10,10 h0 q10,0 10,-10 v-35 l-5,-5 v-30"
              fill="none"
              stroke="#333"
              strokeWidth="2"
              className="z-10"
            />
            <path
              d="M45,40 l-5,5 v35 q0,10 10,10 h0 q10,0 10,-10 v-35 l-5,-5"
              fill={color}
              fillOpacity="0.7"
              className="skill-liquid"
              style={{
                clipPath: `polygon(0% ${100 - level}%, 100% ${100 - level}%, 100% 100%, 0% 100%)`,
              }}
            />
          </svg>
        );
      case "beaker":
      default:
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full absolute top-0 left-0"
          >
            <path
              d="M30,30 v50 q0,10 20,10 h0 q20,0 20,-10 v-50"
              fill="none"
              stroke="#333"
              strokeWidth="2"
              className="z-10"
            />
            <rect
              x="35"
              y="20"
              width="30"
              height="10"
              rx="2"
              fill="#333"
              className="z-10"
            />
            <path
              d="M30,30 v50 q0,10 20,10 h0 q20,0 20,-10 v-50"
              fill={color}
              fillOpacity="0.7"
              className="skill-liquid"
              style={{
                clipPath: `polygon(0% ${100 - level}%, 100% ${100 - level}%, 100% 100%, 0% 100%)`,
              }}
            />
          </svg>
        );
    }
  };

  // Bubble animation variants
  const bubbleVariants = {
    initial: { opacity: 0, y: 20, scale: 0 },
    animate: { opacity: 1, y: -20, scale: 1 },
    exit: { opacity: 0, y: -40, scale: 0 },
  };

  return (
    <div className="relative w-[180px] h-[180px] bg-white rounded-lg shadow-lg flex flex-col items-center justify-center overflow-hidden group">
      {/* Breaking Bad color accents */}
      <div className="absolute top-2 right-2 w-4 h-4 rounded-full opacity-20" style={{ backgroundColor: "#ffff0f" }}></div>
      <div className="absolute bottom-2 left-2 w-3 h-3 rounded-full opacity-15" style={{ backgroundColor: "#ea4055" }}></div>
      <div className="absolute top-1/2 left-2 w-2 h-2 rounded-full opacity-25" style={{ backgroundColor: "#dbe4c9" }}></div>

      {/* Chemistry container with liquid */}
      <div className="relative w-24 h-24 mb-2">
        {renderIcon()}

        {/* Bubbles that appear on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/50"
              style={{
                width: `${Math.random() * 10 + 5}px`,
                height: `${Math.random() * 10 + 5}px`,
                left: `${Math.random() * 80 + 10}%`,
                bottom: `${Math.random() * 40}%`,
              }}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={bubbleVariants}
              transition={{
                duration: 1 + Math.random(),
                repeat: Infinity,
                repeatType: "loop",
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        {/* Enhanced glow effect on hover with Breaking Bad colors */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-70 transition-opacity duration-300">
          <div
            className="absolute inset-0 rounded-full blur-md"
            style={{ 
              background: `radial-gradient(circle, ${color} 0%, #dbe4c9 50%, transparent 100%)`,
              transform: "scale(1.1)" 
            }}
          />
        </div>
      </div>

      {/* Skill name */}
      <h3 className="text-center font-bold text-gray-800 mt-2 px-2">
        {skillName}
      </h3>

      {/* Enhanced skill level indicator */}
      <div className="w-16 h-1 bg-gray-200 rounded-full mt-2 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 group-hover:w-full"
          style={{ 
            width: `${level}%`, 
            background: `linear-gradient(90deg, ${color} 0%, #ffff0f 100%)`
          }}
        />
      </div>
    </div>
  );
};

export default ChemistrySkill;