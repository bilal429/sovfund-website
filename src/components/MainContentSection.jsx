const investmentAreas = [
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/hugeicons-blockchain-04-2.svg",
    title: "AI Infrastructure",
    description:
      "Powering the next wave of intelligence through cutting-edge AI technologies and infrastructure.",
  },
  {
    icon: "https://c.animaapp.com/mhgpc4q84lKip1/img/hugeicons-blockchain-04-4.svg",
    title: "FinTech Enablers",
    description:
      "Redefining financial services through innovative technologies that enhance accessibility and efficiency.",
  },
  {
    iconType: "mask",
    iconSrc: "https://c.animaapp.com/mhgpc4q84lKip1/img/mask-group.png",
    title: "Web3 Ecosystems",
    description:
      "Building the decentralized internet through blockchain technologies and decentralized applications.",
  },
  {
    iconType: "maskBg",
    iconSrc: "https://c.animaapp.com/mhgpc4q84lKip1/img/mask-group-1.png",
    title: "RWA",
    description:
      "Building the decentralized internet through blockchain technologies and decentralized applications.",
  },
];

const badges = [
  {
    top: "top-0.5",
    left: "left-[85px]",
    logo: "https://c.animaapp.com/mhgpc4q84lKip1/img/logo-1.svg",
    label: "Fintech",
  },
  {
    top: "top-[106px]",
    left: "left-[394px]",
    iconSrc: "https://c.animaapp.com/mhgpc4q84lKip1/img/mask-group-2.png",
    label: "Web 3",
  },
  {
    top: "top-[308px]",
    left: "left-[340px]",
    iconSrc: "https://c.animaapp.com/mhgpc4q84lKip1/img/mask-group-3.png",
    label: "RWA",
  },
  {
    top: "top-[218px]",
    left: "left-0",
    iconSrc: "https://c.animaapp.com/mhgpc4q84lKip1/img/mask-group-4.png",
    label: "AI",
  },
];

export const MainContentSection = () => {
  return (
    <section className="flex flex-col w-full items-center justify-center px-4 sm:px-6 md:px-[30px] py-8 sm:py-10 md:pt-[51px] md:pb-1.5 rounded-[20px] sm:rounded-[27px] backdrop-blur-[43.5px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(43.5px)_brightness(100%)] bg-[linear-gradient(135deg,rgba(0,0,0,0.14)_0%,rgba(196,196,196,0.02)_100%)]">
      <div className="relative w-full max-w-[1254px] flex flex-col lg:flex-row gap-8 lg:gap-6 xl:gap-0">
        {/* Left Column - Image & Text */}
        <div className="flex flex-col items-center lg:items-start gap-6 sm:gap-8 lg:gap-4 flex-1 lg:max-w-[567px] order-2 lg:order-1 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          {/* Image with Badges */}
          <div className="w-full max-w-[400px] sm:max-w-[450px] lg:max-w-[521px] h-[350px] sm:h-[400px] lg:h-[452px] relative mx-auto lg:mx-0">
            <img
              className="absolute top-0 left-1/2 -translate-x-1/2 lg:left-[calc(50%-200px)] lg:translate-x-0 w-[350px] sm:w-[400px] lg:w-[460px] h-[350px] sm:h-[400px] lg:h-[452px] object-contain"
              alt="Group"
              src="https://c.animaapp.com/mhgpc4q84lKip1/img/group-691314578.png"
            />

            {/* Badges - Hidden on mobile, visible on tablet+ */}
            {badges.map((badge, index) => (
              <div
                key={index}
                className={`hidden sm:inline-flex items-center gap-[7px] sm:gap-[9.04px] pl-[6px] sm:pl-[8.21px] pr-[10px] sm:pr-[14.11px] py-[4px] sm:py-[6.17px] absolute ${badge.top} ${badge.left} bg-[#fffeea] rounded-[1176.12px] border-[0.75px] border-solid border-[#dbe2eb] shadow-[0px_3.53px_5.29px_#0000001a] scale-75 sm:scale-90 lg:scale-100 origin-left`}
              >
                {badge.logo ? (
                  <img
                    className="relative w-[30px] sm:w-[35px] lg:w-[39.94px] h-[30px] sm:h-[35px] lg:h-[39.94px]"
                    alt="Logo"
                    src={badge.logo}
                  />
                ) : (
                  <div className="relative w-[30px] sm:w-[35px] lg:w-[39.94px] h-[30px] sm:h-[35px] lg:h-[39.94px] rounded-[6.03px] overflow-hidden">
                    <div className="absolute top-[calc(50%-10px)] sm:top-[calc(50%-11px)] lg:top-[calc(50%-12px)] left-[calc(50%-10px)] sm:left-[calc(50%-11px)] lg:left-[calc(50%-12px)] w-5 sm:w-[22px] lg:w-6 h-5 sm:h-[22px] lg:h-6 bg-[#d9d9d9] rounded-[100px]" />
                    <img
                      className="absolute top-2.5 sm:top-2.5 lg:top-3 left-2.5 sm:left-2.5 lg:left-3 w-[13px] sm:w-[14px] lg:w-[15px] h-[13px] sm:h-[14px] lg:h-[15px]"
                      alt="Mask group"
                      src={badge.iconSrc}
                    />
                  </div>
                )}

                <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-0.75px] font-['Poppins'] font-bold text-[#0f0f0f] text-[11px] sm:text-[12px] lg:text-[13.6px] tracking-[0] leading-[16px] sm:leading-[18px] lg:leading-[20.3px] whitespace-nowrap">
                    {badge.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Heading */}
          <h2 className="w-full text-center lg:text-left font-['Poppins'] font-medium text-[#ffffff] text-[28px] sm:text-[34px] lg:text-[39px] xl:text-[48px] tracking-[0] leading-[1.2] px-2 sm:px-0">
            Precision Investments In{" "}
            <span className="text-[#a57a03]">High-Conviction</span> Sectors
          </h2>

          {/* Description */}
          <p className="w-full text-center lg:text-left font-['Poppins'] font-medium text-[#ffffff] text-base sm:text-lg lg:text-xl tracking-[0] leading-relaxed sm:leading-[28px] lg:leading-[30px] px-2 sm:px-0">
            We strategically capitalize on the cyclical nature of emerging
            markets, investing in undervalued, high-potential projects poised
            for exponential growth.
          </p>
        </div>

        {/* Right Column - Investment Areas */}
        <div className="flex flex-col w-full lg:w-auto lg:flex-1 items-start gap-5 sm:gap-6 lg:gap-[26px] order-1 lg:order-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          {/* Section Title */}
          <h2 className="w-full font-['Poppins'] font-medium text-[#ffffff] text-[28px] sm:text-[34px] lg:text-[39px] tracking-[0] leading-tight sm:leading-[46.8px]">
            Key Investment Areas
          </h2>

          {/* Investment Cards */}
          {investmentAreas.map((area, index) => (
            <div
              key={index}
              className="flex flex-col h-auto min-h-[140px] sm:min-h-[160px] lg:min-h-[175px] items-start justify-center gap-1 sm:gap-[5px] p-4 sm:p-5 md:pl-6 lg:pl-[30px] md:pr-4 lg:pr-5 md:py-5 w-full rounded-[20px] sm:rounded-[27px] border-[none] backdrop-blur-[25px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(25px)_brightness(100%)] bg-[linear-gradient(135deg,rgba(0,0,0,0.24)_0%,rgba(196,196,196,0.03)_100%)] before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-[20px] sm:before:rounded-[27px] before:bg-[linear-gradient(109deg,rgba(202,147,82,1)_0%,rgba(211,211,211,0.1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none transition-transform hover:scale-[1.02] relative"
            >
              <div className="flex flex-col items-start justify-center gap-1 sm:gap-[5px] w-full p-0">
                {/* Icon */}
                {area.iconType === "mask" ? (
                  <div className="w-5 sm:w-6 relative h-5 sm:h-6 flex-shrink-0">
                    <img
                      className="absolute w-full h-[87.50%] top-[14.58%] left-0"
                      alt="Mask group"
                      src={area.iconSrc}
                    />
                  </div>
                ) : area.iconType === "maskBg" ? (
                  <div className="w-5 sm:w-6 relative h-5 sm:h-6 flex-shrink-0">
                    <div className="relative w-[91.67%] h-[91.67%] top-[8.33%] bg-[url(https://c.animaapp.com/mhgpc4q84lKip1/img/mask-group-1.png)] bg-[100%_100%]" />
                  </div>
                ) : (
                  <img
                    className="w-5 sm:w-6 relative h-5 sm:h-6 flex-shrink-0"
                    alt="Icon"
                    src={area.icon}
                  />
                )}

                {/* Content */}
                <div className="flex flex-col items-start justify-center gap-1 sm:gap-1 w-full">
                  <h3 className="text-[#ffffff] text-xl sm:text-2xl leading-[normal] w-fit font-['Poppins'] font-bold tracking-[0]">
                    {area.title}
                  </h3>

                  <p className="w-full font-['Poppins'] font-medium text-[#ffffff] text-base sm:text-lg tracking-[0] leading-relaxed sm:leading-[27px]">
                    {area.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainContentSection;
