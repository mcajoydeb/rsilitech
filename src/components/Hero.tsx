export default function Hero() {
    return (
      <section
        className="relative min-h-screen bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage: "url('/images/hero.png')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
  
        {/* Hero text content */}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Empowering <span className="text-blue-400">Innovation</span> Through
            Web Solutions
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 mb-10">
            Building modern, scalable, and intelligent websites, software, and
            WordPress plugins — designed to elevate your digital presence.
          </p>
  
          <div className="flex justify-center gap-6">
            <a
              href="#services"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full shadow-md transition-all duration-300"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="border border-white py-3 px-6 rounded-full hover:bg-white hover:text-blue-700 font-semibold transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    );
  }
  