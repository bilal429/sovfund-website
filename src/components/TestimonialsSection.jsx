import React from "react";
import pic from "../asstes/pic.png";
const features = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="12" r="10" stroke="#a57a03" strokeWidth="2" />
        <path
          d="M12 6V12L16 14"
          stroke="#a57a03"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Initial Lock-In",
    description:
      "1-24 months to protect fund strategy and ensure optimal execution of investment thesis.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
          stroke="#a57a03"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Gradual Vesting",
    description:
      "Eligible capital becomes accessible in tranches after lock-in, providing balanced liquidity.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2V6M12 18V22M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M2 12H6M18 12H22M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93"
          stroke="#a57a03"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Flexible Payouts",
    description:
      "Options to reinvest gains for compounding growth or receive profit distributions based on investor preferences.",
  },
];

const allocationCards = [
  {
    title: "Early-Stage Liquid Tokens",
    subtitle: "Targeting high-potential public assets.",
    percentage: "30%",
    color: "text-[#a57a03]",
  },
  {
    title: "Operational & Reserve",
    subtitle: "Ensuring stability and strategic agility.",
    percentage: "20%",
    color: "text-[#a57a03]",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-12 px-4 py-16 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center gap-4 w-full text-center translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <h2 className="font-['Poppins'] font-normal text-[#ffffff] text-4xl lg:text-5xl tracking-[0] leading-[1.2]">
          Structured Growth.{" "}
          <span className="text-[#a57a03]">Investor Flexibility</span>
        </h2>
        <p className="font-['Poppins'] font-normal text-[#ffffff] text-lg lg:text-xl tracking-[0] leading-[normal] max-w-2xl">
          We balance aggressive growth with robust investor protections and
          transparent liquidity.
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row items-start gap-8 w-full">
        {/* Left Side - Image */}
        <div className="flex flex-col items-center gap-6 flex-1 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          <div className="relative w-full max-w-[550px]">
            <img
              src={pic}
              alt="Allocation Chart"
              className="w-full h-auto rounded-[20px] shadow-lg"
            />
          </div>
        </div>

        {/* Right Side - Features */}
        <div className="flex flex-col gap-6 flex-1 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 p-6 rounded-[20px] border border-[#a57a03]/30 bg-[linear-gradient(135deg,rgba(0,0,0,0.24)_0%,rgba(196,196,196,0.03)_100%)] backdrop-blur-[25px] transition-transform hover:scale-[1.02]"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#a57a03]/20 flex items-center justify-center flex-shrink-0">
                  {feature.icon}
                </div>
                <h3 className="font-['Poppins'] font-semibold text-[#ffffff] text-xl">
                  {feature.title}
                </h3>
              </div>
              <p className="font-['Poppins'] font-normal text-[#ffffff] text-base leading-[1.6]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
