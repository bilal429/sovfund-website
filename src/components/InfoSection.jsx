import React from "react";
import { ArrowRight } from "lucide-react";

const features = [
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/frame-2147227315.svg",
    title: "Innovation & Disruption",
    description:
      "Game-changing ideas that transform industries and create new possibilities.",
    gradient:
      "bg-[linear-gradient(135deg,rgba(255,188,0,0.3)_0%,rgba(196,196,196,0.03)_100%)]",
    iconWidth: "w-[50px]",
    iconHeight: "h-12",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/frame-2147227316.svg",
    title: "Long-Term\nVision",
    description:
      "Sustainable growth beyond market cycles, building lasting value.",
    gradient:
      "bg-[linear-gradient(135deg,rgba(0,0,0,0.24)_0%,rgba(196,196,196,0.03)_100%)]",
    iconWidth: "w-[55px]",
    iconHeight: "h-[67px]",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/frame-2147227317.svg",
    title: "Integrity &\nResponsibility",
    description: "Upholding the highest ethical standards in all our endeavors",
    gradient:
      "bg-[linear-gradient(135deg,rgba(0,0,0,0.24)_0%,rgba(196,196,196,0.03)_100%)]",
    iconWidth: "w-16",
    iconHeight: "h-[49px]",
  },
];

export const InfoSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-8 sm:gap-12 lg:gap-[59px] px-4 py-8 md:px-8 lg:px-4 xl:px-0">
      <div className="flex flex-col items-start gap-10 sm:gap-12 lg:gap-[69px] w-full max-w-[1287px]">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-start justify-between gap-6 sm:gap-8 w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          {/* Left Content */}
          <div className="flex flex-col w-full lg:w-[538px] items-start gap-3 sm:gap-[9px]">
            <h2 className="font-['Poppins'] font-semibold text-[#a57a03] text-base sm:text-lg lg:text-xl tracking-[1.50px] sm:tracking-[2.00px] leading-[normal]">
              ABOUT US
            </h2>
            <h1 className="font-['Poppins'] font-normal text-[#ffffff] text-[28px] sm:text-[36px] lg:text-[40px] xl:text-[48px] tracking-[0] leading-[1.2] sm:leading-[1.2]">
              <span className="text-[#a57a03]">Boost Efficiency,</span>
              <br />
              Maximize Profits with
              <br />
              Smart AI Solutions.
            </h1>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-[591px] text-base sm:text-lg lg:text-xl font-['Poppins'] font-normal text-[#ffffff] tracking-[0] leading-[1.6] sm:leading-[normal]">
            We are SOVFund, a hybrid VC & Digital Asset fund at the forefront of
            AI, FinTech, and Web3 innovation. Our mission is to empower the next
            generation of transformative technologies, driving decentralization
            and financial inclusion.
          </div>
        </div>

        {/* Feature Cards Section */}
        <div className="relative flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-[45px] w-full rounded-[20px] sm:rounded-[27px] overflow-hidden opacity-70 p-4 sm:p-0">
          {/* Background image */}
          <img
            src="https://c.animaapp.com/mhgpc4q84lKip1/img/vector-2.svg"
            alt="background"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Feature Cards */}
          {features.map((feature, index) => (
            <div
              key={index}
              className={`relative z-10 flex flex-col w-full sm:max-w-[500px] lg:w-[394px] min-h-[280px] sm:h-[300px] lg:h-[331px] items-center justify-center px-4 sm:px-6 lg:px-0 py-6 sm:py-[21px] rounded-[20px] sm:rounded-[27px] backdrop-blur-[25px] backdrop-brightness-[100%] ${feature.gradient} border-0 translate-y-[-1rem] animate-fade-in opacity-0 mx-auto lg:mx-0`}
              style={{ "--animation-delay": `${400 + index * 200}ms` }}
            >
              <div className="flex flex-col h-full items-center justify-center gap-4 sm:gap-3 p-0">
                {/* Icon and Title */}
                <div className="flex flex-col w-full max-w-[285px] items-start justify-center gap-4 sm:gap-5">
                  <img
                    className={`${feature.iconWidth} ${feature.iconHeight} object-contain`}
                    alt={feature.title}
                    src={feature.icon}
                  />
                  <h3 className="w-full max-w-[214px] font-['Poppins'] font-medium text-white text-xl sm:text-2xl leading-tight sm:leading-[28.8px] whitespace-pre-line">
                    {feature.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="w-full max-w-[286px] text-base sm:text-lg lg:text-xl font-['Poppins'] font-normal text-white leading-relaxed sm:leading-normal">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Read More Button */}
      <div className="flex-col min-h-[50px] sm:h-[62.5px] items-start gap-2.5 p-[5px] rounded-[30px] sm:rounded-[40px] bg-[linear-gradient(90deg,rgba(165,122,3,1)_0%,rgba(153,153,153,0)_100%)] inline-flex translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms] w-full sm:w-auto max-w-[300px] sm:max-w-none">
        <button className="justify-center gap-3 sm:gap-5 px-4 sm:px-5 py-2.5 bg-[#a57a03] rounded-3xl inline-flex items-center h-auto hover:bg-[#8a6602] transition-colors cursor-pointer border-0 w-full">
          <span className="font-['Poppins'] font-normal text-[#ffffff] text-base sm:text-lg lg:text-xl text-center tracking-[0] leading-[normal]">
            Read More
          </span>
          <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
        </button>
      </div>
    </section>
  );
};

export default InfoSection;
