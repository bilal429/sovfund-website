import React from "react";
import { ArrowRight } from "lucide-react";

const featureCards = [
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/download-3-5.svg",
    iconClasses: "top-3.5 left-4 w-[33px] h-[31px]",
    description: "Anchored in ADGM, Abu Dhabi's world-class financial center.",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/download-3-7.svg",
    iconClasses: "top-1 left-3.5 w-9 h-[41px]",
    description: "Regulatory, strategic partnerships, governance frameworks.",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/frame-30-1.svg",
    iconClasses: "",
    description:
      "Designed exclusively for professional and institutional investors.",
  },
];

export const CallToActionSection = () => {
  return (
    <section
      className="relative flex flex-col w-full max-w-[95%] sm:max-w-[90%] lg:max-w-[1272px] mx-auto items-start 
      px-4 sm:px-6 lg:px-0 py-6 sm:py-[21px] rounded-[20px] sm:rounded-[27px] 
      backdrop-blur-[25px] backdrop-brightness-[100%] 
      bg-[linear-gradient(135deg,rgba(0,0,0,0.2)_0%,rgba(196,196,196,0.03)_100%)] 
      overflow-hidden"
    >
      {/* Background Image */}
      <img
        src="https://c.animaapp.com/mhgpc4q84lKip1/img/vector.svg"
        alt="background pattern"
        className="absolute inset-0 w-full h-full object-cover opacity-40 -z-10"
      />

      {/* Header */}
      <header className="flex self-stretch w-full flex-col items-center justify-center gap-3 sm:gap-4 px-4 py-4 sm:py-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <h2 className="w-full max-w-[90%] sm:max-w-[567px] bg-gradient-to-r from-[#A57A03] to-[#FFBB00] bg-clip-text text-transparent font-['Poppins'] font-normal text-3xl sm:text-4xl lg:text-5xl text-center leading-tight sm:leading-[48px] pt-4 sm:pt-6 lg:pt-8">
          Who We Are
        </h2>

        <p className="w-full max-w-[90%] sm:max-w-[641px] font-['Poppins'] font-medium text-white text-base sm:text-lg lg:text-xl text-center leading-relaxed sm:leading-[30px] pb-4 sm:pb-6">
          Not Just a Fund. A Bridge. A Partner. A Legacy
        </p>
      </header>

      {/* Features */}
      <div className="flex items-end justify-center px-4 sm:px-6 md:px-8 lg:px-10 xl:pl-16 py-4 sm:py-6 lg:py-0 w-full rounded-[20px] sm:rounded-[27px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms] lg:pt-8 lg:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-[30px] w-full max-w-[1200px]">
          {featureCards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col items-start gap-5 sm:gap-6 lg:gap-[25px] justify-center bg-transparent border-0 shadow-none translate-y-[-1rem] animate-fade-in opacity-0 p-4 sm:p-0"
              style={{ "--animation-delay": `${600 + index * 200}ms` }}
            >
              <div className="flex flex-col items-start gap-5 sm:gap-6 lg:gap-[25px] p-0 w-full">
                {/* Icon */}
                <div className="inline-flex flex-col items-start justify-center gap-5">
                  {card.iconClasses ? (
                    <div className="relative w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] lg:w-[58px] lg:h-[58px] rounded-full overflow-hidden border-b border-[#ca9352] flex-shrink-0">
                      <img
                        className={`absolute ${card.iconClasses}`}
                        alt="Feature icon"
                        src={card.icon}
                      />
                    </div>
                  ) : (
                    <img
                      className="w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] lg:w-[58px] lg:h-[58px] flex-shrink-0"
                      alt="Feature icon"
                      src={card.icon}
                    />
                  )}
                </div>

                {/* Description */}
                <p className="w-full max-w-full sm:max-w-[350px] text-base sm:text-lg font-['Poppins'] font-normal text-white leading-normal sm:leading-normal">
                  {card.description}
                </p>

                {/* Button */}
                <div className="inline-flex items-center gap-2.5 p-[5px] rounded-[30px] sm:rounded-[40px] bg-gradient-to-r from-[#A57A03] to-[#99999900] w-full sm:w-auto">
                  <button className="flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#a57a03] rounded-3xl hover:bg-[#8a6603] transition-colors cursor-pointer border-0 w-full sm:w-auto">
                    <span className="font-['Poppins'] font-normal text-white text-base sm:text-lg lg:text-xl text-center">
                      Read More
                    </span>
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-white flex-shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;
