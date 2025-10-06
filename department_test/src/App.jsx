import { BrowserRouter, Routes, Route } from "react-router-dom"
import Index from "./pages/home"
import Test from "./pages/questions"
import Results from "./pages/result"

const App = () => (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/test" element={<Test />} />
        <Route path="/results" element={<Results />} />
      </Routes>
    </BrowserRouter>
)

export default App
