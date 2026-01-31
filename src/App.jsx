import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Story from "./pages/story";
import Analyze from "./pages/analyze";
import Result from "./pages/result";
import ImageAnalysis from "./pages/imageanalysis";
import Certificate from "./pages/certificate";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story" element={<Story />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/imageanalysis" element={<ImageAnalysis />} />
        <Route path="/result" element={<Result />} />
        <Route path="/certificate" element={<Certificate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
