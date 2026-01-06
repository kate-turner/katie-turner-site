export default function Services() {
    return (
        <section id="services" className="px-10 py-20 ">
            <h2 className="text-center text-3xl mb-12">Services</h2>

            <div className="grid md:grid-cols-3 gap-8">
                {[
                    {
                        title: "Small Business Websites",
                        items: [
                            "Custom Websites",
                            "Shopify Integration",
                            "SEO & Performance",
                        ],
                    },
                    {
                        title: "Web Applications",
                        items: [
                            "React & Next.js",
                            "Dashboards & UI",
                            "API Integration",
                        ],
                    },
                    {
                        title: "Geospatial Solutions",
                        items: [
                            "Interactive Maps",
                            "GIS & Data Visualization",
                            "Location-Based Tools",
                        ],
                    },
                ].map((service) => (
                    <div
                        key={service.title}
                        className="bg-[#faf7f4] p-8 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
                    >
                        <h3 className="text-xl mb-4">{service.title}</h3>
                        <ul className="space-y-2 mb-6">
                            {service.items.map((item) => (
                                <li key={item}>✓ {item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    )
}