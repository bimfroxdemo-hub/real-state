import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-[#F8F5F0] min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#4f4d4c] font-medium">
            Get In Touch
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-3">
            Let's Start a Conversation
          </h1>

          <p className="max-w-2xl mx-auto mt-5 text-gray-600">
            Have a project in mind or need assistance? Fill out the form and
            our team will get back to you shortly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div className="bg-white  p-10 shadow-sm">

            <h2 className="text-3xl font-bold mb-8">
              Contact Information
            </h2>

            <div className="space-y-8">

              <div className="flex gap-5">
                <div className="w-14 h-14  bg-[#EFE5D8] flex items-center justify-center">
                  <Phone size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <p className="text-gray-600">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-14 h-14  bg-[#EFE5D8] flex items-center justify-center">
                  <Mail size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <p className="text-gray-600">
                    info@yourcompany.com
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-14 h-14  bg-[#EFE5D8] flex items-center justify-center">
                  <MapPin size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">Address</h3>
                  <p className="text-gray-600">
                    Ahmedabad, Gujarat, India
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-14 h-14  bg-[#EFE5D8] flex items-center justify-center">
                  <Clock size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Working Hours
                  </h3>
                  <p className="text-gray-600">
                    Mon - Sat : 9:00 AM - 7:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="mt-10 overflow-hidden ">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=Ahmedabad&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                className="border-0"
              />
            </div>
          </div>

          {/* Form */}
          <div className="bg-white  p-10 shadow-sm">

            <h2 className="text-3xl font-bold mb-8">
              Send Message
            </h2>

            <form className="space-y-5">

              <div className="grid md:grid-cols-2 gap-5">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-gray-200 p-4 outline-none focus:border-[#504f4d]"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border border-gray-200 p-4 outline-none focus:border-[#3b3936]"
                />

              </div>

              <input
                type="text"
                placeholder="Subject"
                className="w-full border border-gray-200  p-4 outline-none focus:border-[#4b4845]"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full border border-gray-200  p-4 outline-none resize-none focus:border-[#524f4d]"
              />

              <button
                type="submit"
                className="bg-black hover:bg-[#6a6765] transition-all duration-300 text-white px-10 py-4  font-medium"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}