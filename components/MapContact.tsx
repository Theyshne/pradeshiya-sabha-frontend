export default function MapContact() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Map Column */}
          <div>
            <h2 className="text-xl font-bold text-blue-900 mb-1 flex items-center gap-2">
              <span>📍</span> Map Location
            </h2>
            <div className="w-10 h-1 bg-yellow-400 rounded-full mb-4"></div>
            <div className="rounded-xl overflow-hidden shadow-md h-72 bg-gray-200">
              {/* Google Maps Embed - replace src with your actual embed URL */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.5904980638!2d81.5697!3d7.9403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae4553b02b41d13%3A0xf5ca5296e35cb40e!2sAmpara%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h2 className="text-xl font-bold text-blue-900 mb-1 flex items-center gap-2">
              <span>📞</span> Contact Us
            </h2>
            <div className="w-10 h-1 bg-yellow-400 rounded-full mb-4"></div>

            <div className="flex flex-col gap-4">
              {/* Phone */}
              <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-lg flex-shrink-0">
                  📞
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Call Us</p>
                  <p className="text-blue-900 font-bold text-sm">+94 75 370 9118</p>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-lg flex-shrink-0">
                  ✉️
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Email Us</p>
                  <p className="text-blue-900 font-bold text-sm">abc123@gmail.com</p>
                </div>
              </div>

              {/* Address */}
              <div className="bg-white rounded-xl p-4 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-lg flex-shrink-0">
                  📍
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Address</p>
                  <p className="text-blue-900 font-bold text-sm leading-relaxed">
                    Kolaichenai Pradeshiya Sabha, Jailabham Road,
                    <br />
                    Ampara (DSD 43), Eastern Province, Sri Lanka
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
