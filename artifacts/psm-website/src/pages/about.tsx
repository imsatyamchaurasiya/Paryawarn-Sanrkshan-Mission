import { motion } from "framer-motion";
import { TreePine, Users, ShieldCheck, Target, Heart } from "lucide-react";
import founderImg from "@assets/WhatsApp_Image_2026-06-21_at_12.35.08_PM_1782025836923.jpeg";

export default function About() {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">हमारे बारे में</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            पर्यावरण संरक्षण मिशन (PSM) - बेरोजगार कल्याण फाउंडेशन (Reg. 17/2025) द्वारा संचालित एक राष्ट्रीय पहल है।
          </p>
        </div>

        {/* Mission Statement */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-border mb-16"
        >
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
                <Target className="w-16 h-16 text-primary" />
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <h2 className="text-2xl font-bold text-foreground mb-4">हमारा विजन</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                हमारा उद्देश्य पर्यावरण संरक्षण, वृक्षारोपण, जल संरक्षण, रोजगार सृजन और किसानों की समृद्धि के माध्यम से एक हरित एवं आत्मनिर्भर भारत का निर्माण करना है। हम मानते हैं कि प्रकृति की रक्षा केवल सरकार का काम नहीं, बल्कि प्रत्येक नागरिक का कर्तव्य है।
              </p>
            </div>
          </div>
        </motion.div>

        {/* Org Hierarchy */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">संगठनात्मक संरचना</h2>
          
          <div className="space-y-6 max-w-4xl mx-auto">
            {/* National Level */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="bg-primary text-white p-6 rounded-xl text-center shadow-md relative"
            >
              <h3 className="text-xl font-bold mb-2">राष्ट्रीय स्तर</h3>
              <p className="text-primary-foreground/80">राष्ट्रीय मिशन प्रमुख • राष्ट्रीय मिशन संचालक • नीति सलाहकार</p>
            </motion.div>
            
            <div className="w-1 h-8 bg-primary/20 mx-auto"></div>
            
            {/* State Level */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="bg-primary/90 text-white p-6 rounded-xl text-center shadow-md"
            >
              <h3 className="text-xl font-bold mb-2">प्रदेश/राज्य स्तर</h3>
              <p className="text-primary-foreground/80">प्रदेश मिशन प्रमुख • प्रदेश मिशन संचालक</p>
            </motion.div>
            
            <div className="w-1 h-8 bg-primary/20 mx-auto"></div>
            
            {/* District Level */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="bg-primary/80 text-white p-6 rounded-xl text-center shadow-md"
            >
              <h3 className="text-xl font-bold mb-2">जिला स्तर</h3>
              <p className="text-primary-foreground/80">जिला मिशन प्रमुख</p>
            </motion.div>
            
            <div className="w-1 h-8 bg-primary/20 mx-auto"></div>
            
            {/* Block Level */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
              className="bg-primary/70 text-white p-6 rounded-xl text-center shadow-md"
            >
              <h3 className="text-xl font-bold mb-2">ब्लॉक स्तर</h3>
              <p className="text-primary-foreground/80">ब्लॉक मिशन प्रमुख • ब्लॉक मिशन संचालक</p>
            </motion.div>

            <div className="w-1 h-8 bg-primary/20 mx-auto"></div>
            
            {/* Project Level */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
              className="bg-primary/60 text-white p-6 rounded-xl text-center shadow-md"
            >
              <h3 className="text-xl font-bold mb-2">परियोजना स्तर</h3>
              <p className="text-primary-foreground/80">परियोजना समन्वयक • प्रचार एवं जागरूकता अधिकारी</p>
            </motion.div>
          </div>
        </div>

        {/* Founder Section */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-border max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-2/5 relative h-80 md:h-auto">
              <img 
                src={founderImg} 
                alt="रेवती रमण पाण्डेय" 
                className="absolute inset-0 w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80";
                }}
              />
            </div>
            <div className="md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
              <ShieldCheck className="w-12 h-12 text-secondary mb-6" />
              <h2 className="text-3xl font-bold text-foreground mb-2">रेवती रमण पाण्डेय</h2>
              <p className="text-primary font-semibold text-lg mb-6">संस्थापक, पर्यावरण संरक्षण मिशन</p>
              <p className="text-muted-foreground leading-relaxed italic border-l-4 border-secondary pl-4">
                "पर्यावरण संरक्षण मिशन केवल एक संगठन नहीं बल्कि एक जन आंदोलन है। हमारा उद्देश्य पर्यावरण संरक्षण, वृक्षारोपण, जल संरक्षण, रोजगार सृजन और किसानों की समृद्धि के माध्यम से एक हरित एवं आत्मनिर्भर भारत का निर्माण करना है।"
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
