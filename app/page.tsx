import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center mb-12">
      <div className="inline-block bg-[#FFD93D] border-2 border-black px-6 py-3 -rotate-2 shadow-[4px_4px_0px_#000]">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl md:text-3xl font-extrabold tracking-tight text-black">
          {children}
        </h2>
      </div>
    </div>
  );
}

function NeoCard({
  children,
  className = "",
  bg = "bg-white",
}: {
  children: React.ReactNode;
  className?: string;
  bg?: string;
}) {
  return (
    <Card
      className={`${bg} border-[3px] border-black shadow-[8px_8px_0px_#000] transition-all duration-200 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[10px_10px_0px_#000] ${className}`}
    >
      {children}
    </Card>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF7]">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-white min-h-[80vh] min-h-screen flex items-center">
        {/* Pink vertical bar — flush left edge, no rotation */}
        <div
          className="absolute z-0 top-0 left-0 w-[50px] h-full bg-[#FF1E8E]"
        />
        {/* Cyan diagonal stripe — separated from pink by white gap */}
        <div
          className="absolute z-[1] top-[-10%] left-[120px] w-[200px] h-[130%] bg-[#00DFFC] rotate-[12deg] origin-top-left"
        />
        {/* Yellow diagonal stripe — right side */}
        <div
          className="absolute z-0 top-[-10%] right-[-20px] w-[220px] h-[130%] bg-[#FFD93D] -rotate-[12deg] origin-top-right"
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-8 md:px-16 lg:px-24 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16 items-center">
          {/* Left column: Content */}
          <div>
            {/* Name — clean solid black, single line */}
            <h1 className="whitespace-nowrap font-[family-name:var(--font-space-grotesk)] text-6xl md:text-7xl font-extrabold tracking-tight text-black mb-6">
              HARSHAL KAMBLE
            </h1>

            {/* Subtitle */}
            <div className="space-y-1">
              <p className="text-xl font-medium text-black">
                Software Engineer &bull; AI/ML &bull; Building in Public
              </p>
              <p className="text-xl font-medium text-black">
                (MS Data Science @ GSU)
              </p>
            </div>

            {/* Description card */}
            <div className="mt-8 max-w-md bg-white border-[3px] border-black shadow-[8px_8px_0px_#000] p-5">
              <p className="text-base leading-relaxed">
                Building AI agents, RAG systems &amp; data tools. Shipped
                ResumeAI Pro live.
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                className="bg-[#FF1E8E] text-white border-[3px] border-black shadow-[6px_6px_0px_#000] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] px-6 py-3 font-bold uppercase tracking-wide"
              >
                <a href="#projects">WATCH MY BUILDS</a>
              </Button>
              <Button
                asChild
                variant="neutral"
                className="border-[3px] border-black shadow-[6px_6px_0px_#000] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] px-6 py-3 font-bold uppercase tracking-wide"
              >
                <a href="#experience">VIEW WORK</a>
              </Button>
            </div>
          </div>

          {/* Right column: Profile photo + floating badges */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px]">
              {/* Profile photo blob */}
              <div
                className="animate-float w-full h-full rounded-[55%_45%_50%_50%/60%_40%_55%_45%] border-[8px] border-[#FF1E8E] overflow-hidden bg-gray-100"
                style={{ animation: "float 3s ease-in-out infinite" }}
              >
                <Image
                  src="/photo.jpg"
                  alt="Harshal Kamble"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>

              {/* Floating circular badge stickers */}
              <div
                className="animate-float absolute -top-2 -left-2 w-14 h-14 rounded-full bg-[#00DFFC] border-[3px] border-black flex items-center justify-center text-2xl shadow-[4px_4px_0px_#000] rotate-[-8deg]"
                style={{ animation: "float 3s ease-in-out infinite" }}
              >
                💼
              </div>
              <div
                className="animate-float absolute -top-2 -right-2 w-14 h-14 rounded-full bg-[#FFD93D] border-[3px] border-black flex items-center justify-center text-2xl shadow-[4px_4px_0px_#000] rotate-[12deg]"
                style={{ animation: "float 3.5s ease-in-out infinite 0.5s" }}
              >
                🚀
              </div>
              <div
                className="animate-float absolute top-1/2 -translate-y-1/2 -left-6 w-12 h-12 rounded-full bg-[#B4FF00] border-[3px] border-black flex items-center justify-center text-xl shadow-[4px_4px_0px_#000] rotate-[-5deg]"
                style={{ animation: "float 4s ease-in-out infinite 1s" }}
              >
                ⚡
              </div>

              {/* Stacked pills below photo */}
              <div className="flex flex-col items-end gap-2 mt-6">
                <span className="inline-block bg-[#00DFFC] border-2 border-black px-4 py-2 text-sm font-bold shadow-[3px_3px_0px_#000]">
                  ✨ Open to opportunities
                </span>
                <span className="inline-block bg-[#FFD93D] border-2 border-black px-4 py-2 text-sm font-bold shadow-[3px_3px_0px_#000]">
                  📍 Atlanta, GA
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT_ME ===== */}
      <section className="px-4 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <SectionHeader>ABOUT_ME</SectionHeader>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <NeoCard bg="bg-[#FFD93D]" className="rotate-[-1deg]">
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-space-grotesk)] text-xl font-extrabold">
                  🎓 Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-bold text-lg">Georgia State University</p>
                <p className="text-sm mt-1">MS Data Science & Analytics</p>
                <p className="text-sm">GPA 3.97 / 4.0</p>
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs mt-2 font-bold">
                  2024 - 2025
                </p>
              </CardContent>
            </NeoCard>

            <NeoCard bg="bg-[#00DFFC]" className="rotate-[1deg]">
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-space-grotesk)] text-xl font-extrabold">
                  💼 Current Role
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-bold text-lg">Amazon</p>
                <p className="text-sm mt-1">Software / AI Engineer</p>
                <p className="text-sm">Atlanta, GA</p>
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs mt-2 font-bold">
                  Mar 2026 - Present
                </p>
              </CardContent>
            </NeoCard>

            <NeoCard bg="bg-[#FF1E8E]" className="rotate-[-1deg] text-white">
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-space-grotesk)] text-xl font-extrabold text-white">
                  🚀 Builder
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-bold text-lg">ResumeAI Pro</p>
                <p className="text-sm mt-1">Live AI Product</p>
                <p className="text-sm">Hundreds of users</p>
              </CardContent>
            </NeoCard>
          </div>
        </div>
      </section>

      {/* ===== WORK_I'M_PROUD_OF ===== */}
      <section className="px-4 py-16 md:py-20 bg-[#F5F0E8]">
        <div className="max-w-6xl mx-auto">
          <SectionHeader>WORK_I&apos;M_PROUD_OF</SectionHeader>

          <NeoCard bg="bg-white" className="mb-8">
            <CardContent className="pt-6">
              <p className="text-xl md:text-2xl font-bold leading-relaxed font-[family-name:var(--font-space-grotesk)] text-center">
                &ldquo;I&apos;m a builder who thrives in early-stage, ambiguous
                environments. I like owning problems end-to-end — going from a
                vague idea to something real that people actually use.&rdquo;
              </p>
            </CardContent>
          </NeoCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <NeoCard bg="bg-[#FF1E8E]" className="text-white">
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-space-grotesk)] text-xl font-extrabold text-white">
                  💡 Core Principle
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed">
                  &ldquo;With AI, we can not just ship work, but also make it
                  testable and observable. That combination is magical.&rdquo;
                </p>
              </CardContent>
            </NeoCard>

            <NeoCard bg="bg-black" className="text-white border-black">
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-space-grotesk)] text-xl font-extrabold text-white">
                  🎯 What Drives Me
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-base">
                  <li>&bull; End-to-end ownership</li>
                  <li>&bull; Shipping fast</li>
                  <li>&bull; Tools that compound</li>
                  <li>&bull; Engineering quality over hype</li>
                </ul>
              </CardContent>
            </NeoCard>
          </div>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="px-4 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <SectionHeader>PROJECTS</SectionHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                color: "#FF1E8E",
                emoji: "⚡",
                title: "ResumeAI Pro",
                subtitle: "Solo Build • LIVE",
                desc: "AI tool that rewrites resumes for ATS systems. Built solo, used by hundreds of grads.",
                tags: ["PYTHON", "FASTAPI", "OPENAI", "RAILWAY"],
                url: "https://resume-ai-pro-production.up.railway.app",
              },
              {
                color: "#00DFFC",
                emoji: "🧠",
                title: "ChatDesk AI",
                subtitle: "Python • Desktop App",
                desc: "Tkinter desktop client for ChatGPT with model selection and TTS.",
                tags: ["PYTHON", "TKINTER", "OPENAI API"],
                url: "https://github.com/Harshalk2002/ChatDesk-AI",
              },
              {
                color: "#FFD93D",
                emoji: "🎯",
                title: "GSU Official ChatBot",
                subtitle: "RAG • Production",
                desc: "RAG-powered chatbot answering course questions for Georgia State students.",
                tags: ["LANGCHAIN", "RAG", "VECTOR DB"],
                url: "https://github.com/Harshalk2002/GENAI_003_PROJECT_02",
              },
              {
                color: "#B4FF00",
                emoji: "🚀",
                title: "Agentic Data Tools",
                subtitle: "BUILDING",
                desc: "LLM agents that conduct end-to-end data analyses over real warehouses. WIP.",
                tags: ["LANGGRAPH", "MCP", "ANTHROPIC"],
                url: null,
              },
            ].map((project) => {
              const cardContent = (
                <NeoCard key={project.title} bg="bg-white" className={`overflow-hidden h-full flex flex-col${project.url ? " cursor-pointer" : ""}`}>
                  {/* Color stripe */}
                  <div
                    className="h-3 w-full"
                    style={{ backgroundColor: project.color }}
                  />
                  <CardHeader className="relative">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-full border-[3px] border-black flex items-center justify-center text-2xl shrink-0"
                        style={{ backgroundColor: project.color }}
                      >
                        {project.emoji}
                      </div>
                      <div>
                        <CardTitle className="font-[family-name:var(--font-space-grotesk)] text-lg font-extrabold">
                          {project.title}
                        </CardTitle>
                        <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-black/60">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-sm leading-relaxed mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold bg-[#FFD93D] text-black border-2 border-black px-2 py-0.5"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    {project.url ? (
                      <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold mt-auto pt-4 group-hover:text-[#FF1E8E] group-hover:underline">
                        View Project →
                      </p>
                    ) : (
                      <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold mt-auto pt-4 text-black/40">
                        Coming soon →
                      </p>
                    )}
                  </CardContent>
                </NeoCard>
              );

              return project.url ? (
                <a key={project.title} href={project.url} target="_blank" rel="noopener noreferrer" className="group h-full">
                  {cardContent}
                </a>
              ) : (
                <div key={project.title} className="h-full">{cardContent}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== WORK_EXPERIENCE ===== */}
      <section id="experience" className="px-4 py-16 md:py-20 bg-[#F5F0E8]">
        <div className="max-w-6xl mx-auto">
          <SectionHeader>WORK_EXPERIENCE</SectionHeader>
          <div className="space-y-8">
            {[
              {
                company: "Amazon",
                role: "Business Analyst II",
                location: "Atlanta, GA",
                date: "March 2026 – Present",
                subcategories: [
                  {
                    emoji: "📊",
                    name: "Analytics Engineering & Reporting Infrastructure",
                    bullets: [
                      "Re-engineered legacy SQL pipeline supporting high-volume reporting workflow, reducing runtime by 60% and stabilizing dashboard refreshes for 50+ cross-functional stakeholders",
                      "Built automated data ingestion workflows saving the analytics team 10+ hours per week",
                      "Standardized 8+ core performance metrics with product and operations leaders, reducing insight delivery from 2 days to under 1 hour",
                    ],
                    tech: "Python, SQL, QuickSight, AWS Redshift, ETL",
                  },
                  {
                    emoji: "🤝",
                    name: "Cross-Functional Stakeholder Partnership",
                    bullets: [
                      "Partnered with PMs, SDEs, and Finance to define data elements, SLAs, and metric ownership across 50+ teams",
                      "Designed self-service QuickSight dashboards reducing ad-hoc analyst requests by 70%",
                      "Translated complex business questions into scalable analytical solutions",
                    ],
                    tech: "QuickSight, SQL, Stakeholder Management",
                  },
                ],
              },
              {
                company: "Shepherd Center",
                role: "Business Analyst",
                location: "Atlanta, GA",
                date: "Aug 2025 – Dec 2025",
                bullets: [
                  "Built dashboards tracking how users moved through 5 service lines, reducing reporting cycles by 35% and surfacing where people dropped off",
                  "Developed and deployed predictive models reaching 81% accuracy in flagging bottlenecks, improving operational efficiency by 12%",
                  "Ran diagnostic analysis and communicated findings clearly to non-technical stakeholders",
                ],
              },
              {
                company: "Amazon",
                role: "Software Engineer Intern",
                location: "Dallas, TX",
                date: "May 2025 – Aug 2025",
                bullets: [
                  "Contributed to high-scale backend Python and SQL services across a multi-module codebase serving 150+ fulfillment sites",
                  "Led automation of real-time data pipelines, doubling refresh cadence to 4x daily and cutting decision latency by 80%",
                  "Engineered modular ETL services in Airflow with retry logic, failure alerting, and test coverage",
                  "Designed testing frameworks using Pytest, reducing pipeline failures across releases",
                  "Participated in agile sprints, code reviews, and on-call rotation",
                ],
              },
              {
                company: "Better Business Bureau",
                role: "Business Intelligence Engineer",
                location: "Atlanta, GA",
                date: "Aug 2024 – Dec 2024",
                subcategories: [
                  {
                    emoji: "🤖",
                    name: "AI / Applied ML",
                    bullets: [
                      "Analyzed behavioral and engagement data across 200M+ annual visits, building classification models reaching 81% accuracy to prioritize fixes",
                      "Architected AI-driven query systems using Vector Databases and RAG pipelines, enabling natural-language access to organizational data",
                      "Led prompt optimization strategies, improving LLM response quality from 36% to 77% in production",
                    ],
                    tech: "LLM APIs, RAG Pipelines, Vector Databases, LangChain, Pinecone",
                  },
                  {
                    emoji: "🧠",
                    name: "Model Fine-Tuning & Evaluation",
                    bullets: [
                      "Fine-tuned LLaMA-2, Mistral, and GPT-3.5 with LoRA/QLoRA on 50,000+ records for domain-specific tasks",
                      "Designed eval harnesses with LLM-as-judge and golden test sets, enabling automated regression checks before deployment",
                      "Integrated training pipelines into CI/CD workflows for seamless model rollouts",
                    ],
                    tech: "PyTorch, Hugging Face, LoRA/QLoRA, MLflow",
                  },
                  {
                    emoji: "⚙️",
                    name: "Production ML Engineering",
                    bullets: [
                      "Deployed FastAPI microservices serving PyTorch models at sub-100ms latency, processing 500+ daily requests",
                      "Built end-to-end ML pipelines with cross-validation, feature engineering, and automated monitoring",
                    ],
                    tech: "FastAPI, PyTorch, Docker, AWS SageMaker",
                  },
                ],
              },
              {
                company: "TDK Electronics",
                role: "Software Engineer",
                location: "Bengaluru, India",
                date: "Jul 2023 – Jul 2024",
                bullets: [
                  "Built backend automation services across 80+ business units, improving system efficiency by 20%",
                  "Designed REST APIs and ETL pipelines orchestrated with Airflow, reducing pipeline failures by 45%",
                  "Engineered demand forecasting models (PyTorch, XGBoost, ARIMA), achieving 15% lift in opportunity identification",
                  "Developed TensorFlow-based recommendation engine driving 25% increase in cross-sell revenue",
                ],
              },
            ].map((job, i) => (
              <NeoCard key={i} bg="bg-white">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <CardTitle className="font-[family-name:var(--font-space-grotesk)] text-xl font-extrabold">
                        {job.company}
                      </CardTitle>
                      <p className="font-[family-name:var(--font-jetbrains-mono)] text-sm font-bold mt-1 text-[#FF1E8E]">
                        {job.role}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0">
                      <span className="inline-block bg-[#FFD93D] border-2 border-black px-3 py-1 text-xs font-bold font-[family-name:var(--font-jetbrains-mono)]">
                        {job.location}
                      </span>
                      <span className="inline-block bg-[#FFD93D] border-2 border-black px-3 py-1 text-xs font-bold font-[family-name:var(--font-jetbrains-mono)]">
                        {job.date}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border-t border-black/10 my-0 mb-4" />
                  {"subcategories" in job && job.subcategories ? (
                    <div className="space-y-6">
                      {job.subcategories.map((sub, j) => (
                        <div key={j}>
                          <span className="inline-block bg-[#00DFFC] border-[3px] border-black px-4 py-2 font-bold text-sm shadow-[3px_3px_0px_#000] -rotate-1 mb-3">
                            {sub.emoji} {sub.name}
                          </span>
                          <ul className="space-y-2 mt-2">
                            {sub.bullets.map((bullet, k) => (
                              <li key={k} className="flex items-start gap-2 text-sm leading-relaxed">
                                <span className="text-[#FF1E8E] font-bold shrink-0 mt-0.5">▸</span>
                                {bullet}
                              </li>
                            ))}
                          </ul>
                          <p className="text-xs font-bold mt-3">
                            Tech Stack:{" "}
                            <span className="font-[family-name:var(--font-jetbrains-mono)]">
                              {sub.tech}
                            </span>
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {("bullets" in job ? job.bullets : []).map((bullet, k) => (
                        <li key={k} className="flex items-start gap-2 text-sm leading-relaxed">
                          <span className="text-[#FF1E8E] font-bold shrink-0 mt-0.5">▸</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </NeoCard>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECH_STACK ===== */}
      <section className="px-4 py-16 md:py-20 bg-[#B4FF00]">
        <div className="max-w-6xl mx-auto">
          <SectionHeader>TECH_STACK</SectionHeader>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "PYTHON", bg: "bg-[#FFD93D]" },
              { label: "TYPESCRIPT", bg: "bg-[#00DFFC]" },
              { label: "FASTAPI", bg: "bg-white" },
              { label: "PYTORCH", bg: "bg-[#FF1E8E] text-white" },
              { label: "TENSORFLOW", bg: "bg-[#FFD93D]" },
              { label: "LANGCHAIN", bg: "bg-[#B19CD9]" },
              { label: "LANGGRAPH", bg: "bg-[#00DFFC]" },
              { label: "OPENAI API", bg: "bg-white" },
              { label: "ANTHROPIC API", bg: "bg-[#FFD93D]" },
              { label: "MCP", bg: "bg-[#FF1E8E] text-white" },
              { label: "RAG", bg: "bg-[#B19CD9]" },
              { label: "VECTOR DBS", bg: "bg-[#00DFFC]" },
              { label: "PINECONE", bg: "bg-white" },
              { label: "FAISS", bg: "bg-[#FFD93D]" },
              { label: "AWS", bg: "bg-[#FF1E8E] text-white" },
              { label: "DOCKER", bg: "bg-[#00DFFC]" },
              { label: "KUBERNETES", bg: "bg-[#B19CD9]" },
              { label: "POSTGRESQL", bg: "bg-white" },
              { label: "SNOWFLAKE", bg: "bg-[#FFD93D]" },
              { label: "GIT", bg: "bg-[#00DFFC]" },
            ].map((tech) => (
              <span
                key={tech.label}
                className={`${tech.bg} font-[family-name:var(--font-jetbrains-mono)] text-sm font-bold px-4 py-2 border-[3px] border-black shadow-[4px_4px_0px_#000] inline-block whitespace-nowrap`}
              >
                {tech.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GET_IN_TOUCH ===== */}
      <section className="px-4 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <SectionHeader>GET_IN_TOUCH</SectionHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href="https://linkedin.com/in/harshal-kamble-428b201b3"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <NeoCard bg="bg-[#00DFFC]" className="text-center aspect-square flex items-center justify-center">
                <CardContent className="flex flex-col items-center justify-center h-full gap-2">
                  <span className="text-4xl">💼</span>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-extrabold">
                    LinkedIn
                  </p>
                  <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold">
                    @harshal-kamble
                  </p>
                </CardContent>
              </NeoCard>
            </a>

            <a
              href="https://github.com/Harshalk2002"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <NeoCard bg="bg-[#B19CD9]" className="text-center aspect-square flex items-center justify-center">
                <CardContent className="flex flex-col items-center justify-center h-full gap-2">
                  <span className="text-4xl">💻</span>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-extrabold">
                    GitHub
                  </p>
                  <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold">
                    @Harshalk2002
                  </p>
                </CardContent>
              </NeoCard>
            </a>

            <a href="mailto:harshalkamble2511@gmail.com" className="block">
              <NeoCard bg="bg-[#FFD93D]" className="text-center aspect-square flex items-center justify-center">
                <CardContent className="flex flex-col items-center justify-center h-full gap-2">
                  <span className="text-4xl">📧</span>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-extrabold">
                    Email
                  </p>
                  <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold break-all">
                    harshalkamble2511
                  </p>
                </CardContent>
              </NeoCard>
            </a>

            <a
              href="https://x.com/HarshalK2002"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <NeoCard bg="bg-[#FF1E8E]" className="text-center text-white aspect-square flex items-center justify-center">
                <CardContent className="flex flex-col items-center justify-center h-full gap-2">
                  <span className="text-4xl">🐦</span>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-extrabold">
                    X / Twitter
                  </p>
                  <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold">
                    @HarshalK2002
                  </p>
                </CardContent>
              </NeoCard>
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t-[3px] border-black bg-white px-4 py-8">
        <p className="text-center font-[family-name:var(--font-jetbrains-mono)] text-sm font-bold">
          &copy; 2026 Harshal Kamble &bull; Atlanta, GA &bull; Built with
          NeoBrutalism ⚡
        </p>
      </footer>
    </div>
  );
}
