import Hero from "./components/hero";
import Services from "./services";
import Projects from "./components/projects";
import About from "./components/about";
import ContactForm from "./components/contact-form";
import Navbar from "./components/navbar";

export default function HomePage() {
  return (
    <main className="bg-[#f6f1ec] text-[#3f3a36]">
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <About />
      <ContactForm />

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm text-gray-500">
        © 2026 Katie Turner Dev ·{" "}
        <a
          href="https://www.linkedin.com/in/katie-turner/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#e08a67] transition"
          aria-label="LinkedIn profile"
        >
          LinkedIn
        </a>{" "}
        ·{" "}
        <a
          href="https://github.com/kate-turner"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#e08a67] transition"
          aria-label="GitHub profile"
        >
          GitHub
        </a>{" "}
        · Based in Colorado
      </footer>
    </main>
  );
}


