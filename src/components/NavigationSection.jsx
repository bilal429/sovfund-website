import React from "react";
import { ArrowRight } from "lucide-react";

export const NavigationSection = () => {
  return (
    <section
      className="relative w-full rounded-[20px] sm:rounded-[27px] overflow-hidden 
      backdrop-blur-[43.5px] backdrop-brightness-[100%] 
      bg-[linear-gradient(135deg,rgba(0,0,0,0.14)_0%,rgba(196,196,196,0.02)_100%)] 
      px-4 sm:px-6 lg:px-[30px] py-8 sm:py-10 lg:py-[13px] 
      min-h-[350px] sm:min-h-[380px] lg:h-[400px] 
      flex items-center"
    >
      {/* Background image */}
      <img
        src="https://c.animaapp.com/mhgpc4q84lKip1/img/vector.svg"
        alt="background pattern"
        className="absolute inset-0 w-full h-full object-cover opacity-80 -z-10"
      />

      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-[74px] max-w-[1440px] mx-auto w-full">
        {/* Left Image */}
        <div className="relative w-full max-w-[180px] sm:max-w-[220px] lg:max-w-[238.75px] flex-shrink-0 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          <div className="flex flex-wrap items-start gap-[15px]">
            <div className="relative w-full aspect-[238/207]">
              <img
                className="w-full h-full rounded-[16px] sm:rounded-[20px] object-cover"
                alt="SOVFund expertise and network"
                src="https://c.animaapp.com/mhgpc4q84lKip1/img/image-2.png"
              />
            </div>
          </div>
        </div>

        {/* Text & Button Section */}
        <div className="flex flex-col w-full lg:max-w-[947px] items-start gap-5 sm:gap-6 lg:gap-[23px]">
          {/* Heading and Description */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-center gap-4 sm:gap-6 lg:gap-[35px] w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            {/* Heading */}
            <h2 className="w-full lg:w-[501px] bg-gradient-to-r from-[#A57A03] to-[#FFBB00] bg-clip-text text-transparent font-['Poppins'] font-normal text-[26px] sm:text-3xl md:text-4xl lg:text-5xl leading-tight sm:leading-tight lg:leading-[57.6px]">
              Expertise. Network. Unrivaled Access.
            </h2>

            {/* Description */}
            <p className="w-full lg:w-[411px] font-['Poppins'] font-normal text-white text-base sm:text-lg lg:text-xl leading-relaxed sm:leading-normal">
              Our distinct advantages position SOVFund for unparalleled deal
              flow and maximized returns.
            </p>
          </div>

          {/* Button */}
          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms] w-full sm:w-auto">
            <div className="inline-flex flex-col items-start gap-2.5 p-[5px] rounded-[30px] sm:rounded-[40px] bg-gradient-to-r from-[#A57A03] to-transparent w-full sm:w-auto">
              <button className="inline-flex items-center justify-center gap-3 sm:gap-5 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#A57A03] hover:bg-[#8A6703] rounded-3xl transition-colors cursor-pointer border-0 w-full sm:w-auto">
                <span className="font-['Poppins'] font-normal text-white text-base sm:text-lg lg:text-xl text-center">
                  Read More
                </span>
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-white flex-shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NavigationSection;
