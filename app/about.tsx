export default function About() {
    return (
        <section
            id="about"
            className="px-10 py-20"
        >
            <div className="max-w-4xl mx-auto bg-[#e0e8e6] p-10 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.08)] grid md:grid-cols-2 gap-8 items-center">
                <div className="relative w-full flex items-center justify-center">
                    <img
                        src="/profile.jpg"
                        alt="Katie Turner"
                        className="h-64 w-64 rounded-full object-cover object-[center_30%] shadow-lg ring-4 ring-white/50 sm:h-72 sm:w-72"
                    />
                </div>
                <p className="text-lg text-black">
                    I’m <strong>Katie Turner</strong>, a frontend developer with a
                    passion for creating user-friendly and data-driven web
                    applications. Based in Colorado, I work with clients worldwide
                    to deliver exceptional digital solutions.
                </p>
            </div>
        </section>
    )
}