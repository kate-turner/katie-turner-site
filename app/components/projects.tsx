import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      category: "Business Website & Digital Platform",
      title: "Holistic Wellness Website",
      description:
        "Designed and built high-performance website focused on clarity, client experience, and search visibility.",
      tech: ["Next.js", "SEO Optimization", "Booking Integration"],
      result:
        "Improved client booking flow and increased organic discovery.",
      image: "/thequietcurrent.png",
    },
    {
      category: "Geospatial Software & Spatial Data Visualization",
      title: "Interactive Spatial Risk Analysis Interface",
      description:
        "An interactive geospatial tool featuring custom map layers, satellite imagery, and advanced visualizations to support AI-powered spatial risk analysis",
      tech: ["Mapbox", "GIS", "Data Visualization"],
      result:
        "Translated complex spatial datasets into intuitive, interactive visual tools that improved user exploration and decision-making",
      image: "/danti.png",
    },
  ];

  return (
    <section className="relative py-28 overflow-hidden" id="projects">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900" />

      <div className="relative max-w-5xl mx-auto px-6 text-white">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <h2 className="text-4xl font-semibold mb-4">
            Selected Projects
          </h2>
          <p className="text-lg text-white/70">
            Real solutions built to help businesses grow and streamline operations.
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-20">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition"
            >
              {/* Screenshot */}
              <div className="relative w-full h-[260px] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover hover:scale-105 transition duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-10">
                <p className="text-sm text-white/60 mb-3">
                  {project.category}
                </p>

                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-white/80 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-sm px-3 py-1 bg-white/10 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}