interface StepProps {
  step: number;
  icon: string;
  title: string;
  description: string;
}

function Step({ step, icon, title, description }: StepProps) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Icon Circle */}
      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-3xl mb-4 shadow-md">
        {icon}
      </div>
      {/* Step number badge */}
      <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full mb-2">
        Step {step}
      </span>
      <h3 className="font-bold text-blue-900 text-base mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{description}</p>
    </div>
  );
}

export default function HowItWorks() {
  const steps = [
    {
      icon: "👤",
      title: "Create Account",
      description:
        "Register with your name, address, and contact details to create your citizen account in just a few minutes.",
    },
    {
      icon: "📝",
      title: "Create Profile",
      description:
        "Complete your profile with your local area details so we can route your complaints to the right department.",
    },
    {
      icon: "📌",
      title: "Submit & Track Complaints",
      description:
        "Submit your civic complaint with location and photos. Track the resolution status in real-time until it's resolved.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-blue-900 mb-2">How It Works</h2>
          <div className="w-12 h-1 bg-yellow-400 mx-auto mb-4 rounded-full"></div>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Your three-step path to getting civic issues addressed quickly and professionally.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          {/* Connector line (desktop only) */}
          <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-0.5 bg-blue-100 z-0"></div>
          {steps.map((step, index) => (
            <Step key={step.title} step={index + 1} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
