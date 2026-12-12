import Navbar from "./components/Navbar";
import ParticlesBackground from "./components/ParticlesBackground";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import Admin from "./sections/Admin";

export default function App() {
    if (window.location.pathname === "/admin") return <Admin />;
    return (
        <div className="relative gradient text-white">
            <CustomCursor/>
            <ParticlesBackground />
            <Navbar />
           <Home/>
           <About/>
           <Skills/>
           <Projects/>
           <Contact/>
            <Footer/>
        </div>
    );
}