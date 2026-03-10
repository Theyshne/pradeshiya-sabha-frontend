import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative pt-16 min-h-[520px] flex items-center overflow-hidden">
      {/* Background Image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/home.png')",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-blue-900/40"></div>
      </div>

      {/* Fallback gradient background if no image */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 -z-10"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 w-full">
        {/* Sinhala / Tamil text above */}
        <p className="text-yellow-300 text-sm font-medium mb-3 tracking-wider opacity-90">
           பிரதேச சபை | ප්‍රාදේශීය සභා | Pradeshiya Sabha
        </p>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
          Online Complaint Box
        </h1>

        <p className="text-blue-100 text-base md:text-lg max-w-2xl mx-auto mb-2 opacity-90">
          Serving the Community of Addalaichenai with transparency, efficiency and dedication to progress.
        </p>
       {/* <p className="text-yellow-300 text-base md:text-lg font-semibold max-w-2xl mx-auto mb-10">
          Transparency, Efficiency and Dedicated Response.
        </p>*/}

        {/* Our Vision & Our Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 text-left">
            <h3 className="text-yellow-400 font-bold text-base mb-2">Our Vision</h3>
            <p className="text-white/80 text-sm leading-relaxed">“To build a clean, green, and developed community with better services and quality 
            of life through transparency, participation, and innovation.”
              To build a transparent and accountable local government that proactively addresses
              civic issues and improves the quality of life for all residents.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 text-left">
            <h3 className="text-yellow-400 font-bold text-base mb-2">Our Mission</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              “To provide efficient services, protect the environment, and promote community participation for
               a healthy and prosperous life.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
