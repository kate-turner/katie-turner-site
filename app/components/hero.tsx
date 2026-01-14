export default function Hero() {
  return (
    <section
    className="relative min-h-[600px] flex items-center bg-cover bg-center"
    style={{ backgroundImage: "url('/usgs.jpg')" }}
    aria-label="Hero section"
  >
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/10" />

    {/* Content */}
    <div className="relative z-10 px-10 py-24 w-full">
      <div className="max-w-2xl">
        <h1
          className="text-5xl md:text-5xl leading-tight mb-6 text-white drop-shadow-lg"
        >
          Frontend Development <br /> & Geospatial Solutions
        </h1>

        <p
          className="text-lg md:text-xl max-w-xl mb-8 text-white drop-shadow-md opacity-0 animate-fade-in-up animation-delay-200"
        >
          Crafting fast, intuitive software and geospatial solutions that help teams and organizations shine.
        </p>
      </div>
    </div>
  </section>
  );
}