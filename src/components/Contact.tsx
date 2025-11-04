export default function Contact() {
    return (
      <section
        id="contact"
        className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 py-20 px-6 md:px-16 text-center text-white"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Let’s Work Together</h2>
          <p className="text-lg text-blue-100 mb-12 max-w-2xl mx-auto">
            Have a project in mind? Whether it’s a website, WordPress plugin, or a
            complete digital solution — we’d love to hear from you.
          </p>
  
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <input
              type="text"
              placeholder="Your Name"
              className="rounded-lg p-4 w-full bg-white/10 border border-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="rounded-lg p-4 w-full bg-white/10 border border-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <textarea
              placeholder="Your Message"
              className="md:col-span-2 rounded-lg p-4 w-full h-32 bg-white/10 border border-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            ></textarea>
            <div className="md:col-span-2 text-center">
              <button
                type="submit"
                className="bg-white text-blue-800 font-semibold py-3 px-8 rounded-full hover:bg-blue-100 transition-all duration-300"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }
  