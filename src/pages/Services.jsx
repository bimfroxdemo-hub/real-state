import { motion } from "framer-motion";
import services from "../data/services";
import { ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <div className="bg-[#f8f8f8]">

     <section className="relative min-h-[90vh] bg-black text-white flex items-center overflow-hidden">

  {/* Background Image */}
  <div className="absolute inset-0">
    <img
      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
      className="w-full h-full object-cover opacity-30"
      alt=""
    />
  </div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-6 z-10">
    <div className="max-w-3xl">
      <span className="uppercase tracking-[8px] text-gray-400">
        Our Services
      </span>

      <h1 className="text-6xl md:text-8xl font-bold mt-6 leading-none">
        Complete Real Estate
        <br />
        Solutions
      </h1>

      <p className="mt-8 text-gray-300 text-lg max-w-xl">
        From property research and investment strategy to legal
        guidance and portfolio management.
      </p>
    </div>
  </div>

  {/* Wave Bottom */}
  <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
    <svg
      viewBox="0 0 1440 180"
      className="relative block w-full h-[100px] md:h-[140px]"
      preserveAspectRatio="none"
    >
      <path
        fill="#ffffff"
        d="M0,96L80,112C160,128,320,160,480,154.7C640,149,800,107,960,96C1120,85,1280,107,1360,117.3L1440,128L1440,181L1360,181C1280,181,1120,181,960,181C800,181,640,181,480,181C320,181,160,181,80,181L0,181Z"
      />
    </svg>
  </div>

</section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="grid md:grid-cols-4 gap-8">

      {[
        ["500+", "Properties Analyzed"],
        ["15+", "Years Experience"],
        ["98%", "Client Satisfaction"],
        ["24/7", "Support Available"],
      ].map((item, i) => (
        <div
          key={i}
          className="p-10 rounded-[30px] border border-gray-200"
        >
          <h3 className="text-5xl font-bold">{item[0]}</h3>
          <p className="text-gray-500 mt-3">{item[1]}</p>
        </div>
      ))}

    </div>

  </div>
</section>
<section className="py-32">
  <div className="max-w-7xl mx-auto px-6">

    {services.map((item, index) => (
      <div
        key={item.id}
        className={`grid lg:grid-cols-2 gap-20 items-center mb-40 ${
          index % 2 ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          <img
            src={item.image}
            alt=""
            className=" h-[550px] w-full object-cover"
          />
        </div>

        <div>
          <span className="text-8xl font-bold text-gray-100">
            0{index + 1}
          </span>

          <h2 className="text-5xl font-bold mt-4">
            {item.title}
          </h2>

          <p className="text-gray-500 mt-6 leading-relaxed text-lg">
            {item.description}
          </p>

          <ul className="mt-8 space-y-4">
            <li>✓ Market Research & Analysis</li>
            <li>✓ Investment Planning</li>
            <li>✓ Risk Assessment</li>
            <li>✓ Long-Term Growth Strategy</li>
          </ul>

          <button className="mt-8 flex items-center gap-2 font-semibold">
            Learn More
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    ))}

  </div>
</section>
<section className="relative bg-black text-white py-20 overflow-hidden">

  {/* TOP WAVE */}
  <div className="absolute top-0 left-0 w-full rotate-180">
    <svg
      viewBox="0 0 1440 180"
      className="w-full h-[70px] md:h-[90px]"
      preserveAspectRatio="none"
    >
      <path
        fill="#ffffff"
        d="M0,96L80,112C160,128,320,160,480,154.7C640,149,800,107,960,96C1120,85,1280,107,1360,117.3L1440,128L1440,181L0,181Z"
      />
    </svg>
  </div>

  {/* Background Glow */}
  <div className="absolute top-20 left-10 w-52 h-52 bg-[#C9A66B]/10 rounded-full blur-[100px]" />
  <div className="absolute bottom-20 right-10 w-52 h-52 bg-[#C9A66B]/10 rounded-full blur-[100px]" />

  <div className="relative max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-14">

      <span className="uppercase tracking-[5px] text-[#C9A66B] text-xs md:text-sm">
        Our Advantages
      </span>

      <h2 className="text-4xl md:text-5xl font-bold mt-3 leading-tight">
        Why Clients
        <br />
        Choose Us
      </h2>

      <div className="w-20 h-[2px] bg-[#C9A66B] mx-auto mt-6"></div>

    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

      {[
        {
          title: "Investment Strategy",
          text: "Tailored investment opportunities backed by deep market analysis and future growth forecasting."
        },
        {
          title: "Market Intelligence",
          text: "Real-time property insights helping investors make confident decisions."
        },
        {
          title: "Property Verification",
          text: "Complete due diligence and documentation review before every transaction."
        },
        {
          title: "Legal Support",
          text: "Professional legal guidance ensuring secure and compliant property deals."
        },
        {
          title: "Portfolio Planning",
          text: "Long-term wealth creation through strategic real estate investments."
        },
        {
          title: "After Sales Service",
          text: "Dedicated support even after purchase for a seamless ownership experience."
        }
      ].map((item, i) => (
        <div
          key={i}
          className="group relative overflow-hidden rounded-[28px]
          border border-white/10
          bg-white/[0.03]
          backdrop-blur-xl
          p-7
          transition-all duration-500
          hover:-translate-y-2
          hover:border-[#C9A66B]/40"
        >

          {/* Number */}
          <div className="absolute top-5 right-6 text-5xl font-bold text-white/10">
            0{i + 1}
          </div>

          {/* Gold Line */}
          <div className="w-12 h-[3px] bg-[#C9A66B] mb-5"></div>

          <h3 className="text-xl md:text-2xl font-semibold mb-3">
            {item.title}
          </h3>

          <p className="text-gray-400 leading-7 text-sm md:text-base">
            {item.text}
          </p>

          {/* Hover Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-[#C9A66B]/5 to-transparent" />

        </div>
      ))}

    </div>

  </div>

  {/* BOTTOM WAVE */}
  <div className="absolute bottom-0 left-0 w-full">
    <svg
      viewBox="0 0 1440 180"
      className="w-full h-[70px] md:h-[90px]"
      preserveAspectRatio="none"
    >
      <path
        fill="#ffffff"
        d="M0,96L80,112C160,128,320,160,480,154.7C640,149,800,107,960,96C1120,85,1280,107,1360,117.3L1440,128L1440,181L0,181Z"
      />
    </svg>
  </div>

</section>
      {/* CTA */}
      <section className="bg-white text-black py-40">

  <div className="max-w-5xl mx-auto text-center px-6">

    <h2 className="text-6xl md:text-7xl font-bold leading-tight">
      Ready To Grow
      <br />
      Your Real Estate Portfolio?
    </h2>

    <p className="text-gray-400 mt-8 max-w-2xl mx-auto">
      Connect with our experts and discover opportunities
      tailored to your investment goals.
    </p>

    <button className="mt-10 px-10 py-5 bg-black text-white rounded-full font-semibold">
      Schedule Consultation
    </button>

  </div>

</section>

    </div>
  );
}