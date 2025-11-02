import { HeroSection } from "../components/HeroSecction.jsx";
import CallToActionSection from "../components/CallToActionSection.jsx";
import { InfoSection } from "../components/InfoSection.jsx";
import { TeamSection } from "../components/TeamSection.jsx";
import { MainContentSection } from "../components/MainContentSection.jsx";
import { SectionWrapper } from "../components/SectionWrapper.jsx";
import { NavigationSection } from "../components/NavigationSection.jsx";
import { ContentWrapperSection } from "../components/ContentWrapperSection.jsx";
import { FeatureHighlightSection } from "../components/FeatueHightSSection.jsx";
import { TestimonialsSection } from "../components/TestimonialsSection.jsx";
import { PricingSection } from "../components/PricingSection.jsx";
import { FooterSection } from "../components/FooterSection.jsx";

import { useEffect, useState, useRef } from "react";

const navigationItems = [
  { label: "Home", active: true, id: "home" },
  { label: "Vision", active: false, id: "vision" },
  { label: "Investment", active: false, id: "investment" },
  { label: "Team", active: false, id: "team" },
  { label: "Structure", active: false, id: "structure" },
  { label: "Technology", active: false, id: "technology" },
];

const decorativeVectors = [
  {
    top: "top-[70%]",
    height: "h-[5.04%]",
    src: "https://c.animaapp.com/mhgpc4q84lKip1/img/vector.svg",
  },
  {
    top: "top-[58.53%]",
    height: "h-[4.43%]",
    src: "https://c.animaapp.com/mhgpc4q84lKip1/img/vector-2.svg",
  },
  {
    top: "top-[73.83%]",
    height: "h-[5.04%]",
    src: "https://c.animaapp.com/mhgpc4q84lKip1/img/vector.svg",
  },
  {
    top: "top-[23.13%]",
    height: "h-[5.04%]",
    src: "https://c.animaapp.com/mhgpc4q84lKip1/img/vector.svg",
  },
  {
    top: "top-[14.88%]",
    height: "h-[5.04%]",
    src: "https://c.animaapp.com/mhgpc4q84lKip1/img/vector.svg",
  },
];

export const SovfundWebsite = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [headerHeight, setHeaderHeight] = useState(0);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navigationItems.map((item) => item.id);
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update header height whenever it changes
  useEffect(() => {
    const updateHeaderHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight);

    // Use ResizeObserver to detect header size changes
    const resizeObserver = new ResizeObserver(updateHeaderHeight);
    if (headerRef.current) {
      resizeObserver.observe(headerRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateHeaderHeight);
      resizeObserver.disconnect();
    };
  }, [isScrolled]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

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
    setIsMobileMenuOpen(false);
  };

  // Scroll to top (home)
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="bg-[#0f1d00] overflow-hidden w-full min-w-[320px] relative">
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 w-full z-[100] pt-3 md:pt-5 transition-all duration-500 ${
          isScrolled
            ? "backdrop-blur-md bg-[#0f1d00]/50 border-b border-[#ffffff1a]"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex flex-col items-center gap-3 md:gap-5 px-4 md:px-6">
          <nav className="flex items-center justify-between w-full max-w-7xl">
            {/* Logo - Clickable to scroll to top */}
            <button
              onClick={scrollToTop}
              className="cursor-pointer border-0 bg-transparent p-0"
              aria-label="Go to top"
            >
              <img
                className="w-[120px] md:w-[150px] lg:w-[180px] h-auto hover:opacity-80 transition-opacity"
                alt="Sovfund Logo"
                src="https://c.animaapp.com/mhgpc4q84lKip1/img/2-2-1.png"
              />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-16">
              <ul className="flex items-center gap-10">
                {navigationItems.map((item, index) => (
                  <li key={`nav-${index}`}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={`font-['Poppins'] font-normal text-base leading-6 whitespace-nowrap transition-colors hover:text-[#a57a03] cursor-pointer border-0 bg-transparent ${
                        activeSection === item.id
                          ? "text-[#a57a03]"
                          : "text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Desktop Right Side (Login + Button) */}
              <div className="flex items-center gap-10">
                <a
                  href="#"
                  className="font-['Poppins'] font-normal text-white text-base transition-colors hover:text-[#a57a03]"
                >
                  Login
                </a>

                <div className="flex items-center gap-2.5 p-[5px] rounded-[40px] bg-gradient-to-r from-[#a57a03] to-[#99999900]">
                  <button className="flex items-center gap-3 px-5 py-2.5 bg-[#a57a03] rounded-3xl hover:bg-[#8a6602] transition-colors cursor-pointer border-0">
                    <span className="font-['Poppins'] text-white text-lg">
                      Contact Us
                    </span>
                    <img
                      className="w-[21px] h-5"
                      alt="Arrow"
                      src="https://c.animaapp.com/mhgpc4q84lKip1/img/vector-1.svg"
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center z-[110]"
              aria-label="Toggle menu"
            >
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </nav>

          {/* Gradient Border - Desktop only */}
          <div className="hidden lg:block w-full max-w-7xl h-px bg-gradient-to-r from-[#efb30f24] to-[#89670824]" />
        </div>

        {/* Mobile Menu - Position dynamically based on header height */}
        <div
          className={`lg:hidden fixed inset-0 bg-[#0f1d00]/98 backdrop-blur-lg transition-all duration-300 ${
            isMobileMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          style={{ top: `${headerHeight}px` }}
        >
          <div className="flex flex-col h-full overflow-y-auto px-6 py-8">
            {/* Mobile Navigation Items */}
            <ul className="flex flex-col gap-6 mb-8">
              {navigationItems.map((item, index) => (
                <li key={`mobile-nav-${index}`}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`font-['Poppins'] font-normal text-xl leading-6 block py-2 transition-colors hover:text-[#a57a03] w-full text-left border-0 bg-transparent ${
                      activeSection === item.id
                        ? "text-[#a57a03]"
                        : "text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Mobile Login & Contact */}
            <div className="flex flex-col gap-4 mt-auto pb-8">
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-['Poppins'] font-normal text-white text-lg py-3 text-center border border-white/20 rounded-lg transition-colors hover:text-[#a57a03] hover:border-[#a57a03]"
              >
                Login
              </a>

              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-3 px-6 py-3 bg-[#a57a03] rounded-lg hover:bg-[#8a6602] transition-colors border-0"
              >
                <span className="font-['Poppins'] text-white text-lg">
                  Contact Us
                </span>
                <img
                  className="w-[21px] h-5"
                  alt="Arrow"
                  src="https://c.animaapp.com/mhgpc4q84lKip1/img/vector-1.svg"
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      <img
        className="absolute top-[-30rem] right-[-33rem] w-[1392px] h-[1299px] opacity-0 animate-fade-in [--animation-delay:200ms]"
        alt="Frame"
        src="https://c.animaapp.com/mhgpc4q84lKip1/img/frame-2147225044.svg"
      />

      <div id="home" className="mt-28">
        <HeroSection />
      </div>

      <div id="vision" className="lg:mt-[10rem] md:mt-[10rem] sm:mt-0">
        <CallToActionSection />
      </div>

      <div id="investment">
        <InfoSection />
      </div>

      <div id="team">
        <TeamSection />
      </div>

      <MainContentSection />

      <SectionWrapper />

      <NavigationSection />

      <div id="structure">
        <FeatureHighlightSection />
      </div>

      <ContentWrapperSection />

      <TestimonialsSection />

      <div id="technology">
        <PricingSection />
      </div>

      <FooterSection />
    </div>
  );
};

export default SovfundWebsite;
