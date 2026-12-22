import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import FrameByFrame from './assets/pages/FrameByFrame'
import Home from './assets/pages/Home';
import Progress from './assets/pages/Progress';
import Focus from './assets/pages/Focus';
import Ring from "./assets/pages/Ring";
import PaperLetters from "./assets/pages/PaperLetters";
import ArchitectMenu from "./assets/pages/ArchitectMenu";


function App() {
  return (
    <div className="w-full h-screen grid grid-cols-1 gap-4 justify-center items-center">
      <Router>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/gsap-1" element={<FrameByFrame/>}/>
          <Route path='/gsap-2' element={<Progress/>}/>
          <Route path='/gsap-3' element={<Focus/>}/>
          <Route path='/gsap-4' element={<Ring/>}/>
          <Route path='/gsap-5' element={<PaperLetters/>}/>
          <Route path='/gsap-6' element={<ArchitectMenu/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
