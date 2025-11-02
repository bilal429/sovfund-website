import React from "react";
import { ArrowRight } from "lucide-react";

const features = [
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/download-3.svg",
    title: (
      <>
        Veteran <br /> Leadership
      </>
    ),
    description:
      "Over 100 years of combined expertise across banking, asset management, and digital assets.",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/download-3-3.svg",
    title: "Strategic Co-Investment",
    description:
      "Direct partnership with Nimbus Capital, managing $1.2B AUM across 70 Family Offices, ensuring access.",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/download-3-2.svg",
    title: (
      <>
        Global Reach, <br /> Local Depth
      </>
    ),
    description:
      "Strong presence and ties in Latin America, bridging traditional finance with new digital ventures.",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/download-3-4.svg",
    title: (
      <>
        AI-Powered <br /> Insights
      </>
    ),
    description:
      "Proprietary analytics and AI tools for superior due diligence and optimized timing.",
  },
];

export const ContentWrapperSection = () => {
  return (
    <section
      className="w-full py-12 sm:py-16 lg:py-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://c.animaapp.com/mhgpc4q84lKip1/img/vector.svg')",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 xl:gap-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-start justify-start gap-4 sm:gap-5 lg:gap-6 p-5 sm:p-6 rounded-xl sm:rounded-2xl bg-[#ffffff0a] backdrop-blur-sm border border-[#a57a03]/30 hover:border-[#a57a03] hover:bg-[#ffffff14] transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-[#a57a03]/20"
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-[60px] h-[60px] sm:w-[65px] sm:h-[65px] lg:w-[70px] lg:h-[70px] rounded-full border border-[#ca9352] bg-[#ffffff0d] flex-shrink-0">
                <img
                  src={feature.icon}
                  alt="Feature icon"
                  className="w-[30px] h-[30px] sm:w-[32px] sm:h-[32px] lg:w-[35px] lg:h-[35px] object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl leading-snug font-['Poppins'] font-semibold text-[#ffffff]">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-base sm:text-lg font-['Poppins'] text-[#e0e0e0] leading-relaxed">
                {feature.description}
              </p>

              {/* Button */}
              <div className="flex flex-row items-start gap-2.5 p-[5px] rounded-[30px] sm:rounded-[40px] bg-[linear-gradient(90deg,rgba(165,122,3,1)_0%,rgba(153,153,153,0)_100%)] inline-flex w-full sm:w-auto">
                <button className="flex items-center justify-center gap-3 sm:gap-5 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#a57a03] rounded-3xl hover:bg-[#8a6703] transition-colors cursor-pointer border-0 w-full sm:w-auto">
                  <span className="font-['Poppins'] font-normal text-[#ffffff] text-base sm:text-lg lg:text-xl text-center tracking-[0] leading-[normal]">
                    Read More
                  </span>
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentWrapperSection;
