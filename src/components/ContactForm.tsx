import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Label } from "./ui/label";
import { Phone, Send } from "lucide-react";

interface ContactFormProps {
  onSubmit?: (formData: FormData) => void;
}

interface FormData {
  name: string;
  email: string;
  message: string;
  projectType: string;
}

const ContactForm = ({ onSubmit }: ContactFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
    projectType: "Basic Portfolio",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, projectType: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
    setIsSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        message: "",
        projectType: "Basic Portfolio",
      });
    }, 3000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-xl border border-gray-100 shadow-lg relative overflow-hidden">
      {/* Chemistry-themed background elements with Breaking Bad colors */}
      <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full opacity-20 z-0" style={{ backgroundColor: "#8aa624" }}></div>
      <div className="absolute -left-10 -bottom-10 w-32 h-32 rounded-full opacity-20 z-0" style={{ backgroundColor: "#dbe4c9" }}></div>
      <div className="absolute right-1/4 bottom-1/4 w-24 h-24 rounded-full opacity-20 z-0" style={{ backgroundColor: "#ffff0f" }}></div>
      <div className="absolute left-1/3 top-1/3 w-16 h-16 rounded-full opacity-15 z-0" style={{ backgroundColor: "#ea4055" }}></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <div className="flex items-center gap-3 mb-6">
          <Phone className="h-8 w-8" style={{ color: "#8aa624" }} />
          <h2 className="text-3xl font-bold text-gray-800">
            Better Call Subh ☎️
          </h2>
        </div>

        <p className="text-gray-600 mb-8">
          Have a question or want to work together? You can reach out to me.
        </p>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border rounded-lg p-6 text-center"
            style={{ 
              backgroundColor: "#dbe4c9", 
              borderColor: "#8aa624" 
            }}
          >
            <h3 className="text-xl font-bold mb-2" style={{ color: "#8aa624" }}>
              Better Call Subh
            </h3>
            <p style={{ color: "#8aa624" }}>I'll get back to you soon!</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-700">
                Name
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Walter White"
                required
                className="border-gray-300 transition-all"
                style={{
                  '--tw-ring-color': '#8aa624',
                  borderColor: 'var(--tw-border-opacity, 1) #d1d5db'
                } as React.CSSProperties}
                onFocus={(e) => e.target.style.borderColor = '#8aa624'}
                onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="heisenberg@example.com"
                required
                className="border-gray-300 transition-all"
                onFocus={(e) => e.target.style.borderColor = '#8aa624'}
                onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectType" className="text-gray-700">
                Type of Design
              </Label>
              <Select
                value={formData.projectType}
                onValueChange={handleSelectChange}
              >
                <SelectTrigger className="border-gray-300 transition-all">
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Basic Portfolio">
                    Basic Portfolio
                  </SelectItem>
                  <SelectItem value="Advanced Portfolio">
                    Advanced Portfolio
                  </SelectItem>
                  <SelectItem value="Business Landing Page">
                    Business Landing Page
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-gray-700">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Let's cook something amazing together..."
                required
                className="min-h-[120px] border-gray-300 transition-all"
                onFocus={(e) => e.target.style.borderColor = '#8aa624'}
                onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
              />
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                className="w-full text-black py-3 flex items-center justify-center gap-2 font-medium"
                style={{
                  background: `linear-gradient(135deg, #8aa624 0%, #ffff0f 100%)`,
                }}
              >
                <Send className="h-5 w-5" />
                Send Message
              </Button>
            </motion.div>
          </form>
        )}
      </motion.div>

      {/* Chemistry-themed decorative elements with Breaking Bad colors */}
      <div className="absolute top-10 right-10 w-8 h-16 border-2 rounded-full opacity-30" style={{ borderColor: "#8aa624" }}></div>
      <div className="absolute bottom-10 left-10 w-4 h-12 border-2 rounded-full opacity-30" style={{ borderColor: "#ffff0f" }}></div>
      <div className="absolute top-20 left-20 w-6 h-6 border-2 rounded-full opacity-25" style={{ borderColor: "#ea4055" }}></div>
    </div>
  );
};

export default ContactForm;