import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Trees, Droplets, Users, Briefcase, Leaf, Sprout, Bird, Shield, Sun, Wind, Flower2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import founderImg from "@assets/WhatsApp_Image_2026-06-21_at_12.35.08_PM_1782025836923.jpeg";

const objectives = [
  { icon: <Trees className="w-8 h-8" />, title: "वृक्षारोपण", desc: "हर गांव, शहर और स्कूल में पेड़ लगाना" },
  { icon: <Droplets className="w-8 h-8" />, title: "जल संरक्षण", desc: "वर्षा जल संचयन और तालाब पुनरुद्धार" },
  { icon: <Shield className="w-8 h-8" />, title: "पर्यावरण संरक्षण", desc: "जलवायु परिवर्तन के खिलाफ लड़ाई" },
  { icon: <Briefcase className="w-8 h-8" />, title: "रोजगार सृजन", desc: "हरित कौशल के माध्यम से आजीविका" },
  { icon: <Leaf className="w-8 h-8" />, title: "जैविक खेती", desc: "रसायन मुक्त कृषि को बढ़ावा" },
  { icon: <Bird className="w-8 h-8" />, title: "पशुपालन", desc: "सस्टेनेबल डेयरी और पशु कल्याण" },
  { icon: <Users className="w-8 h-8" />, title: "सामुदायिक जागरूकता", desc: "पर्यावरण शिक्षा और अभियान" },
  { icon: <MapPin className="w-8 h-8" />, title: "पार्क निर्माण", desc: "शहरी और ग्रामीण क्षेत्रों में हरियाली" },
  { icon: <Sprout className="w-8 h-8" />, title: "हर्बल गार्डन", desc: "औषधीय पौधों का संरक्षण" },
  { icon: <Sun className="w-8 h-8" />, title: "फ्रूट गार्डन", desc: "फलदार वृक्षों के बगीचे विकसित करना" },
  { icon: <Flower2 className="w-8 h-8" />, title: "फ्लावर गार्डन", desc: "फूलों की खेती और सौंदर्यकरण" },
  { icon: <Wind className="w-8 h-8" />, title: "ग्रीन जोन विकास", desc: "प्रदूषण मुक्त क्षेत्रों का निर्माण" },
];

const stats = [
  { value: "10,00,000+", label: "वृक्षारोपण लक्ष्य" },
  { value: "75+", label: "जिले" },
  { value: "50,000+", label: "स्वयंसेवक" },
  { value: "25+", label: "राज्य" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-950 via-green-800 to-green-900 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] mix-blend-overlay opacity-20 bg-cover bg-center" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-saffron/20 text-orange-400 border border-orange-500/30 text-sm font-semibold mb-6 uppercase tracking-wider">
              राष्ट्रीय पर्यावरण अभियान
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              पेड़ लगाएं, पर्यावरण बचाएं, <br/>
              <span className="text-secondary">रोजगार बढ़ाएं</span>
            </h1>
            <p className="text-lg md:text-xl text-green-100 mb-10 max-w-3xl mx-auto leading-relaxed">
              पर्यावरण संरक्षण मिशन (PSM) वृक्षारोपण, जल संरक्षण, जैव विविधता संरक्षण, पर्यावरण जागरूकता और रोजगार सृजन हेतु समर्पित एक राष्ट्रीय अभियान है।
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white w-full sm:w-auto text-lg px-8 py-6 rounded-full shadow-[0_0_20px_rgba(255,107,0,0.4)]">
                  मिशन से जुड़ें
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 w-full sm:w-auto text-lg px-8 py-6 rounded-full">
                  हमारे बारे में जानें
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white relative z-20 -mt-16 mx-4 md:mx-auto max-w-6xl rounded-2xl shadow-xl border border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-muted-foreground font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Objectives Grid */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">हमारे प्रमुख उद्देश्य</h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {objectives.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/30 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors mb-4">
                  {obj.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{obj.title}</h3>
                <p className="text-muted-foreground text-sm">{obj.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Preview */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3">
              <div className="relative">
                <div className="absolute inset-0 bg-secondary rounded-2xl transform rotate-3"></div>
                <img 
                  src={founderImg} 
                  alt="रेवती रमण पाण्डेय" 
                  className="relative z-10 rounded-2xl shadow-xl w-full object-cover aspect-[3/4]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80";
                  }}
                />
              </div>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">संस्थापक का संदेश</h2>
              <div className="text-secondary font-medium text-lg mb-6">रेवती रमण पाण्डेय</div>
              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 border-l-4 border-secondary pl-6 italic">
                "पर्यावरण संरक्षण मिशन केवल एक संगठन नहीं बल्कि एक जन आंदोलन है। हमारा उद्देश्य पर्यावरण संरक्षण, वृक्षारोपण, जल संरक्षण, रोजगार सृजन और किसानों की समृद्धि के माध्यम से एक हरित एवं आत्मनिर्भर भारत का निर्माण करना है।"
              </blockquote>
              <Link href="/about">
                <Button variant="outline" className="text-primary bg-white hover:bg-gray-100 border-none rounded-full px-6">
                  विस्तार से पढ़ें <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
