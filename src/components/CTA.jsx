import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">

      {/* Subtle Background Pattern */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0"
      >
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gray-100 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-gray-200 rounded-full blur-3xl"></div>
      </motion.div>

      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-6 text-center">

        {/* Tag */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-5 py-2 text-sm bg-white border border-gray-200 rounded-full text-gray-600 shadow-sm"
        >
          Real Estate Consulting Experts
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold mt-6 text-gray-900"
        >
          Start Your Property
          <span className="block text-gray-600">
            Investment Journey
          </span>
        </motion.h2>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto"
        >
          We help you buy, sell, and invest in premium residential and commercial
          properties with trusted consulting expertise.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >

          <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
            Get Consultation
          </button>

          <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition">
            View Properties
          </button>

        </motion.div>

      </div>
    </section>
  );
}