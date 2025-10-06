import { useNavigate } from "react-router-dom"
import { ChevronRight } from "lucide-react"

const Index = () => {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen grid-pattern flex items-center justify-center px-4 py-8 relative overflow-hidden">

            {/* Main content */}
            <div className="text-center max-w-3xl mx-auto z-10">
                <div className="mb-8 relative">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-4">
                        Department
                        <br />
                        Selection
                        <span className="inline-block bg-secondary text-black px-8 py-1 rounded-full border-3 border-black transform rotate-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                            Test
                        </span>
                    </h1>
                </div>

                <p className="text-base md:text-xl mb-10 max-w-2xl mx-auto font-medium font-gilroy-medium leading-relaxed px-4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin
                    facilisis nulla vitae sapien gravida, sed tempus elit tincidunt.
                </p>


                <button
                    onClick={() => navigate("/test")}
                    className="btn-quiz-primary flex items-center gap-3 mx-auto mb-6"
                >
                    START THE TEST
                    <ChevronRight className="w-6 h-6" />
                </button>



                {/* Department badge */}
                <div className="inline-block bg-card rounded-3xl border-4 border-black px-8 py-5 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center gap-4 md:gap-6">
                        <div className="flex gap-2">
                            <div
                                className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-black bg-quiz-green"
                            />
                            <div
                                className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-black bg-quiz-pink"
                            />
                            <div
                                className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-black bg-quiz-yellow"
                            />
                            <div
                                className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-black bg-quiz-purple"
                            />
                        </div>
                        <span className="font-black text-lg md:text-xl whitespace-nowrap">
                            Lorem, ipsum.
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Index
