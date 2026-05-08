import { useState } from "react";
import { 
  ArrowUpRight, 
  Eye, 
  Sparkles, 
  X, 
  Calendar, 
  Tag, 
  Code2, 
  ExternalLink, 
  Github,
  Layers // <-- Added this icon for the Overview section
} from "lucide-react";

const projects = [
  {
    title: "DocMind",
    description: "Conversational AI assistant enabling natural language dialogue over uploaded documents using local inference.",
    date: "Jan 2025",
    image: "/projects/docmind.jpg",
    tags: ["Python", "LangChain", "ChromaDB", "Ollama", "Streamlit"],
    category: "ai",
    details: "Built a conversational AI assistant that enables natural language dialogue over uploaded documents (PDFs, DOCX, TXT). Implemented a ReAct-style reasoning loop using LangChain agents, reducing irrelevant responses by 74%. Integrated DeepSeek LLM via Ollama for fully local, zero-cost inference, benchmarking at sub-2s response latency. Built an automated ingestion pipeline that chunks, embeds, and updates ChromaDB indexes automatically.",
    // demoLink: "#",
    repoLink: "https://github.com/Priyanka9127/DocMind-AI-Powered-Document-Intelligence"
  },
  {
    title: "Multi-Agent Research Platform",
    description: "Autonomous conversational system using LangGraph and CrewAI with specialized agents for context-aware responses.",
    date: "Jan 2025",
    image: "/projects/multi-agent.jpg",
    tags: ["Python", "LangGraph", "FastAPI", "CrewAI", "Docker", "ChromaDB", "AWS"],
    category: "ai",
    details: "Architected an autonomous multi-agent conversational system using LangGraph and CrewAI with 5 specialized agents (Planner, Researcher, Critic, Synthesizer, Writer). Built a persistent conversational memory module using ChromaDB and Redis to recall dialogue context across sessions. Engineered a dynamic NLU tool-use layer that autonomously interprets user intent, containerized with Docker for one-command deployment on AWS.",
    // demoLink: "#",
    repoLink: "https://github.com/Priyanka9127/Multi-Agent-Research-Assistant"
  },
  {
    title: "Autonomous HR Agent",
    description: "LLM-powered interface allowing managers to query HR data in plain English and generate real-time compliance reports.",
    date: "May 2024",
    image: "/projects/hr-agent.jpg",
    tags: ["React", "Node.js", "MongoDB", "LangChain", "Docker", "Express"],
    category: "web",
    details: "Built a full-stack React + Node.js application with a responsive UI allowing managers to query HR data in plain English. Designed a RESTful API layer with Express.js integrating an LLM-powered intent engine (LangChain) that auto-generates compliance reports. Implemented JWT authentication and RBAC across 4 permission tiers, and containerized the full stack with Docker via GitHub Actions CI/CD.",
    // demoLink: "#",
    repoLink: "https://github.com/Priyanka9127/Autonomous-HR-Agent"
  },
  {
    title: "DeployGate Pipeline",
    description: "Smart CI/CD pipeline with conditional ML model deployment and automated artifact tracking for reproducible MLOps.",
    date: "2025",
    image: "/projects/deploygate.jpg",
    tags: ["Jenkins", "Docker", "Python", "GitHub Actions"],
    category: "data",
    details: "Built and self-hosted a custom Jenkins server inside Docker to support end-to-end ML workload execution. Designed a multi-stage Jenkinsfile pipeline covering environment setup, model training, metrics extraction, and baseline comparisons. Implemented conditional Docker image builds and post-build artifact archiving, making model binaries downloadable from the Jenkins UI.",
    // demoLink: "#",
    repoLink: "https://github.com/Priyanka9127"
  },
  {
    title: "Microservices Dashboard",
    description: "Docker-first, microservices-based task management platform with an API Gateway and component-driven React UI.",
    date: "Mar 2025",
    image: "/projects/microservices.jpg",
    tags: ["React", "Node.js", "Docker", "Tailwind CSS", "MongoDB"],
    category: "web",
    details: "Architected a Docker-first, microservices-based task management platform with three independently containerized services (Auth, Task, Notification). Built a component-driven React frontend with Next.js SSR, achieving 40% faster initial page loads. Designed a Node.js + Express API Gateway that routes requests, enforces JWT authentication, validates payloads, and handles rate limiting.",
    // demoLink: "#",
    repoLink: "https://github.com/Priyanka9127"
  },
  {
    title: "Version Vault",
    description: "DVC-based data versioning and reproducible ML pipeline using AWS S3 and GitHub Actions.",
    date: "2025",
    image: "/projects/versionvault.jpg",
    tags: ["DVC", "AWS S3", "Docker", "GitHub Actions", "Python"],
    category: "data",
    details: "Implemented DVC-based data versioning for the California Housing dataset on AWS S3, ensuring Git stores only lightweight metadata. Built a GitHub Actions workflow that pulls the versioned dataset, trains the regression model, and conditionally builds and pushes a Docker image based on RMSE improvements.",
    // demoLink: "#",
    repoLink: "https://github.com/Priyanka9127"
  },
];

const filters = ["All", "Web", "Data", "Ai"];

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projects.filter((project) =>
    activeFilter === "All" ? true : project.category.toLowerCase() === activeFilter.toLowerCase()
  );

  return (
    <section id="projects" className="bg-[#111115] py-24 font-sans text-white md:py-28">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#2b1b42] bg-[#1a112c] px-4 py-1.5 text-sm font-medium text-[#c084fc]">
            <Sparkles className="h-4 w-4" />
            <span>Featured Work</span>
          </div>

          <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
            A selection of projects highlighting my skills in software engineering, AI automation, and system architecture.
          </p>

          {/* Interactive Filters */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25"
                    : "border border-slate-700 bg-[#161722] text-slate-400 hover:border-slate-500 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mx-auto mt-16 grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-slate-800 bg-[#0d0e15] transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/30 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.15)]"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/600x400?text=Project+Preview" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e15] to-transparent opacity-80" />
                <span className="absolute bottom-4 left-4 rounded-full border border-slate-700 bg-[#0d0e15]/80 px-4 py-1 text-sm font-medium uppercase text-slate-300 backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              {/* Content Area */}
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="text-xl font-bold text-white md:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400 md:text-base">
                  {project.description}
                </p>

                {/* Smart Tags Logic */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#3b3263] bg-[#1e1a38] px-3 py-1.5 text-xs font-medium text-[#c084fc]"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="rounded-full border border-[#3b3263] bg-[#1e1a38] px-3 py-1.5 text-xs font-medium text-[#c084fc]">
                      +{project.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* View Details Button */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="mt-8 flex w-max items-center gap-2 text-sm font-semibold text-[#c084fc] transition-colors hover:text-[#d8b4fe]"
                >
                  <Eye className="h-4 w-4" />
                  View Details
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* --- PROJECT MODAL OVERLAY --- */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedProject(null)}
          />
          
          <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.5rem] border border-[#262d3d] bg-[#0b0f19] shadow-2xl animate-in zoom-in-95 duration-200">
            
            {/* Top Gradient Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 p-4 md:px-8 md:py-5">
              <div className="flex flex-wrap items-center gap-4">
                <h3 className="flex items-center gap-2 text-xl font-bold text-white md:text-2xl">
                  <Sparkles className="h-5 w-5" />
                  {selectedProject.title}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-md">
                    <Calendar className="h-3.5 w-3.5" />
                    {selectedProject.date}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium uppercase backdrop-blur-md">
                    <Tag className="h-3.5 w-3.5" />
                    {selectedProject.category}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/40"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 md:p-8">
              
              {/* Large Image Banner */}
              <div className="mb-8 overflow-hidden rounded-xl border border-slate-800 bg-[#161b26]">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="h-50 w-full object-cover md:h-125"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/800x400?text=Project+Image" }}
                />
              </div>

              {/* NEW: Overview Section */}
              <div className="mb-8">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-lg">
                    <Layers className="h-5 w-5" />
                  </span>
                  <h4 className="text-xl font-bold text-white">Overview</h4>
                </div>
                <p className="text-base leading-relaxed text-slate-300">
                  {selectedProject.description}
                </p>
              </div>

              {/* Project Details Box */}
              <div className="rounded-xl border border-slate-800 bg-[#121622] p-6">
                <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/20 text-pink-400">
                    <Code2 className="h-4 w-4" />
                  </span>
                  Project Details
                </h4>
                <p className="text-sm leading-relaxed text-slate-300 md:text-base">
                  {selectedProject.details}
                </p>
              </div>

              {/* Technologies Used */}
              <div className="mt-8">
                <h4 className="mb-4 text-sm font-bold tracking-wider text-pink-400 uppercase">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {selectedProject.tags.map((tech) => (
                    <span 
                      key={tech} 
                      className="rounded-full border border-slate-700 bg-[#1a1f2e] px-4 py-1.5 text-sm font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-10 flex flex-wrap gap-4">
                {/* <a 
                  href={selectedProject.demoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-purple-500/20 transition-all hover:opacity-90"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a> */}
                <a 
                  href={selectedProject.repoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-slate-700 bg-[#1a1f2e] px-6 py-2.5 text-sm font-bold text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  View Code
                </a>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};