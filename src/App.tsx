import { ThemeProvider } from "./theme";
import Logo from "./components/Logo";
import Dock from "./components/Dock";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import QuoteCard from "./components/QuoteCard";
import Footer from "./components/Footer";
import Ambient from "./components/Ambient";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-bg text-fg">
        <Ambient />
        <Logo />
        <main id="home" className="relative z-[1] mx-auto w-full max-w-3xl px-4 md:px-6 lg:px-0">
          <Hero />
          <TechStack />
          <Projects />
          <Experience />
          <Certifications />
          <QuoteCard />
        </main>
        <div className="relative z-[1]">
          <Footer />
        </div>
        <Dock />
      </div>
    </ThemeProvider>
  );
}
