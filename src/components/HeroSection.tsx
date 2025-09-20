import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import VanImage from "/images/Van.png";
import ThermometerImage from "/images/Digital Medical Thermometer.G03.watermarked.2k.png";

interface HeroSectionProps {
  onScrollDown?: () => void;
}

const HeroSection = ({ onScrollDown = () => {} }: HeroSectionProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isRotating, setIsRotating] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleClick = () => {
      setIsRotating(true);
      setTimeout(() => setIsRotating(false), 3000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  const handleScrollDown = () => {
    onScrollDown();
    // Smooth scroll to the next section
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <div id="home" className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center">
      {/* Full Screen Van Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${VanImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Blur overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
      </div>

      {/* Custom thermometer cursor */}
      <motion.div
        className="fixed w-8 h-8 pointer-events-none z-50 hidden md:block"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
        }}
        animate={{
          rotate: isRotating ? 360 : 0,
        }}
        transition={{
          duration: isRotating ? 3 : 0,
          ease: "easeInOut"
        }}
      >
        <img
          src={ThermometerImage}
          alt="Thermometer cursor"
          className="w-full h-full object-contain opacity-80"
        />
      </motion.div>

      {/* Accent color circles */}
      <div className="absolute top-20 right-20 w-32 h-32 rounded-full opacity-10 z-1" style={{ backgroundColor: "#dbe4c9" }}></div>
      <div className="absolute bottom-40 left-20 w-24 h-24 rounded-full opacity-15 z-1" style={{ backgroundColor: "#ffff0f" }}></div>
      <div className="absolute top-1/3 left-1/4 w-16 h-16 rounded-full opacity-10 z-1" style={{ backgroundColor: "#ea4055" }}></div>

      {/* Main content with enhanced blur background */}
      <motion.div
        className="text-center z-10 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Additional blur layer behind text */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-3xl -m-8"></div>
        
        <div className="relative z-10">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-4 text-white drop-shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Welcome to My Lab
          </motion.h1>
          <motion.p 
            className="text-xl md:text-3xl mb-4 drop-shadow-lg font-semibold" 
            style={{ color: "#ffff0f" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Let's Cook (Websites) 🧪
          </motion.p>
          <motion.p 
            className="text-lg md:text-xl text-white max-w-2xl mx-auto px-4 drop-shadow-lg font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            I'm Subham Kumar Senapati, a passionate Full Stack Developer & UI/UX Designer crafting digital experiences with precision and creativity
          </motion.p>
        </div>
      </motion.div>

      {/* Smoke animations with Breaking Bad colors */}
      <div className="absolute bottom-0 left-0 w-full h-64 overflow-hidden z-2">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 rounded-full opacity-20"
            style={{
              left: `${15 + i * 20}%`,
              width: `${80 + Math.random() * 100}px`,
              height: `${80 + Math.random() * 100}px`,
              backgroundColor: i % 2 === 0 ? "#8aa624" : "#dbe4c9",
            }}
            animate={{
              y: [0, -300 - Math.random() * 200],
              opacity: [0.2, 0],
              scale: [1, 2 + Math.random()],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              repeatType: "loop",
              delay: i * 0.8,
            }}
          />
        ))}
      </div>

      {/* Scroll down button with accent color */}
      <motion.button
        onClick={handleScrollDown}
        className="absolute bottom-10 flex flex-col items-center transition-colors cursor-pointer z-10"
        style={{ color: "#ffff0f" }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <span className="mb-2 text-sm drop-shadow-lg font-medium">Scroll Down</span>
        <ChevronDown size={24} />
      </motion.button>
    </div>
  );
};

export default HeroSection;