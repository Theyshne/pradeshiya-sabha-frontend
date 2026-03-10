interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
}

function ServiceCard({ image, title, description }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
      {/* Image area */}
      <div className="h-44 overflow-hidden relative bg-gray-200">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-blue-900 text-base mb-2">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const services = [
    {
      image: "/garbage.png",
      title: "Waste Management Issues",
      description:
        "The Pradesha Sabha manages daily waste collection and proper disposal. It encourages residents to keep their surroundings clean and supports recycling for a healthier community.",
    },
    {
      image: "/streetlight.png",
      title: "Street Light Issues",
      description:
        "The Pradesha Sabha repairs and maintains street lights that are not working. This service ensures roads remain bright and safe for pedestrians and vehicles during the night.",
    },
    {
      image: "/drianage.png",
      title: "Drainage Issues",
      description:
        "Report blocked or damaged drainage systems causing flooding or sanitation hazards. Prompt action taken to restore proper drainage and prevent community damage.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-blue-900 mb-3">Our Services</h2>
          

{/* Yellow underline */}
<div className="w-12 h-1 bg-yellow-400 mx-auto mb-4 rounded-full"></div>

<p className="text-gray-500 max-w-xl mx-auto text-sm"></p>
          <p className="text-gray-500 max-w-xl mx-auto text-sm">
            We are dedicated to maintaining the highest standards of civic management and
            infrastructure for our citizens.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
