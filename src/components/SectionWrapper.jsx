import React from "react";
import { ArrowRight } from "lucide-react";

const investmentApproaches = [
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/download-3-8.svg",
    iconClasses: "top-1 left-[7px] w-11 h-[41px]",
    title: "Early-Stage Tokens",
    description:
      "Asymmetric risk-reward opportunities in high-potential assets with significant growth potential.",
    image: "https://c.animaapp.com/mhgpc4q84lKip1/img/image-2.png",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/download-3-1.svg",
    iconClasses: "top-3.5 left-3.5 w-[30px] h-[31px]",
    title: "Pre-TGE & Private Sales",
    description:
      "Strategic entry into groundbreaking AI, FinTech, and Web3 startups before public market access.",
    image: "https://c.animaapp.com/mhgpc4q84lKip1/img/image-1.png",
  },
];

export const SectionWrapper = () => {
  return (
    <section className="flex flex-col w-full items-center gap-12 sm:gap-16 lg:gap-[92px] py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="relative w-full max-w-[90%] sm:max-w-[540px] translate-y-[-1rem] animate-fade-in opacity-0 text-center lg:text-left">
        <h2 className="w-full bg-[linear-gradient(90deg,rgba(165,122,3,1)_0%,rgba(239,179,15,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-['Poppins'] font-normal text-transparent text-3xl sm:text-4xl lg:text-5xl tracking-[0] leading-tight sm:leading-[57.6px]">
          Investment Approach
        </h2>
      </header>

      {/* Investment Approaches */}
      <div className="flex flex-col items-center gap-12 sm:gap-16 lg:gap-[92px] w-full">
        {investmentApproaches.map((approach, index) => (
          <article
            key={index}
            className="flex flex-col lg:flex-row items-center lg:items-center justify-between w-full gap-6 sm:gap-8 translate-y-[-1rem] animate-fade-in opacity-0"
            style={{ "--animation-delay": `${(index + 1) * 200}ms` }}
          >
            {/* Text Content */}
            <div className="inline-flex items-start gap-5 sm:gap-[22px] flex-col justify-center flex-1 w-full lg:min-w-[320px] order-2 lg:order-1">
              {/* Icon & Title */}
              <div className="inline-flex flex-col items-start justify-center gap-4 sm:gap-5 w-full">
                <div className="relative w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] lg:w-[58px] lg:h-[58px] rounded-[100px] overflow-hidden border-b border-solid border-[#ca9352] flex-shrink-0">
                  <img
                    className={`absolute ${approach.iconClasses}`}
                    alt={`${approach.title} icon`}
                    src={approach.icon}
                  />
                </div>

                <h3 className="w-full max-w-full sm:max-w-[338px] text-[22px] sm:text-[26px] lg:text-[28px] leading-tight sm:leading-[33.6px] font-['Poppins'] font-medium text-[#ffffff] tracking-[0]">
                  {approach.title}
                </h3>
              </div>

              {/* Description */}
              <p className="w-full max-w-full sm:max-w-[526px] font-['Poppins'] font-normal text-[#ffffff] text-base sm:text-lg lg:text-xl tracking-[0] leading-relaxed sm:leading-[normal]">
                {approach.description}
              </p>

              {/* Button */}
              <button className="h-auto flex-col items-start gap-2.5 p-[5px] rounded-[30px] sm:rounded-[40px] bg-[linear-gradient(90deg,rgba(165,122,3,1)_0%,rgba(153,153,153,0)_100%)] hover:bg-[linear-gradient(90deg,rgba(165,122,3,1)_0%,rgba(153,153,153,0)_100%)] transition-transform hover:scale-105 cursor-pointer border-0 w-full sm:w-auto">
                <div className="justify-center gap-3 sm:gap-5 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#a57a03] rounded-3xl inline-flex items-center w-full sm:w-auto">
                  <span className="font-['Poppins'] font-normal text-[#ffffff] text-base sm:text-lg lg:text-xl text-center tracking-[0] leading-[normal]">
                    Read More
                  </span>
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                </div>
              </button>
            </div>

            {/* Image */}
            <div className="w-full sm:max-w-[600px] lg:max-w-[509px] h-[250px] sm:h-[300px] lg:h-[337.28px] rounded-[20px] sm:rounded-[30px] bg-[linear-gradient(180deg,rgba(165,122,3,1)_0%,rgba(15,29,0,1)_100%)] border-0 overflow-hidden transition-transform hover:scale-[1.02] order-1 lg:order-2">
              <div className="p-0 relative w-full h-full">
                <img
                  className="absolute top-2 sm:top-2.5 left-2 w-[calc(100%-16px)] h-[calc(100%-16px)] sm:h-[calc(100%-20px)] rounded-[16px] sm:rounded-[18.69px] object-cover"
                  alt={`${approach.title} illustration`}
                  src={approach.image}
                />
                <div className="absolute bottom-2 sm:bottom-2.5 left-2 w-[calc(100%-16px)] h-[60%] sm:h-[70%] bg-gradient-to-t from-[#a57a03]/80 via-[#a57a03]/40 to-transparent rounded-[16px] sm:rounded-[18.69px] pointer-events-none"></div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default SectionWrapper;
