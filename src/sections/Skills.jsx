import {
  Database,
  Terminal,
  BrainCircuit,
  Layers,
  MonitorSmartphone,
  Cpu,
  LineChart // Added this icon for the Data Science card
} from "lucide-react";

const skillGroups = [
  {
    title: "AI & GenAI Engineer",
    score: "9/10",
    icon: BrainCircuit,
    skills: ["LangChain & LangGraph", "CrewAI & AutoGen", "RAG Pipelines", "OpenAI & Gemini APIs", "Ollama (Local LLMs)"],
  },
  {
    title: "Machine Learning Engineer",
    score: "8/10",
    icon: Cpu,
    skills: ["TensorFlow & Keras", "ETL Data Pipelines", "Predictive Analytics", "Data Versioning (DVC)", "Model Inference"],
  },
  // NEW: Data Science section added without removing anything else
  {
    title: "Data Scientist",
    score: "8/10",
    icon: LineChart,
    skills: ["Python", "Pandas & NumPy", "Data Visualization", "Statistical Modeling", "Jupyter Notebooks"],
  },
  {
    title: "DevOps & MLOps",
    score: "8/10",
    icon: Terminal,
    skills: ["Docker & Kubernetes", "Jenkins CI/CD", "AWS & GCP", "GitHub Actions", "Automated Testing"],
  },
  {
    title: "Backend Developer",
    score: "8/10",
    icon: Database,
    skills: ["Node.js & Express.js", "FastAPI & Flask", "REST APIs", "Microservices", "JWT & OAuth2"],
  },
  {
    title: "Frontend Engineer",
    score: "8/10",
    icon: MonitorSmartphone,
    skills: ["React & Next.js", "Tailwind CSS", "Angular", "Vite", "Component-Driven UI"],
  },
  {
    title: "Data Systems",
    score: "8/10",
    icon: Layers,
    skills: ["PostgreSQL", "MongoDB", "ChromaDB", "Pinecone", "Redis"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="bg-[#09090b] py-24 font-sans text-white md:py-28">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
            <Layers className="h-4 w-4" />
            <span>Tech Stack & Expertise</span>
          </div>
          
          <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
            Technologies and tools I use to craft exceptional digital experiences, intelligent agents, and scalable pipelines.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              /* h-full and flex-col guarantee uniform height across all boxes in the row */
              className="group flex h-full min-h-[290px] flex-col rounded-[1.5rem] border border-[#262d3d] bg-[#161b26] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/10"
            >
              {/* Card Header */}
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Icon Box */}
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#1e2532] text-blue-400 transition-colors group-hover:text-indigo-400">
                    <group.icon className="h-7 w-7" />
                  </span>
                  <h3 className="text-xl font-bold tracking-wide text-white">
                    {group.title}
                  </h3>
                </div>
                {/* Score Badge */}
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1e2532] text-sm font-bold text-white">
                  {group.score}
                </span>
              </div>
              
              {/* Skill Pills - mt-auto pushes them to the bottom so they always align perfectly */}
              <div className="mt-auto flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#1e2532] px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-[#2a3446] hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};