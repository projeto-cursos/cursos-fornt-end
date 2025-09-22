import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Landing from "./components/Landing"
import CursosCrud from "./components/CursosCrud"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/admin" element={<CursosCrud />} />
      </Routes>
    </Router>
  )
}

export default App
