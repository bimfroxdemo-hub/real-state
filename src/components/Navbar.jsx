import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 lg:h-24 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 lg:w-12 lg:h-12  bg-black text-white flex items-center justify-center font-bold text-lg lg:text-xl">
              R
            </div>

            <div>
              <h2 className="text-lg lg:text-xl font-bold text-gray-900">
                Real Estate
              </h2>

              <p className="text-[10px] lg:text-xs uppercase tracking-[3px] text-gray-500">
                Consulting
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-10">
            <Link to="/" className="text-gray-700 hover:text-black font-medium">
              Home
            </Link>

            <Link
              to="/about"
              className="text-gray-700 hover:text-black font-medium"
            >
              About
            </Link>

            <Link
              to="/services"
              className="text-gray-700 hover:text-black font-medium"
            >
              Services
            </Link>

            <Link
              to="/projects"
              className="text-gray-700 hover:text-black font-medium"
            >
              Projects
            </Link>

            <Link
              to="/contact"
              className="text-gray-700 hover:text-black font-medium"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="text-gray-700 font-medium">
              +91 98765 43210
            </button>

            <button className="bg-black text-white px-6 py-3  font-medium hover:scale-105 transition">
              Get Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="border-t bg-white px-6 py-6">

          <nav className="flex flex-col gap-5">

            <Link to="/" onClick={() => setOpen(false)}>
              Home
            </Link>

            <Link to="/about" onClick={() => setOpen(false)}>
              About
            </Link>

            <Link to="/services" onClick={() => setOpen(false)}>
              Services
            </Link>

            <Link to="/projects" onClick={() => setOpen(false)}>
              Projects
            </Link>

            <Link to="/contact" onClick={() => setOpen(false)}>
              Contact
            </Link>

          </nav>

          <div className="mt-6 pt-6 border-t">
            <p className="font-medium mb-4">
              +91 98765 43210
            </p>

            <button className="w-full bg-black text-white py-3 ">
              Get Consultation
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}