import { motion } from "framer-motion";
import {
  ShieldCheck,
  TrendingUp,
  Users,
  Target,
  Award,
  Building2,
} from "lucide-react";

export default function About() {
  return (
    <div className="bg-white">

      <section className="relative min-h-[80vh] bg-black text-white flex items-center overflow-hidden">

  <div className="absolute inset-0">
    <img
      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
      className="w-full h-full object-cover opacity-30"
      alt=""
    />
  </div>

  <div className="relative max-w-7xl mx-auto px-6 z-10">
    <span className="uppercase tracking-[8px] text-gray-400">
      About Us
    </span>

    <h1 className="text-5xl md:text-7xl font-bold mt-6 max-w-4xl">
      Building Trust Through
      Smart Real Estate
      Investments
    </h1>

    <p className="mt-6 text-gray-300 max-w-2xl">
      Helping investors and families make confident property decisions.
    </p>
  </div>

  {/* Bottom Wave */}
  <div className="absolute bottom-0 left-0 w-full">
    <svg
      viewBox="0 0 1440 180"
      className="w-full h-[80px]"
      preserveAspectRatio="none"
    >
      <path
        fill="#ffffff"
        d="M0,96L80,112C160,128,320,160,480,154.7C640,149,800,107,960,96C1120,85,1280,107,1360,117.3L1440,128L1440,181L0,181Z"
      />
    </svg>
  </div>

</section>

      {/* STORY SECTION */}
    <section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* IMAGE SIDE */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <img
          src="https://i.pinimg.com/1200x/01/d7/87/01d78790693cff413ea8c44343acf099.jpg"
          alt=""
          className=" h-[600px] w-full object-cover"
        />

        {/* Floating Card */}
        <div className="absolute -bottom-8 -right-4 md:right-8 bg-black text-white  p-8 shadow-2xl">

          <h3 className="text-5xl font-bold">
            10+
          </h3>

          <p className="text-gray-300 mt-2">
            Years of Experience
          </p>

        </div>

      </motion.div>

      {/* CONTENT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >

        <span className="uppercase tracking-[6px] text-gray-400 text-sm">
          Our Story
        </span>

        <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
          Delivering Trusted
          Real Estate Solutions
          For Modern Investors
        </h2>

        <div className="w-20 h-[3px] bg-black mt-8"></div>

        <p className="text-gray-600 mt-8 leading-8">
          We started with a clear vision — making real estate
          investments transparent, secure and profitable.
          Our team combines market intelligence, legal expertise
          and strategic planning to help clients make confident
          property decisions.
        </p>

        <p className="text-gray-600 mt-5 leading-8">
          Every opportunity is carefully evaluated based on
          location growth, infrastructure development and
          future investment potential.
        </p>

        {/* FEATURES */}
        <div className="mt-10 space-y-5">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12  bg-black text-white flex items-center justify-center">
              ✓
            </div>
            <span className="font-medium">
              100% Verified Property Opportunities
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12  bg-black text-white flex items-center justify-center">
              ✓
            </div>
            <span className="font-medium">
              Strategic Investment Planning
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12  bg-black text-white flex items-center justify-center">
              ✓
            </div>
            <span className="font-medium">
              Legal Verification & Due Diligence
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12  bg-black text-white flex items-center justify-center">
              ✓
            </div>
            <span className="font-medium">
              Personalized Client Consultation
            </span>
          </div>

        </div>

      </motion.div>

    </div>

  </div>
</section>
      {/* SERVICES */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">What We Do</h2>
            <p className="text-gray-500 mt-3">
              Complete real estate consulting solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="p-8 bg-white  border">
              <Building2 />
              <h3 className="text-xl font-semibold mt-4">
                Property Consulting
              </h3>
              <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                We guide you in choosing the right residential and commercial properties
                based on your budget and goals.
              </p>
            </div>

            <div className="p-8 bg-white  border">
              <TrendingUp />
              <h3 className="text-xl font-semibold mt-4">
                Investment Planning
              </h3>
              <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                Our focus is to maximize ROI through strategic property investment
                and market analysis.
              </p>
            </div>

            <div className="p-8 bg-white  border">
              <ShieldCheck />
              <h3 className="text-xl font-semibold mt-4">
                Legal Verification
              </h3>
              <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                We ensure all properties are legally verified and risk-free before
                any investment.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* VALUES */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold">Our Core Values</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="p-8 border ">
              <Users />
              <h3 className="text-xl font-semibold mt-4">Client First</h3>
              <p className="text-gray-500 mt-2 text-sm">
                We prioritize client success in every decision we make.
              </p>
            </div>

            <div className="p-8 border ">
              <Target />
              <h3 className="text-xl font-semibold mt-4">Clear Vision</h3>
              <p className="text-gray-500 mt-2 text-sm">
                We focus on long-term growth and sustainable investments.
              </p>
            </div>

            <div className="p-8 border ">
              <Award />
              <h3 className="text-xl font-semibold mt-4">Trust & Quality</h3>
              <p className="text-gray-500 mt-2 text-sm">
                Transparency and quality are at the core of our work.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <div className="grid md:grid-cols-4 gap-10">

            <div>
              <h3 className="text-4xl font-bold">500+</h3>
              <p className="text-gray-400 mt-2">Properties Managed</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">1000+</h3>
              <p className="text-gray-400 mt-2">Happy Clients</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">10+</h3>
              <p className="text-gray-400 mt-2">Years Experience</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">50+</h3>
              <p className="text-gray-400 mt-2">Projects Completed</p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}