import React from "react";

const navigationLinks = [
  {
    title: "About",
    items: [
      { label: "Vision", id: "vision" },
      { label: "Investment", id: "investment" },
      { label: "Team", id: "team" },
    ],
  },
  {
    title: "Structure",
    items: [
      { label: "Technology", id: "technology" },
      { label: "Privacy Policy", id: "privacy" },
      { label: "Contacts", id: "contacts" },
    ],
  },
];

const contactInfo = {
  title: "Contact Us",
  phone: "+1 (999) 888-77-66",
  email: "hello@ipsum.com",
};

const locations = [
  {
    name: "Panama",
    description: "Strategic Gateway to Latin America",
  },
  {
    name: "Abu Dhabi",
    description: "Middle East Financial Hub",
  },
];

export const FooterSection = () => {
  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100; // Offset for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full bg-gradient-to-br from-[#0a0f06] via-[#0e1509] to-[#121a0d] text-white px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-12 sm:py-14 lg:py-20 font-poppins relative overflow-hidden">
      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-10 sm:gap-12 lg:gap-16">
        {/* Logo - Clickable to scroll to top */}
        <div className="transform hover:scale-105 transition-transform duration-300">
          <button
            onClick={scrollToTop}
            className="cursor-pointer border-0 bg-transparent p-0"
            aria-label="Go to top"
          >
            <img
              src="https://c.animaapp.com/mhgpc4q84lKip1/img/2-2.png"
              alt="Sovfund Logo"
              className="w-40 sm:w-58 lg:w-56 object-contain drop-shadow-2xl hover:opacity-90 transition-opacity"
            />
          </button>
        </div>

        {/* Footer Main Content */}
        <div className="flex flex-col gap-10 sm:gap-12">
          {/* About & Structure Row */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
            {navigationLinks.map((section, index) => (
              <div key={index} className="group">
                <h3 className="font-semibold text-lg sm:text-xl mb-4 sm:mb-5 text-yellow-400/90 tracking-wide">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li key={i}>
                      <button
                        onClick={() => scrollToSection(item.id)}
                        className="text-gray-300 hover:text-yellow-400 transition-all duration-300 text-sm sm:text-base inline-block hover:translate-x-1 hover:drop-shadow-lg cursor-pointer border-0 bg-transparent text-left p-0"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact Info & Locations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12">
            {/* Contact Info */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 sm:p-7 border border-white/10 hover:border-yellow-400/30 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/10">
              <h3 className="font-semibold text-lg sm:text-xl mb-4 sm:mb-5 text-yellow-400/90 tracking-wide">
                {contactInfo.title}
              </h3>
              <div className="space-y-3">
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-3 hover:text-yellow-400 transition-all duration-300 text-sm sm:text-base group"
                >
                  <span className="text-yellow-400/70 group-hover:text-yellow-400">
                    📞
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    {contactInfo.phone}
                  </span>
                </a>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 hover:text-yellow-400 transition-all duration-300 text-sm sm:text-base group"
                >
                  <span className="text-yellow-400/70 group-hover:text-yellow-400">
                    ✉️
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    {contactInfo.email}
                  </span>
                </a>
              </div>
            </div>

            {/* Locations */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 sm:p-7 border border-white/10 hover:border-yellow-400/30 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/10">
              <h3 className="font-semibold text-lg sm:text-xl mb-4 sm:mb-5 text-yellow-400/90 tracking-wide">
                Our Locations
              </h3>
              <div className="space-y-5">
                {locations.map((loc, i) => (
                  <div key={i} className="group">
                    <p className="text-white text-base sm:text-lg font-semibold mb-1 group-hover:text-yellow-400 transition-colors flex items-center gap-2">
                      <span className="text-yellow-400/70">📍</span>
                      {loc.name}
                    </p>
                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed pl-6">
                      {loc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-gray-400">
          <p>© 2025 Sovfund. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-yellow-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-yellow-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
