import "./App.css";
import Navbar from "./nav/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Signin from "./users/Signin";
import Signup from "./users/SIgnup";
import Skills from "./pages/Skills";
import Profile from "./pages/Profile";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/porfile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;
