import React from "react";

const About = () => {
  return (
    <section className="bg-white text-gray-800 py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Image */}
        <div className="relative">
          <img
            src="/images/about.png"
            alt="About RSilitech"
            className="rounded-2xl shadow-xl object-cover w-full h-[400px]"
          />
          <div className="absolute inset-0 bg-blue-600 opacity-10 rounded-2xl" />
        </div>

        {/* Right: Text */}
        <div>
          <h2 className="text-4xl font-bold text-blue-700 mb-4">
            About RSilitech
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            At <span className="font-semibold text-blue-700">RSilitech</span>,
            we specialize in crafting high-quality web solutions, plugins, and
            software that empower businesses to grow digitally. Our team
            believes in blending creativity with technology to deliver seamless
            user experiences.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            From responsive websites to innovative WordPress plugins, we’re
            committed to providing reliable, scalable, and modern digital
            products that stand out in the global market.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
