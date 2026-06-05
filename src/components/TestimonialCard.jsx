import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Users, BadgeCheck } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Trusted & Verified",
      desc: "All properties are legally verified and risk-free investments.",
    },
    {
      icon: TrendingUp,
      title: "High ROI Insights",
      desc: "We help you choose properties with maximum return potential.",
    },
    {
      icon: Users,
      title: "Expert Consultants",
      desc: "Experienced real estate advisors guide you at every step.",
    },
    {
      icon: BadgeCheck,
      title: "End-to-End Support",
      desc: "From selection to documentation, we handle everything.",
    },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm tracking-[5px] uppercase text-gray-400">
            Why Choose Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Build Trust With Experience
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            We provide transparent, data-driven and secure real estate consulting
            for smart investment decisions.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="grid md:grid-cols-4 gap-8">

          {features.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 border rounded-3xl bg-gray-50 hover:bg-white hover:shadow-lg transition"
            >
              <item.icon size={34} className="text-black" />

              <h3 className="text-xl font-semibold mt-5">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}