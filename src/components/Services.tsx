type Service = {
    title: string;
    description: string;
    icon: string; // Tailwind emoji for now (you can swap with lucide-react or heroicons later)
  };
  
  const services: Service[] = [
    {
      title: "Web Development",
      description:
        "We create responsive, high-performance websites using modern frameworks like React, Vue, and Next.js.",
      icon: "💻",
    },
    {
      title: "WordPress Plugin Development",
      description:
        "Custom plugin development to add advanced features and automate your WordPress site efficiently.",
      icon: "🔌",
    },
    {
      title: "Software Solutions",
      description:
        "End-to-end software systems designed to streamline your business operations and improve productivity.",
      icon: "⚙️",
    },
    {
      title: "AI & Automation Tools",
      description:
        "Integrate intelligent systems and automation to boost efficiency and decision-making.",
      icon: "🤖",
    },
  ];
  
  export default function Services() {
    return (
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
            Our Services
          </h2>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl shadow-md p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  