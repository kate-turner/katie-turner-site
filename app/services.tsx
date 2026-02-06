"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Websites & Growth Systems",
    description:
      "High-performing marketing websites and engagement systems designed to attract, convert, and retain customers.",
    items: [
      "Custom Marketing Websites & E-commerce",
      "SEO & Performance Optimization",
      "Lead Capture & Conversion Funnels",
      "Email Marketing & Customer Automation",
    ],
  },
  {
    title: "Custom Software & Web Applications",
    description:
      "Purpose-built digital tools that streamline operations, improve user experience, and support business growth.",
    items: [
      "Internal Tools & Business Dashboards",
      "Custom React & Next.js Applications",
      "API & Third-Party Integrations",
      "User Experience & Interface Design",
    ],
  },
  {
    title: "Geospatial & Data Visualization",
    description:
      "Interactive mapping and spatial data experiences that help organizations understand and communicate location-driven insights.",
    items: [
      "Interactive Mapping Experiences",
      "Spatial Data Visualization",
      "Location-Based Digital Tools",
      "Environmental & Outdoor Data Applications",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-neutral-950 text-white pt-8 pb-24 lg:pt-12 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold">
            Services
          </h2>

        </motion.div>

        {/* Service Cards */}
        <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.07]"
            >
              {/* Title */}
              <h3 className="text-xl font-semibold">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm text-neutral-400">
                {service.description}
              </p>

              {/* Bullet List */}
              <ul className="mt-6 space-y-3">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-neutral-300"
                  >
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}