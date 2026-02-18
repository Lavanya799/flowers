import "./App.css";
import Navbar from "./assets/Navbar.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./assets/Home.jsx";
import Gallery from "./assets/components/Gallery.jsx";
import About from "./assets/components/About.jsx";
import Contact from "./assets/components/Contact.jsx";
import Login from "./assets/components/Login.jsx";
import Signup from "./assets/components/Signup.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
