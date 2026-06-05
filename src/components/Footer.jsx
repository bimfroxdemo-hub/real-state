import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-3 gap-12">

          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold">
              RealEstate Consulting
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Smart real estate consulting for modern investors.
              We help you find the right property with trust and clarity.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <ArrowUpRight size={16} />
                Home
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <ArrowUpRight size={16} />
                About
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <ArrowUpRight size={16} />
                Services
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <ArrowUpRight size={16} />
                Projects
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <ArrowUpRight size={16} />
                Contact
              </li>

            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Contact Info
            </h3>

            <div className="space-y-4 text-gray-400">

              <div className="flex items-center gap-3">
                <Mail size={18} />
                info@realestate.com
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                +91 98765 43210
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                India, Gujarat
              </div>

            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} RealEstate Consulting. All rights reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Built with trust & modern design
          </p>

        </div>

      </div>
    </footer>
  );
}