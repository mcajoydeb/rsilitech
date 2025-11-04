export default function Footer() {
    return (
      <footer className="bg-blue-900 text-gray-200 py-12 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {/* Logo & About */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">RSilitech</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              We build modern websites, WordPress plugins, and digital solutions
              with passion and precision.  
              <br />
              Innovating for a better digital experience — one project at a time.
            </p>
          </div>
  
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#hero" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About</a></li>
              <li><a href="#services" className="hover:text-white transition">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
  
          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Email: <a href="mailto:info@rsilitech.com" className="hover:text-white">info@rsilitech.com</a></li>
              <li>Phone: +91 98765 43210</li>
              <li>Location: Kolkata, India</li>
            </ul>
          </div>
        </div>
  
        {/* Bottom Line */}
        <div className="border-t border-blue-800 mt-10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} RSilitech. All rights reserved.
        </div>
      </footer>
    );
  }
  