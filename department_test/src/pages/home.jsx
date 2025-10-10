import { useNavigate } from "react-router-dom";
import BlueStar from "../assets/icons/Vector.png";
import { ArrowRight } from "lucide-react";
import SmileIcon from "../assets/icons/Misc_04.png";
import LinesIcon from "../assets/icons/Highlight_05.png";
import girlImage from "../assets/images/home-image.png";
import SphereIcon from "../assets/icons/Group.png";
import DottedPathIcon from "../assets/icons/Group1.png";
import DecorativeCurve from "../assets/icons/Highlight_10.png";
import WaveLinesRight from "../assets/icons/Group857.png";
import WaveLinesLeft from "../assets/icons/Vector4.png";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen grid-pattern flex flex-col justify-center px-4 py-2 md:py-8 relative overflow-hidden bg-[#FFBA49]">
      <div className="absolute top-0 left-2">
        <div className="w-35 md:w-40">
          <img src="logo_dark.png" alt="logo" className="w-full h-auto" />
        </div>
      </div>

      <img
        src={girlImage}
        alt="Girl illustration"
        className="absolute bottom-0 left-0 object-contain h-auto w-1/3 md:w-1/4 lg:w-1/5 z-0"
      />

      {/* Main content container */}
      <div className="text-center max-w-3xl mx-auto z-10 relative">
        <img
          src={DottedPathIcon}
          alt="Dotted path icon"
          className="
            absolute
            -right-8 sm:-right-12 md:-right-20 lg:-right-28
            -top-6 sm:-top-10 md:-top-14 lg:-top-20
            w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-32 lg:h-32
            object-contain transform rotate-[-10deg]
          "
        />

        {/* Heading */}
        <div className="mb-8 relative">

          <h1 className="font-playfair font-normal text-5xl md:text-7xl lg:text-7xl leading-tight mb-4 relative z-10 text-black">
            <span className="white-drop">Department</span>
            <br />
            <span className="white-drop">Selection</span>
            <img
              src={DecorativeCurve}
              alt="Decorative curve icon"
              className="
                  absolute
                  -left-6 sm:-left-10 md:-left-16 lg:-left-24
                  -top-4 sm:-top-6 md:-top-10 lg:-top-14
                  w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-32 lg:h-32
                  object-contain transform rotate-[-10deg]
                "
            />
            <span className="font-fredoka relative inline-block mt-2 bg-quiz-green text-black px-15 py-0 rounded-full border-4 border-black rotate-3 max-[468px]:w-fit max-[468px]:block max-[468px]:mx-auto sm:ml-6">
              Test
              <img
                src={WaveLinesRight}
                alt="Wave right icon"
                className="
                  absolute
                  -right-4 sm:-right-6 md:-right-8 lg:-right-10
                  -top-2 sm:-top-3 md:-top-3 lg:-top-4
                  w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12
                  object-contain transform rotate-[-10deg]
                "
              />
              <img
                src={WaveLinesLeft}
                alt="Wave left icon"
                className="
                  absolute right-55 top-10 w-6 h-6
                  sm:right-52 sm:top-12 sm:w-8 sm:h-8
                  md:right-63 md:top-16 md:w-10 md:h-10
                  lg:right-62 lg:top-16 lg:w-12 lg:h-12
                  xl:right-60 xl:top-15 xl:w-14 xl:h-14
                  object-contain transform rotate-[-10deg]
                "
              />
            </span>
          </h1>
        </div>

        <img
          src={SphereIcon}
          alt="Sphere icon"
          className="
            absolute left-0 top-20 w-10 h-10
            sm:-left-16 sm:top-28 sm:w-14 sm:h-14
            md:-left-24 md:top-36 md:w-20 md:h-20
            lg:-left-32 lg:top-44 lg:w-24 lg:h-24
            xl:-left-40 xl:top-52 xl:w-28 xl:h-28
            object-contain transform rotate-[-10deg]
          "
        />

        {/* Paragraph */}
        <p className="font-poppins text-base md:text-xl mb-10 max-w-2xl mx-auto font-medium leading-relaxed px-4 text-black">
          Want to be a part of our fam but you don't know where to put yourself? Take this small test and discover your potentials!
        </p>

        {/* Button section */}
        <div className="relative flex justify-center items-center">
          <div className="relative inline-block">
            <button
              onClick={() => navigate("/test")}
              className="font-poppins font-bold text-lg bg-[#9553E4] text-black border-3 border-black px-8 py-3 rounded-4xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] flex items-center gap-3 mb-6"
            >
              START THE TEST
              <ArrowRight className="w-6 h-6" />
            </button>

            {/* Smiley icon */}
            <img
              src={SmileIcon}
              alt="Smiley icon"
              className="
                absolute 
                left-30 sm:-left-16 md:-left-24 lg:-left-32 xl:-left-40
                top-60 sm:top-28 md:top-36 lg:top-44 xl:-top-10
                w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28
                object-contain 
                transform rotate-[-10deg]
              "
            />

            {/* Lines icon */}
            <img
              src={LinesIcon}
              alt="Lines icon"
              className="absolute right-[-12%] -top-6 md:right-[-14%] lg:right-[-15%] w-9 h-9 md:w-12 md:h-12 lg:w-16 lg:h-16 object-contain transform rotate-[-10deg]"
            />
          </div>
        </div>

        <p className="font-poppins text-xs md:text-sm mb-10 max-w-2xl mx-auto font-medium leading-relaxed px-4 text-black">
          Takes approximately 2-3 minutes to complete
        </p>

        

      </div>
      {/* Badge section with Starburst icon */}
        <div className="flex justify-end">
          <div className="relative inline-block mr-8 sm:mr-12 md:mr-16 lg:mr-20">
            <img
              src={BlueStar}
              alt="Starburst icon"
              className="absolute top-0 left-60 sm:left-80 md:left-97 lg:left-100 w-16 sm:w-20 md:w-24 lg:w-28 h-16 sm:h-20 md:h-24 lg:h-28 object-contain z-0 -translate-x-6 -translate-y-6 sm:-translate-x-8 sm:-translate-y-8 md:-translate-x-10 md:-translate-y-10 lg:-translate-x-12 lg:-translate-y-12"
            />
            <div className="relative z-10 bg-white rounded-tl-3xl rounded-bl-3xl rounded-br-3xl rounded-tr-none border-4 border-black px-1 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                <div className="flex">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 border-black" style={{ backgroundColor: '#36EC95' }} />
                  <div className="-ml-2 sm:-ml-3 md:-ml-3 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 border-black" style={{ backgroundColor: '#FF3F84' }} />
                  <div className="-ml-2 sm:-ml-3 md:-ml-3 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 border-black" style={{ backgroundColor: '#FAFF00' }} />
                  <div className="-ml-2 sm:-ml-3 md:-ml-3 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 border-black" style={{ backgroundColor: '#9D4EDD' }} />
                </div>
                <span className="font-montserrat font-black text-sm sm:text-base md:text-lg lg:text-xl whitespace-nowrap text-black">
                  5+ Departments
                </span>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};

export default Index;
