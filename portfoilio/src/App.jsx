import { Routes,Route } from "react-router-dom";
import Navbar from "./Navbars";

import Background from "./Background";
import Contact from "./Contact";
import Home from "./Home";
import About from "./About";

import Projects from "./Projects";

export default function App() {
  return (
    <>
      <Background />
      <Navbar />
      <Home></Home>
      <About></About>
     
      <Projects></Projects>
      <Contact></Contact>

    </>
  );
}
