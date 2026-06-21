import { motion } from "framer-motion";
import { CheckCircle2, Leaf, Droplets, Wind, Globe, ShieldAlert, Ban } from "lucide-react";

const activities = [
  "स्कूल, कॉलेज, पार्क, हॉस्टल, गार्डन, ग्रीन जोन में वृक्षारोपण",
  "हमारा गांव हमारी संपत्ति — हर घर श्रमदान खेती",
  "हर घर सब्जी उगाने की ट्रेनिंग",
  "गली में सब्जी खेती रोजगार",
  "हर घर मिट्टी का गमला/पौधा",
  "जल संरक्षण",
  "वर्षा जल संचयन, तालाब, कुएं, नदी",
  "जल बचाओ अभियान",
  "कचरा प्रबंधन",
  "वर्मी-कम्पोस्ट और ऑर्गेनिक खाद",
  "रोजगार सृजन",
  "नर्सरी संचालन और पौध बेचना",
  "ऑर्गेनिक खेती और ग्रीन जॉब्स",
  "जनजागरूकता",
  "पर्यावरण शिक्षा शिविर",
  "सोशल मीडिया और स्थानीय प्रचार",
  "पर्यावरण दिवस, जल दिवस, वृक्षारोपण सप्ताह",
  "ग्राम सभा में पार्क निर्माण"
];

const awarenessTopics = [
  { icon: <Leaf />, title: "वृक्षों का महत्व", desc: "वृक्ष ऑक्सीजन का स्रोत हैं, मृदा अपरदन रोकते हैं और वन्यजीवों को आश्रय देते हैं।" },
  { icon: <Droplets />, title: "जल संरक्षण", desc: "जल ही जीवन है। वर्षा जल संचयन और पानी के अपव्यय को रोकना आज की आवश्यकता है।" },
  { icon: <Wind />, title: "वायु प्रदूषण नियंत्रण", desc: "शुद्ध हवा स्वस्थ जीवन का आधार है। वाहनों और उद्योगों के प्रदूषण को कम करना।" },
  { icon: <Globe />, title: "जैव विविधता संरक्षण", desc: "पृथ्वी पर विभिन्न जीव-जंतुओं और वनस्पतियों का संतुलन बनाए रखना।" },
  { icon: <ShieldAlert />, title: "जलवायु परिवर्तन", desc: "ग्लोबल वार्मिंग के प्रभावों को कम करने के लिए कार्बन फुटप्रिंट घटाना।" },
  { icon: <Ban />, title: "प्लास्टिक मुक्त भारत", desc: "सिंगल-यूज़ प्लास्टिक का बहिष्कार कर पर्यावरण को स्वच्छ बनाना।" },
];

export default function Mission() {
  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">मिशन और कार्य योजना</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            18 सूत्रीय कार्य योजना के माध्यम से पर्यावरण संरक्षण और रोजगार सृजन
          </p>
        </div>

        {/* 18 Work Plan Activities */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12 mb-24 border border-border">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">18 सूत्रीय कार्य योजना</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-border/50"
              >
                <div className="text-secondary mt-1 shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="font-medium text-foreground text-sm md:text-base leading-snug">
                  {activity}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Environmental Awareness Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">पर्यावरण जागरूकता</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              समाज में पर्यावरण के प्रति चेतना जगाने के लिए हमारे प्रमुख विषय
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {awarenessTopics.map((topic, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-border/50 text-center hover:border-primary/30 transition-colors group"
              >
                <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors mb-6">
                  {topic.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{topic.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{topic.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
