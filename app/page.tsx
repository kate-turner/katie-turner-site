import Hero from "./hero";
import Services from "./services";
import Projects from "./projects";
import About from "./about";

export default function HomePage() {
  return (
    <main className="bg-[#f6f1ec] text-[#3f3a36]">
      {/* NAVBAR */}
      <header className="flex items-center justify-between px-10 py-6">
        <span className="text-lg font-semibold">Katie Turner Dev</span>
        <nav className="flex items-center gap-8">
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#about">About</a>
          <button className="bg-[#e08a67] text-white px-4 py-2 rounded-md">
            Book a Call
          </button>
        </nav>
      </header>

      <Hero />
      <Services />
      <Projects />
      <About />

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm text-gray-500">
        © 2026 Katie Turner Dev · LinkedIn · GitHub · Based in Colorado
      </footer>
    </main>
  );
}


