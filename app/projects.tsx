type Project = {
    title: string;
    description: string;
    image: string;
    technologies: string;
};

const projects: Project[] = [
    {
        title: "Service Website & Booking Platform",
        description: "A wellness website optimized for user experience, integrated scheduling/payments, and strong SEO.",
        image: "/thequietcurrent.png",
        technologies: "Next.js · UX · Scheduling Integration · Serverless",
    },
    {
        title: "Interactive Mapping Tool",
        description: "Custom geospatial tool for real-time data visualization.",
        image: "/danti.png",
        technologies: "Mapbox, React",
    },
];

type ProjectCardProps = {
    project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
    return (
        <div className="bg-[#faf7f4] rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col">
            <div className="h-64 overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl mb-2">{project.title}</h3>
                <p className="mb-2 flex-1">{project.description}</p>
                <p className="text-sm text-gray-500">{project.technologies}</p>
            </div>
        </div>
    );
};

export default function Projects() {
    return (
        <section id="portfolio" className="px-10 py-20 bg-[#7FAFB1]">
            <h2 className="text-center text-3xl mb-12 text-white">Featured Projects</h2>

            <div className="grid md:grid-cols-2 gap-8">{projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
            ))}</div>
        </section>
    )
}