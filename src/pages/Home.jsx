import Hero from "../components/Hero";
import CTA from "../components/CTA";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const properties = [
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    "https://i.pinimg.com/736x/8b/ea/c6/8beac661c0e86f9db7e2bcf69bc2c5f7.jpg",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "https://images.unsplash.com/photo-1505691723518-36a5ac3be353"
  ];

  return (
    <>
      <Hero />
      {/* FEATURE SECTION UPGRADED */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* LEFT IMAGE STACK */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >

              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                className=" h-[520px] w-full object-cover"
              />

              {/* Floating Small Image */}
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
                className="absolute -bottom-10 -right-10 w-48 h-48 object-cover  border-4 border-white shadow-xl hidden md:block"
              />

            </motion.div>

            {/* RIGHT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >

              <span className="text-sm tracking-[5px] uppercase text-gray-400">
                Premium Insight
              </span>

              <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
                Modern Living With
                <span className="block text-gray-500">
                  Smart Investment Value
                </span>
              </h2>

              <p className="text-gray-600 mt-6 leading-relaxed">
                We analyze every property based on location, future growth,
                rental yield and market demand to ensure safe investment decisions.
              </p>

              {/* HIGHLIGHTS */}
              <div className="flex flex-wrap gap-3 mt-8">

                <span className="px-4 py-2 bg-white border  text-sm">
                  High ROI
                </span>

                <span className="px-4 py-2 bg-white border  text-sm">
                  Prime Location
                </span>

                <span className="px-4 py-2 bg-white border  text-sm">
                  Verified Property
                </span>

                <span className="px-4 py-2 bg-white border  text-sm">
                  Legal Clear
                </span>

              </div>

              {/* SMALL STATS */}
              <div className="grid grid-cols-3 gap-6 mt-10">

                <div>
                  <p className="text-2xl font-bold">8.5%</p>
                  <p className="text-gray-500 text-sm">Avg ROI</p>
                </div>

                <div>
                  <p className="text-2xl font-bold">120+</p>
                  <p className="text-gray-500 text-sm">Projects</p>
                </div>

                <div>
                  <p className="text-2xl font-bold">24/7</p>
                  <p className="text-gray-500 text-sm">Support</p>
                </div>

              </div>

            </motion.div>

          </div>

        </div>
      </section>
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="text-sm tracking-[5px] uppercase text-gray-400">
              Property Finder
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Find Your Perfect Investment
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Explore properties based on your goal, budget and location preference.
            </p>
          </motion.div>

          {/* MAIN UI STYLE LAYOUT */}
          <div className="grid lg:grid-cols-12 gap-10">

            {/* LEFT FILTER PANEL */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="lg:col-span-4 space-y-4"
            >

              <h3 className="text-xl font-semibold mb-4">
                Quick Filters
              </h3>

              <button className="w-full text-left p-4 border  hover:bg-gray-50">
                🏠 Residential Properties
              </button>

              <button className="w-full text-left p-4 border  hover:bg-gray-50">
                🏢 Commercial Spaces
              </button>

              <button className="w-full text-left p-4 border  hover:bg-gray-50">
                📈 High ROI Investments
              </button>

              <button className="w-full text-left p-4 border  hover:bg-gray-50">
                🏗️ Under Construction
              </button>

              <button className="w-full text-left p-4 border  hover:bg-gray-50">
                🔑 Ready to Move
              </button>

            </motion.div>

            {/* RIGHT PREVIEW AREA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="lg:col-span-8"
            >

              <div className=" overflow-hidden relative">

                <img
                  src={properties[0]}
                  className="h-[500px] w-full object-cover"
                />

                {/* OVERLAY INFO */}
                <div className="absolute bottom-0 left-0 right-0 bg-black/40 text-white p-8">

                  <h3 className="text-2xl font-semibold">
                    Premium City Apartment
                  </h3>

                  <p className="text-sm text-gray-200 mt-2">
                    High demand location with strong rental yield and future growth potential.
                  </p>

                  <div className="flex gap-6 mt-4 text-sm">
                    <span>ROI: 8.2%</span>
                    <span>Location: Prime City</span>
                    <span>Status: Verified</span>
                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>
      </section>
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="text-sm tracking-[5px] uppercase text-gray-400">
              How We Work
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Simple Consulting Process
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              We guide you step by step from property selection to final investment decision.
            </p>
          </motion.div>

          {/* STEPS */}
          <div className="grid md:grid-cols-4 gap-8">

            {/* STEP 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="p-8 bg-white  border hover:shadow-lg transition"
            >
              <p className="text-3xl font-bold text-gray-300">01</p>
              <h3 className="text-xl font-semibold mt-4">
                Understand Requirement
              </h3>
              <p className="text-gray-500 mt-3 text-sm">
                We analyze your budget, location preference and investment goals.
              </p>
            </motion.div>

            {/* STEP 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-white  border hover:shadow-lg transition"
            >
              <p className="text-3xl font-bold text-gray-300">02</p>
              <h3 className="text-xl font-semibold mt-4">
                Market Research
              </h3>
              <p className="text-gray-500 mt-3 text-sm">
                We shortlist best properties based on current market trends.
              </p>
            </motion.div>

            {/* STEP 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="p-8 bg-white  border hover:shadow-lg transition"
            >
              <p className="text-3xl font-bold text-gray-300">03</p>
              <h3 className="text-xl font-semibold mt-4">
                Property Selection
              </h3>
              <p className="text-gray-500 mt-3 text-sm">
                We show verified properties with full ROI and legal clarity.
              </p>
            </motion.div>

            {/* STEP 4 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="p-8 bg-white  border hover:shadow-lg transition"
            >
              <p className="text-3xl font-bold text-gray-300">04</p>
              <h3 className="text-xl font-semibold mt-4">
                Final Investment
              </h3>
              <p className="text-gray-500 mt-3 text-sm">
                We assist you till deal closure and documentation.
              </p>
            </motion.div>

          </div>

        </div>
      </section>



      {/* LARGE SCROLL IMAGE WALL */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-5xl font-bold text-center mb-16"
          >
            Property Gallery
          </motion.h2>

          <div className="columns-1 md:columns-3 gap-6 space-y-6">

            {properties.map((img, i) => (
              <motion.img
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                src={img}
                className="w-full mb-6 hover:scale-105 transition duration-700"
              />
            ))}

          </div>
        </div>
      </section>
      {/* CTA */}
      <CTA />
    </>
  );
}