import { BriefcaseBusiness, Compass } from "lucide-react";

// Data extracted directly from your resume
const experiences = [
  {
    company: "Independent / Project-Based",
    role: "AI & Full-Stack Engineer",
    period: "Jan 2025 - Present",
    achievements: [
      "Architecting an autonomous multi-agent conversational system using LangGraph, CrewAI, and FastAPI, achieving 87% task completion accuracy without human intervention.",
      "Developing a local-inference RAG document intelligence system (DocMind) using DeepSeek, ChromaDB, and Streamlit, cutting response latency to sub-2s.",
      "Building microservices-based task dashboards and smart CI/CD deployment pipelines using Docker, Jenkins, and AWS."
    ],
  },
  {
    company: "StudentAI (AutoNurture.AI)",
    role: "Product Intern",
    period: "Jun 2024 - Jul 2024",
    achievements: [
      "Designed and shipped a production FlutterFlow application for an AI-driven virtual agent platform, reducing manual customer follow-up effort by 70% across 3 business clients.",
      "Produced SEO-optimized marketing content and automated workflows, driving a 35% increase in organic traffic within 6 weeks.",
      "Implemented scalable UI/UX architecture patterns based on iterative feedback, contributing to a 20% improvement in user retention metrics post-launch.",
      "Collaborated with a cross-functional team of 8 to accelerate feature delivery cycles by 2 weeks."
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="bg-[#09090b] py-24 font-sans text-white md:py-28">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
            <Compass className="h-4 w-4" />
            <span>Career Journey</span>
          </div>
          <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </div>

        {/* Timeline Container */}
        <div className="relative mx-auto mt-20 max-w-4xl pl-8 md:pl-14">
          {/* Vertical Gradient Line */}
          <div className="absolute bottom-0 left-3 top-0 w-1 rounded-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 md:left-6" />
          
          <div className="space-y-12">
            {experiences.map((item, index) => (
              <article key={index} className="group relative">
                {/* Glowing Timeline Icon */}
                <span className="absolute -left-12 top-6 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-pink-500 shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-transform duration-300 group-hover:scale-110 md:-left-16 md:h-12 md:w-12 md:rounded-2xl">
                  <BriefcaseBusiness className="h-5 w-5 text-white md:h-6 md:w-6" />
                </span>
                
                {/* Experience Card */}
                <div className="rounded-[1.5rem] border border-slate-800 bg-[#0d1117] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_10px_30px_-15px_rgba(168,85,247,0.2)] md:p-8">
                  
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-white md:text-3xl">
                        {item.role}
                      </h3>
                      <p className="mt-2 text-lg font-medium text-indigo-400">
                        {item.company}
                      </p>
                    </div>
                    {/* Period Badge */}
                    <span className="inline-flex w-max rounded-full border border-[#2b1b42] bg-[#1a112c] px-4 py-1.5 text-sm font-semibold text-[#c084fc]">
                      {item.period}
                    </span>
                  </div>

                  {/* Bulleted Achievements */}
                  <ul className="mt-6 flex flex-col gap-3">
                    {item.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3">
                        {/* Custom Bullet Point */}
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                        <span className="text-base leading-relaxed text-slate-400">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};