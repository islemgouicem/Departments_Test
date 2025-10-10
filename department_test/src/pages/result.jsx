import { RotateCcw } from "lucide-react";

const Results = () => {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 md:p-8 relative overflow-hidden" style={{ backgroundColor: "#F7A941" }}>
      {/* Dot Pattern Background */}
      <div className="absolute inset-0 opacity-30">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dotPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="#FF8C42" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotPattern)" />
        </svg>
      </div>

      {/* Decorative Shapes in Corners */}
      <div className="absolute top-4 left-4 w-16 h-16 md:w-20 md:h-20 bg-teal-500 rounded-lg transform rotate-12 opacity-80 z-0" />
      <div className="absolute top-8 left-12 md:top-12 md:left-16 w-12 h-12 md:w-16 md:h-16 bg-emerald-600 rounded-lg transform -rotate-6 opacity-70 z-0" />
      <div className="absolute bottom-4 right-4 flex flex-col gap-1 z-0">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-orange-600 rounded-full" />
        ))}
      </div>

      <div
        className="w-full max-w-4xl bg-white rounded-2xl border-4 border-black p-6 md:p-8 relative z-10"
        style={{ boxShadow: "8px 8px 0px 0px #000" }}
      >
        {/* Decorative Scribbles */}
        <div className="absolute -top-6 -right-6 md:-top-8 md:-right-8 w-16 h-16 md:w-20 md:h-20 opacity-70">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M20,50 Q30,20 50,40 T80,60"
              stroke="#000"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="85" cy="65" r="3" fill="#000" />
          </svg>
        </div>

        <div className="absolute -top-4 left-8 md:left-12 flex gap-1">
          <div className="w-8 h-1 bg-black transform -rotate-45" />
          <div className="w-6 h-1 bg-black transform -rotate-12" />
        </div>

        {/* Header */}
        <div className="text-center mb-6 md:mb-8 relative">
          <div className="inline-block relative">
            <h1 className="text-xl md:text-2xl font-bold mb-1 tracking-wide">DEPARTMENT SELECTION TEST</h1>
            <div className="absolute -top-2 -right-12 md:-right-16 bg-white border-2 border-black rounded-full px-2 py-0.5 transform rotate-12">
              <svg viewBox="0 0 40 20" className="w-8 h-4 md:w-10 md:h-5">
                <path
                  d="M5,10 Q10,5 20,10 T35,10"
                  stroke="#000"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </div>
          </div>
          <p className="text-xs md:text-sm text-gray-500">SkillsTest.ai ©2025</p>
        </div>

        {/* Results Section */}
        <div className="mb-6 relative">
          <p className="text-base md:text-lg mb-2">Oh, You belong to:</p>
          <h2
            className="text-3xl md:text-5xl font-bold mb-6"
            style={{ color: "#A855F7" }}
          >
            MARKETING DEPARTMENT
          </h2>

          {/* Stars Decoration */}
          <div className="absolute top-0 right-0 md:-top-2 md:-right-2 flex gap-1 opacity-80">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#f472b6">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#60a5fa">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-6">
          {/* Yellow Text Box */}
          <div className="order-1">
            <div
              className="rounded-2xl border-4 border-black p-5 md:p-6 relative"
              style={{ backgroundColor: "#F9E4A0" }}
            >
              {/* Arrow decoration on the box */}
              <div className="absolute -bottom-3 -right-3 w-8 h-8 opacity-90">
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <path
                    d="M10,10 L30,10 M30,10 L30,30 M30,10 L20,20"
                    stroke="#000"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p
                className="text-xs md:text-sm leading-relaxed mb-6"
                style={{ color: "#6B5844" }}
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis
              </p>
              <button
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-full px-5 md:px-6 py-2.5 md:py-3 border-2 border-black flex items-center gap-2 uppercase tracking-wide text-xs md:text-sm transition-all duration-200 hover:translate-y-[-2px] active:translate-y-0"
                style={{ boxShadow: "4px 4px 0px 0px #000" }}
              >
                Try Again
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Character/Bitmoji Box */}
          <div className="order-2">
            <div className="rounded-2xl border-4 border-black bg-gradient-to-br from-purple-100 to-pink-50 p-6 min-h-[280px] md:min-h-[320px] flex flex-col items-center justify-center relative overflow-hidden">
              {/* Background decorative elements */}
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="circlePattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                      <circle cx="30" cy="30" r="15" fill="none" stroke="#A855F7" strokeWidth="2" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#circlePattern)" />
                </svg>
              </div>

              {/* Placeholder for your Bitmoji SVG */}
              <div className="relative z-10 flex flex-col items-center justify-center flex-1">
                <div className="text-center mb-4">
                  <div className="w-32 h-32 md:w-40 md:h-40 mx-auto bg-white/50 rounded-full border-4 border-dashed border-purple-300 flex items-center justify-center">
                    <p className="text-purple-400 font-bold text-sm">
                      Add your<br />Bitmoji SVG<br />here
                    </p>
                  </div>
                </div>
                
                <h3
                  className="text-2xl md:text-3xl font-bold tracking-wider"
                  style={{ color: "#A855F7", textShadow: "2px 2px 0px rgba(0,0,0,0.1)" }}
                >
                  MARKETING
                </h3>
              </div>

              {/* Decorative swirls */}
              <div className="absolute top-4 right-4 opacity-20">
                <svg width="60" height="60" viewBox="0 0 100 100">
                  <path
                    d="M20,50 Q30,20 50,30 T80,40"
                    stroke="#A855F7"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;