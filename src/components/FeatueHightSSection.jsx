import React from "react";

const teamMembers = [
  {
    name: "Mohammad",
    role: "General Partner",
    image: "https://c.animaapp.com/mhgpc4q84lKip1/img/rectangle-8176.png",
  },
  {
    name: "Syed Waji Bokhari",
    role: "General Partner",
    image: "https://c.animaapp.com/mhgpc4q84lKip1/img/rectangle-8176-1.png",
  },
  {
    name: "Paul Dube",
    role: "General Partner",
    image: "https://c.animaapp.com/mhgpc4q84lKip1/img/rectangle-8176-2.png",
  },
  {
    name: "David Mancuso",
    role: "General Partner",
    image: "https://c.animaapp.com/mhgpc4q84lKip1/img/rectangle-8176-3.png",
  },
];

export const FeatureHighlightSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-10 sm:gap-12 lg:gap-16 relative mt-16 sm:mt-20 lg:mt-24 px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <section className="flex flex-col w-full items-center justify-center px-4 py-8 sm:py-10 lg:py-12">
        <h2 className="font-['Poppins'] font-normal text-[#ffffff] text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[0] leading-[1.2] text-center max-w-[90%] sm:max-w-none">
          Our <span className="text-[#a57a03]">Leadership</span> Team
        </h2>
      </section>

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-8 sm:gap-x-16 md:gap-x-24 lg:gap-x-40 gap-y-12 sm:gap-y-16 lg:gap-y-20 w-full max-w-[340px] sm:max-w-[600px] md:max-w-[700px] lg:max-w-[874px] mx-auto">
        {teamMembers.map((member, index) => (
          <article
            key={index}
            className="flex flex-col items-center gap-4 sm:gap-5 lg:gap-6 transition-all duration-500 hover:scale-105"
          >
            {/* Image */}
            <div className="w-[180px] sm:w-[200px] md:w-[220px] lg:w-[231px] h-[174px] sm:h-[193px] md:h-[213px] lg:h-[223px] rounded-2xl sm:rounded-3xl overflow-hidden border-3 sm:border-4 border-[#a57a03] shadow-lg hover:shadow-[#a57a03]/50 transition-shadow">
              <img
                src={member.image}
                alt={member.name}
                className="object-cover w-full h-full"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col items-center gap-3 sm:gap-4">
              <div className="flex flex-col w-full max-w-[200px] sm:max-w-[220px] lg:max-w-[237px] items-center justify-center">
                <h3 className="w-full font-['Poppins'] font-bold text-[#a57a03] text-lg sm:text-xl text-center leading-6 sm:leading-8">
                  {member.name}
                </h3>
                <p className="font-['Poppins'] font-normal text-[#ffffff] text-sm sm:text-base text-center leading-relaxed sm:leading-[27.5px]">
                  {member.role}
                </p>
              </div>

              {/* Social Buttons */}
              <div className="flex items-center justify-center gap-2.5 sm:gap-3">
                <button className="w-8 h-8 sm:w-9 sm:h-9 bg-[#fffeea] rounded-full hover:bg-[#fffeea]/90 transition-colors flex items-center justify-center">
                  <span className="font-['Poppins'] font-bold text-[#a57a03] text-lg sm:text-xl">
                    x
                  </span>
                </button>

                <button className="w-8 h-8 sm:w-9 sm:h-9 hover:opacity-80 transition-opacity">
                  <img
                    className="w-8 h-8 sm:w-9 sm:h-9"
                    alt="LinkedIn"
                    src="https://c.animaapp.com/mhgpc4q84lKip1/img/linkedin.svg"
                  />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeatureHighlightSection;
