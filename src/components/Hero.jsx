import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* Background Image */}
      <motion.img
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600"
        alt="Property"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">

        <div className="max-w-3xl text-white">

          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2  border border-white/30 backdrop-blur-sm text-sm mb-6"
          >
            Premium Real Estate Consulting
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Find Your Perfect
            <span className="block">
              Investment Property
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-6 text-lg text-gray-200 max-w-xl"
          >
            Expert advice for residential, commercial
            and investment properties.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex gap-4 mt-10"
          >
            <button className="bg-white text-black px-8 py-4  font-semibold hover:scale-105 transition">
              Get Started
            </button>

            <button className="border border-white px-8 py-4  font-semibold hover:bg-white hover:text-black transition">
              View Projects
            </button>
          </motion.div>

        </div>
      </div>

      {/* Floating Card */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="hidden lg:block absolute bottom-10 right-10 bg-white  p-6 shadow-2xl"
      >
        <h3 className="text-3xl font-bold">500+</h3>
        <p className="text-gray-600">
          Properties Consulted
        </p>
      </motion.div>

    </section>
  );
}