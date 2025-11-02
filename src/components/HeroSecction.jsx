import { ArrowRight } from "lucide-react";

const badges = [
  { text: "Insight Beyond", className: "translate-y-0 translate-x-0" },
  { text: "Intelligence", className: "translate-y-[35px] translate-x-[39px]" },
  { text: "Secure AI", className: "translate-y-[72px] translate-x-[3px]" },
  { text: "Intelligence", className: "translate-y-[107px] translate-x-[39px]" },
];

export const HeroSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-8 md:gap-16 lg:gap-[132px] px-4 md:px-8 lg:px-[37px] py-6 backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)]">
      <div className="flex flex-col items-center gap-6 md:gap-8 lg:gap-[37px] w-full max-w-[1357px]">
        <div className="flex flex-col items-center gap-6 md:gap-8 w-full max-w-[1200px] mx-auto px-4">
          {/* Main Content Wrapper */}
          <div className="flex flex-col lg:flex-row items-center justify-center w-full ">
            {/* Badges - Hidden on mobile, visible on tablet+ */}
            <div className="hidden md:flex relative w-[140px] md:w-[160px] lg:w-[182px] h-[110px] md:h-[125px] lg:h-[143px] flex-shrink-0 opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
              {badges.map((badge, index) => (
                <div
                  key={index}
                  className={`absolute ${badge.className} inline-flex items-center justify-center gap-2.5 px-3 md:px-4 lg:px-[21px] py-1 md:py-1.5 rounded-3xl border border-solid border-[#eeb30e] bg-transparent font-['Poppins'] font-normal text-[#ffffff] text-xs md:text-sm lg:text-base tracking-[0] leading-[normal] scale-75 md:scale-90 lg:scale-100 origin-top-left`}
                  style={{
                    transform: `${
                      badge.className.includes("translate")
                        ? badge.className.split(" ").slice(0, 2).join(" ")
                        : ""
                    } scale(${
                      index === 0
                        ? "0.75"
                        : index === 1
                        ? "0.85"
                        : index === 2
                        ? "0.8"
                        : "0.85"
                    })`,
                  }}
                >
                  {badge.text}
                </div>
              ))}
            </div>

            {/* Heading and Subheading */}
            <div className="flex flex-col items-center gap-3 md:gap-4 lg:gap-2 opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:400ms]">
              <h1 className="font-['Poppins'] font-normal text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-center tracking-tight leading-tight max-w-[90vw] md:max-w-[600px] lg:max-w-[700px] px-2">
                Unlock the Future of{" "}
                <span className="text-[#eeb30e]">Digital Finance</span>
              </h1>
              <p className="font-['Poppins'] font-normal text-white text-base sm:text-lg md:text-xl text-center tracking-wide max-w-[85vw] sm:max-w-[500px] md:max-w-[600px] mt-1 md:mt-2 px-2">
                Invest with Vision. Secure Your Digital Future.
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 md:gap-4 lg:gap-2 flex-wrap justify-center w-full sm:w-auto opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:600ms]">
            {/* Primary CTA */}
            <div className="flex-col items-start gap-2.5 p-[5px] rounded-[40px] bg-[linear-gradient(90deg,rgba(165,122,3,1)_0%,rgba(153,153,153,0)_100%)] inline-flex w-full sm:w-auto">
              <button className="h-auto justify-center gap-3 md:gap-4 lg:gap-5 px-4 md:px-5 py-2 md:py-2.5 bg-[#a57a03] hover:bg-[#8a6703] rounded-3xl inline-flex items-center font-['Poppins'] font-normal text-[#ffffff] text-base md:text-lg lg:text-xl text-center tracking-[0] leading-[normal] transition-colors cursor-pointer border-0 w-full sm:w-auto">
                <span>Connect With Us</span>
                <ArrowRight className="w-5 h-5 flex-shrink-0" />
              </button>
            </div>

            {/* Secondary CTA */}
            <div className="flex flex-col items-center justify-center h-[45px] md:h-[50px] gap-2.5 p-1 rounded-[40px] border border-white inline-flex w-full sm:w-auto">
              <button className="flex items-center justify-center gap-2 md:gap-3 px-4 md:px-5 py-2 md:py-2.5 rounded-3xl bg-transparent hover:bg-white/10 border-0 transition-colors cursor-pointer w-full sm:w-auto">
                <span className="font-poppins font-normal text-white text-base md:text-lg lg:text-xl text-center whitespace-nowrap">
                  Discover Our Vision
                </span>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-white flex-shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Image Section */}
        <div className="flex flex-col items-center w-full relative opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:800ms] px-2 md:px-4">
          <img
            className="w-full max-w-[1359px] h-auto"
            alt="Group"
            src="https://c.animaapp.com/mhgpc4q84lKip1/img/group-1.png"
          />

          {/* Overlaid Image */}
          <div className="flex flex-col w-full max-w-[90%] sm:max-w-[85%] md:max-w-[80%] lg:max-w-[1038px] items-center justify-center mt-[-55%] sm:mt-[-50%] md:mt-[-45%] lg:mt-[-40%]">
            <div className="relative w-full max-w-[994px]">
              <img
                className="w-[86.88%] h-auto mx-auto"
                alt="Group"
                src="https://c.animaapp.com/mhgpc4q84lKip1/img/group.png"
              />
            </div>
          </div>
        </div>

        {/* Partner Logos - Responsive positioning */}
        <aside
          className="flex flex-col sm:flex-row w-[90%] sm:w-auto max-w-[468px] min-h-[80px] sm:h-[102px] items-center justify-center gap-4 sm:gap-8 lg:gap-[52px] 
          static sm:absolute sm:top-[900px] md:top-[1100px] lg:top-[1335px] sm:left-1/2 sm:-translate-x-1/2 
          rounded-[27px] backdrop-blur-[25px] backdrop-brightness-100 opacity-0 animate-fade-in z-20 
          sm:-ml-0 lg:-ml-40 p-4 sm:p-0 mx-auto"
          style={{ animationDelay: "1000ms" }}
        >
          {/* Logo 1 */}
          <img
            className="relative w-[120px] sm:w-[140px] lg:w-[168px] h-auto"
            alt="Logo"
            src="https://c.animaapp.com/mhgpc4q84lKip1/img/logo-dj9cbtba-1.svg"
          />

          {/* Logo 2 with Text */}
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <div
              className="relative w-[60px] sm:w-[70px] lg:w-[79px] h-[62px] sm:h-[72px] lg:h-[82px] bg-center bg-cover flex-shrink-0"
              style={{
                backgroundImage:
                  "url(https://c.animaapp.com/mhgpc4q84lKip1/img/image--client-logo-img-.png)",
              }}
            />

            <div className="relative w-auto lg:w-[131px] font-['Poppins'] font-normal text-white text-lg sm:text-xl lg:text-2xl tracking-[0] leading-[normal] lg:leading-[39px] whitespace-nowrap ml-2">
              Troon Lab
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default HeroSection;
