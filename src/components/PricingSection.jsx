import React from "react";

const locations = [
  {
    name: "Panama",
    subtitle: "Strategic Gateway to Latin America",
    image: "https://c.animaapp.com/mhgpc4q84lKip1/img/images.png",
  },
  {
    name: "Abu Dhabi",
    subtitle: "Middle East Financial Hub",
    image: "https://c.animaapp.com/mhgpc4q84lKip1/img/images-1.png",
  },
];

export const PricingSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-8 sm:gap-12 lg:gap-[62px] px-4 sm:px-6 lg:px-4 py-8 sm:py-10 lg:py-8">
      {/* Section Heading */}
      <h2 className="w-full max-w-[90%] sm:max-w-none bg-[linear-gradient(90deg,rgba(165,122,3,1)_0%,rgba(239,179,15,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-normal text-transparent text-3xl sm:text-4xl lg:text-5xl text-center tracking-[0] leading-tight sm:leading-[57.6px] font-['Poppins'] translate-y-[-1rem] animate-fade-in opacity-0">
        Locations
      </h2>

      {/* Location Cards */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-10 lg:gap-[77px] w-full max-w-[1271px]">
        {locations.map((location, index) => (
          <div
            key={location.name}
            className="w-full sm:max-w-[600px] lg:w-[597px] min-h-[200px] sm:h-[210px] lg:h-[225px] rounded-[20px] sm:rounded-[27px] backdrop-blur-[25px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(25px)_brightness(100%)] bg-[linear-gradient(135deg,rgba(255,188,0,0.3)_0%,rgba(196,196,196,0.03)_100%)] border-0 translate-y-[-1rem] animate-fade-in opacity-0 relative overflow-hidden"
            style={{ "--animation-delay": `${200 + index * 200}ms` }}
          >
            <div className="relative w-full h-full p-0">
              {/* Text Content */}
              <div className="flex flex-col justify-center h-full pl-5 sm:pl-8 lg:pl-[38px] pr-5 sm:pr-8 lg:pr-[38px] py-4">
                <h3 className="opacity-[0.88] font-bold text-neutral-100 text-[22px] sm:text-[25px] lg:text-[27.6px] leading-tight sm:leading-[35.4px] font-['Poppins'] tracking-[0] mb-1 sm:mb-2">
                  {location.name}
                </h3>
                <p className="w-full max-w-[220px] sm:max-w-[280px] lg:max-w-[334px] opacity-[0.36] font-['Poppins'] font-semibold text-[#ffffff] text-[18px] sm:text-[21px] lg:text-[23.9px] tracking-[0] leading-tight sm:leading-[26.8px]">
                  {location.subtitle}
                </p>
              </div>

              {/* Location Image */}
              <img
                className="absolute top-4 sm:top-5 lg:top-6 right-4 sm:right-6 lg:right-[34px] w-[120px] sm:w-[140px] lg:w-[158px] h-[126px] sm:h-[147px] lg:h-[166px] rounded object-cover shadow-lg"
                alt={location.name}
                src={location.image}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
