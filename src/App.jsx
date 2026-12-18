import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./hexa-space.css";
import { Header, Footer, FloatingWA, ScrollToTop } from "./components/Layout";
import { use3DEffects } from "./components/effects";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function AppShell() {
  const location = useLocation();
  use3DEffects(location.pathname);
  return (
    <>
      <ScrollToTop />
      <Header key={location.pathname} />
      <main>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
