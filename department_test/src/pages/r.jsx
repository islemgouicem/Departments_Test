import { useNavigate } from "react-router-dom"
import { RotateCcw } from "lucide-react"

const Results = () => {
    const navigate = useNavigate()


    return (
        <div className="min-h-screen grid-pattern flex items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-2xl">
                <div className="quiz-card text-center">
                    <h1 className="text-3xl md:text-4xl font-black mb-4 uppercase">
                        DEPARTMENT SELECTION TEST
                    </h1>



                    <button
                        onClick={() => navigate("/")}
                        className="btn-quiz-primary flex items-center gap-2 mx-auto"
                    >
                        <RotateCcw className="w-5 h-5" />
                        TAKE TEST AGAIN
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Results
