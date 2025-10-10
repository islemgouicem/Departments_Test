import { useNavigate, useLocation } from "react-router-dom"
import { RotateCcw } from "lucide-react"
import { departmentAssets } from "../logic/department_assets"

const Results = () => {

  const navigate = useNavigate()
  const location = useLocation()
  const { department1, description1, department2, description2, department3, description3 } = location.state || {}

  if (!department1 || !description1 || !department2 || !description2 || !department3 || !description3) {
    navigate("/")
    return null
  }

  const departmentImage1 = departmentAssets[department1]
  const departmentImage2 = departmentAssets[department2]
  const departmentImage3 = departmentAssets[department3]

  return (
    <div className="min-h-screen bg-[#ffba49] grid-pattern flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-[#FCF1F9] border-4 border-black rounded-[16px] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden p-6 md:p-12 relative">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl font-black mb-2 font-playfair font-normal">
            Department Selection Test
          </h1>
          <p className="text-sm font-playfair font-normal mt-1">Skill and Tell</p>
        </div>

        <p className="text-lg font-gilroy-medium">Oh, You belong to:</p>
        <h2 className="text-3xl md:text-4xl font-black text-[#9553e4] font-playfair font-normal mb-8 ">
          {department1} Department
        </h2>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-1 md:gap-1 mb-10">
          {/* Text box */}
          <div
            className="bg-[#FEE7B5] border-2 border-black rounded-[12px] 
            shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] 
            p-10 w-full max-w-xl min-h-[320px] relative 
            flex flex-col justify-between"
          >
            <p className="text-lg md:text-base text-black md:text-xl leading-relaxed mb-8">
              {description1}
            </p>
            <button
              onClick={() => navigate("/")}
              className="btn-try-again flex items-center justify-center gap-2 bg-[#ffba49] mx-auto"
            >
              <RotateCcw className="w-5 h-5" />
              Try Again
            </button>
          </div>

          {/* Character Illustration */}
          <div className="relative md:w-1/2 flex flex-col items-center justify-center">
            <img
              src={departmentImage1}
              alt={department1}
              className="w-[100%] max-w-[700px] mx-auto"
            />
          </div>
        </div>

        <p className="text-lg font-gilroy-medium">And you may also be in:</p>
        <h2 className="text-3xl md:text-4xl font-black text-[#9553e4] font-playfair font-normal mb-8 ">
          {department2} Department
        </h2>

        {/* Content */}
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-1 md:gap-1 mb-10">

          {/* Character Illustration */}
          <div className="relative md:w-1/2 flex flex-col items-center justify-center">
            <img
              src={departmentImage2}
              alt={department2}
              className="w-[100%] max-w-[700px] mx-auto"
            />
          </div>
          {/* Text box */}
          <div
            className="bg-[#FEE7B5] border-2 border-black rounded-[12px] 
            shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] 
            p-10 w-full max-w-xl min-h-[320px] relative 
            flex flex-col justify-between"
          >
            <p className="text-lg md:text-base text-black md:text-xl leading-relaxed mb-8">
              {description2}
            </p>
            <button
              onClick={() => navigate("/")}
              className="btn-try-again flex items-center justify-center gap-2 bg-[#ffba49] mx-auto"
            >
              <RotateCcw className="w-5 h-5" />
              Try Again
            </button>
          </div>
        </div>

        <p className="text-lg font-gilroy-medium">We can help you develop your skills in:</p>
        <h2 className="text-3xl md:text-4xl font-black text-[#9553e4] font-playfair font-normal mb-8 ">
          {department3} Department
        </h2>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-1 md:gap-1 mb-10">
          {/* Text box */}
          <div
            className="bg-[#FEE7B5] border-2 border-black rounded-[12px] 
            shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] 
            p-10 w-full max-w-xl min-h-[320px] relative 
            flex flex-col justify-between"
          >
            <p className="text-lg md:text-base text-black md:text-xl leading-relaxed mb-8">
              {description3}
            </p>
            <button
              onClick={() => navigate("/")}
              className="btn-try-again flex items-center justify-center gap-2 bg-[#ffba49] mx-auto"
            >
              <RotateCcw className="w-5 h-5" />
              Try Again
            </button>
          </div>

          {/* Character Illustration */}
          <div className="relative md:w-1/2 flex flex-col items-center justify-center">
            <img
              src={departmentImage3}
              alt={department3}
              className="w-[100%] max-w-[700px] mx-auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Results
