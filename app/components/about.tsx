import Image from "next/image";

export default function About() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Gradient Base */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-white to-indigo-50" />

      {/* Soft Color Glow Accents */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-teal-200/40 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-200/40 blur-[120px] rounded-full" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Image Holder */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-3xl overflow-hidden bg-neutral-200">
              <Image
                src="/profile.jpg"
                alt="Katie Turner portrait"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* subtle frame accent */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full rounded-3xl border border-neutral-200" />
          </div>

          {/* Text Content */}
          <div>
            <h2 className="text-4xl font-semibold mb-6">
              About Me
            </h2>

            <div className="space-y-5 text-lg text-neutral-700 leading-relaxed">
              <p>
                Hi, I’m Katie — a frontend engineer focused on building thoughtful 
                digital systems and spatially inspired tools. I create modern 
                websites, custom software interfaces, and geospatial visualizations 
                designed to help businesses grow and operate more clearly.
              </p>

              <p>
                I’m passionate about crafting technology that feels intuitive, 
                purposeful, and human-centered. I enjoy working at the intersection 
                of design, performance, and data visualization, translating complex 
                ideas into tools people genuinely enjoy using.
              </p>

              <p>
                Outside of development, I spend much of my time in the mountains and 
                on the water.  I’m an avid mountain biker, kite surfer, backcountry 
                skier, and I also practice yoga and work as a craniosacral therapist. 
                These experiences shape how I approach building technology — with 
                curiosity, creativity, and a strong respect for balance and flow.
              </p>

              <p className="font-medium text-neutral-900 pt-4">
                I believe the best digital tools feel natural, supportive, and quietly powerful.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}