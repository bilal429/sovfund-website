import React from "react";

const features = [
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/frame-30-3.svg",
    title: "R e g u l a t e d  F i n a n c i a l\nC o r r i d o r",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/frame-30.svg",
    title: "A I , W e b 3 , R W A  a n d\nF i n t e c h",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/download-3-6.svg",
    title: "A n c h o r e d  i n \nA b u D h a b i ' s  A D G M",
    isSpecialIcon: true,
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/frame-30-2.svg",
    title: "C a p i t a l  b r i d g e  f r o m\ne a s t  t o  w e s t",
  },
];

export const TeamSection = () => {
  return (
    <section className="w-full py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-12 xl:px-20">
      <div className="max-w-[1272px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 sm:gap-10 lg:gap-8">
        {/* Left Content */}
        <div className="flex flex-col w-full lg:w-[424px] items-start gap-8 sm:gap-12 lg:gap-[60px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          {/* Header */}
          <div className="flex flex-col items-start gap-4 sm:gap-5 w-full">
            <h3 className="font-['Poppins'] font-semibold text-[#a57a03] text-base sm:text-lg lg:text-xl tracking-[1.50px] sm:tracking-[2.00px] leading-[normal]">
              AND WHY NOW!
            </h3>

            <h2 className="bg-[linear-gradient(90deg,rgba(165,122,3,1)_0%,rgba(255,188,4,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-normal text-transparent text-3xl sm:text-4xl lg:text-5xl tracking-[0] leading-tight sm:leading-[57.6px] font-['Poppins']">
              Why Sovfund
            </h2>
          </div>

          {/* Quote */}
          <blockquote className="w-full max-w-full sm:max-w-[372px] font-light text-[#ffffff] text-[28px] sm:text-[36px] lg:text-[42px] tracking-[-3px] sm:tracking-[-4px] lg:tracking-[-5.04px] leading-tight sm:leading-[45px] lg:leading-[55.4px] font-['Poppins']">
            " A&nbsp;&nbsp;d a y&nbsp;&nbsp;l a t e&nbsp;&nbsp;a n
            d&nbsp;&nbsp;a d o l l a r&nbsp;&nbsp;s h o r t "
          </blockquote>
        </div>

        {/* Feature Cards Grid */}
        <div className="flex flex-wrap w-full lg:w-[703px] items-start gap-4 sm:gap-6 lg:gap-[36px_43px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms] justify-center lg:justify-start">
          {features.map((feature, index) => (
            <div
              key={index}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[330px] min-h-[180px] sm:h-[200px] lg:h-[213px] rounded-[20px] sm:rounded-[27px] border-[none] backdrop-blur-[25px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(25px)_brightness(100%)] bg-[linear-gradient(135deg,rgba(0,0,0,0.24)_0%,rgba(196,196,196,0.03)_100%)] before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-[20px] sm:before:rounded-[27px] before:bg-[linear-gradient(109deg,rgba(202,147,82,1)_0%,rgba(211,211,211,0.1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none relative"
            >
              <div className="flex flex-col items-start justify-center gap-4 sm:gap-5 lg:gap-[21px] pl-5 sm:pl-6 lg:pl-[30px] pr-4 sm:pr-5 py-4 sm:py-5 h-full">
                {/* Icon */}
                {feature.isSpecialIcon ? (
                  <div className="relative w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] lg:w-[58px] lg:h-[58px] rounded-[100px] overflow-hidden border-b border-solid border-[#ca9352] flex-shrink-0">
                    <img
                      className="absolute w-[79.31%] h-[81.03%] top-[8.62%] left-[13.79%]"
                      alt="Feature icon"
                      src={feature.icon}
                    />
                  </div>
                ) : (
                  <img
                    className="w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] lg:w-[58px] lg:h-[58px] flex-shrink-0"
                    alt="Feature icon"
                    src={feature.icon}
                  />
                )}

                {/* Title */}
                <p className="flex items-center justify-center font-['Poppins'] font-normal text-[#ffffff] text-base sm:text-lg lg:text-[21px] tracking-[-0.8px] sm:tracking-[-1px] lg:tracking-[-1.26px] leading-relaxed sm:leading-[28px] lg:leading-[33px] whitespace-pre-line">
                  {feature.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
