import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Login from "./pages/Login"
import Header from "./components/Header"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div>
      <Header />

      <nav style={{ margin: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">Sobre</Link> |{" "}
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  )
}
