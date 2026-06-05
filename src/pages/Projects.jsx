import { useState } from "react";
import { motion } from "framer-motion";
import projects from "../data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  return (
    <div className="bg-[#F5F5F5] overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[95vh] flex items-center bg-black">

        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000"
            alt=""
            className="w-full h-full object-cover opacity-40 grayscale"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <p className="uppercase tracking-[6px] text-gray-400 mb-5">
              Premium Construction
            </p>

            <h1 className="text-6xl md:text-8xl font-serif text-white leading-none">
              We Build
              <br />
              <span className="text-gray-300">
                Spaces That Last
              </span>
            </h1>

            <p className="text-gray-400 text-lg mt-8 max-w-xl">
              Premium construction and architecture services
              with precision, passion and a promise of quality.
            </p>

            <button className="mt-10 bg-white text-black px-8 py-4  font-medium hover:bg-gray-200 duration-300">
              View Projects
            </button>
          </motion.div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg
            viewBox="0 0 1440 200"
            className="w-full h-[140px]"
            preserveAspectRatio="none"
          >
            <path
              fill="#F5F5F5"
              d="M0,96
              C240,180 480,0 720,64
              C960,128 1200,220 1440,96
              L1440,200
              L0,200 Z"
            />
          </svg>
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section className="max-w-7xl mx-auto py-32 px-6">

        <div className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-gray-500">
            Collection
          </p>

          <h2 className="text-6xl font-serif text-black mt-3">
            Our Latest Work
          </h2>
        </div>

        <div className="grid lg:grid-cols-[380px_1fr] gap-16">

          {/* LEFT PROJECT LIST */}
          <div className="border-r border-gray-300 pr-8">

            {projects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`cursor-pointer py-6 border-b border-gray-200 transition-all duration-300
          ${selectedProject.id === project.id
                    ? "opacity-100"
                    : "opacity-50 hover:opacity-100"
                  }`}
              >
                <div className="flex items-center justify-between">

                  <div>
                    <h3 className="text-2xl font-serif">
                      {project.title}
                    </h3>

                    <p className="text-gray-500 mt-2">
                      {project.location}
                    </p>
                  </div>

                  <span className="text-4xl text-gray-300">
                    0{index + 1}
                  </span>

                </div>
              </div>
            ))}

          </div>

          {/* RIGHT DETAIL */}
          <motion.div
            key={selectedProject.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <img
              src={selectedProject.image}
              alt=""
              className="w-full h-[600px] object-cover"
            />

            <div className="mt-10">

              <p className="uppercase tracking-[5px] text-gray-500">
                Featured Project
              </p>

              <h3 className="text-5xl font-serif mt-4">
                {selectedProject.title}
              </h3>

              <p className="text-gray-500 mt-3 text-lg">
                {selectedProject.location}
              </p>

              <p className="mt-8 text-gray-600 leading-8">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">

                <div>
                  <p className="text-gray-400 text-sm">
                    Area
                  </p>
                <h4>{selectedProject.area}</h4>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Price
                  </p>
                 <h4>{selectedProject.price}</h4>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Status
                  </p>
                 <h4>{selectedProject.status}</h4>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Type
                  </p>
                  <h4>{selectedProject.type}</h4>
                </div>

              </div>

              <button className="mt-12 bg-black text-white px-10 py-4 hover:bg-gray-800 duration-300">
                View Full Project
              </button>

            </div>

          </motion.div>

        </div>

      </section>
     {/* ================= EXPERIENCE ================= */}
<section className="relative bg-black text-white">

  {/* TOP WAVE */}
  <div className="absolute top-0 left-0 w-full overflow-hidden leading-none ">
    <svg
      className="relative block w-full h-[120px]"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        fill="#ffffff"
        d="M0,160L80,149.3C160,139,320,117,480,128C640,139,800,181,960,192C1120,203,1280,181,1360,170.7L1440,160L1440,0L0,0Z"
      />
    </svg>
  </div>

  {/* CONTENT */}
  <div className="relative z-10 max-w-7xl mx-auto px-6 py-36">

    <div className="grid md:grid-cols-2 gap-16 items-center">

      <div>
        <p className="uppercase tracking-[6px] text-gray-400">
          Built On Trust
        </p>

        <h2 className="text-5xl md:text-6xl font-serif mt-4 leading-tight">
          Experience That
          <br />
          Builds Confidence
        </h2>

        <p className="text-gray-400 mt-6">
          For over 15 years we have delivered premium
          residential and commercial projects with
          unmatched craftsmanship.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">

        <div className="border border-white/10 p-8 backdrop-blur-sm">
          <h3 className="text-5xl font-bold">15+</h3>
          <p className="mt-2 text-gray-400">
            Years Experience
          </p>
        </div>

        <div className="border border-white/10 p-8 backdrop-blur-sm">
          <h3 className="text-5xl font-bold">200+</h3>
          <p className="mt-2 text-gray-400">
            Projects Completed
          </p>
        </div>

        <div className="border border-white/10 p-8 backdrop-blur-sm">
          <h3 className="text-5xl font-bold">98%</h3>
          <p className="mt-2 text-gray-400">
            Client Satisfaction
          </p>
        </div>

        <div className="border border-white/10 p-8 backdrop-blur-sm">
          <h3 className="text-5xl font-bold">5★</h3>
          <p className="mt-2 text-gray-400">
            Quality Rating
          </p>
        </div>

      </div>
    </div>
  </div>

  {/* BOTTOM WAVE */}
  <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
    <svg
      className="relative block w-full h-[120px]"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        fill="#ffffff"
        d="M0,160L80,149.3C160,139,320,117,480,128C640,139,800,181,960,192C1120,203,1280,181,1360,170.7L1440,160L1440,320L0,320Z"
      />
    </svg>
  </div>

</section>
      {/* ================= ALL PROJECTS ================= */}
      <section className="max-w-7xl mx-auto py-32 px-6">

        <div className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-gray-500">
            Collection
          </p>

          <h2 className="text-6xl font-serif text-black mt-3">
            Our Latest Work
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">

          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative overflow-hidden ">

                <img
                  src={project.image}
                  alt=""
                  className="h-[420px] w-full object-cover group-hover:scale-110 duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                <div className="absolute bottom-0 p-8 text-white">
                  <h3 className="text-2xl font-semibold">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-gray-300">
                    {project.location}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-36 bg-white text-center">

        <p className="uppercase tracking-[6px] text-gray-500">
          Get Started
        </p>

        <h2 className="text-5xl md:text-7xl font-serif text-black mt-4">
          Let's Build Something
          <br />
          Extraordinary
        </h2>

        <button className="mt-10 bg-black text-white px-10 py-5  hover:bg-gray-800 duration-300">
          Contact Us
        </button>

      </section>

    </div>
  );
}