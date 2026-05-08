import { Download, GraduationCap, User } from "lucide-react";

const educationTimeline = [
  {
    title: "B.Tech in CS (AI & Data Science)",
    place: "Indian Institute of Information Technology (IIIT), Kottayam",
    year: "2022 - 2026",
    description: "Pursuing a specialized engineering degree with a current CGPA of 8.12/10.0. Focused on building scalable AI solutions, machine learning models, and full-stack platforms.",
  },
  {
    title: "Class 12th (Science)",
    place: "Jawahar Navodaya Vidyalaya, Banka • Bihar",
    year: "2020 - 2022",
    description: "Completed higher secondary education with a strong foundational focus on Science, Mathematics, and logical problem-solving.",
  },
];

export const About = () => {
  return (
    <section id="about" className="bg-[#111115] py-24 font-sans text-white md:py-28">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
            <User className="h-4 w-4" />
            <span>Get to know me</span>
          </div>
          
          <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            About{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-400 md:text-lg">
            I&apos;m a Computer Science undergraduate at{" "}
            <span className="font-semibold text-slate-200">IIIT Kottayam</span>,
            specializing in{" "}
            <span className="font-semibold text-slate-200">
              Artificial Intelligence & Data Science
            </span>
            . I build scalable AI solutions and contribute to impactful projects
            with clean code and efficient system architecture.
          </p>

          {/* Styled Resume Button */}
          <a 
            href="/PRIYANKA_KUMARI.pdf" 
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#9333ea] to-[#ec4899] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:opacity-90"
          >
            <Download className="h-5 w-5" />
            View Resume
          </a>
        </div>

        {/* Education Timeline Container */}
        <div className="relative mx-auto mt-20 max-w-4xl pl-8 md:pl-14">
          {/* Vertical Gradient Line */}
          <div className="absolute bottom-0 left-3 top-0 w-1 rounded-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 md:left-6" />
          
          <div className="space-y-12">
            {educationTimeline.map((item, index) => (
              <article key={index} className="group relative">
                {/* Glowing Timeline Icon */}
                <span className="absolute -left-12 top-6 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-pink-500 shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-transform duration-300 group-hover:scale-110 md:-left-16 md:h-12 md:w-12 md:rounded-2xl">
                  <GraduationCap className="h-5 w-5 text-white md:h-6 md:w-6" />
                </span>
                
                {/* Education Card */}
                <div className="rounded-[1.5rem] border border-[#262d3d] bg-[#161b26] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_10px_30px_-15px_rgba(168,85,247,0.2)] md:p-8">
                  
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white md:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base font-medium text-indigo-400">
                        {item.place}
                      </p>
                    </div>
                    {/* Year Badge */}
                    <span className="inline-flex w-max rounded-full border border-[#2b1b42] bg-[#1a112c] px-4 py-1.5 text-sm font-semibold text-[#c084fc]">
                      {item.year}
                    </span>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                  
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};