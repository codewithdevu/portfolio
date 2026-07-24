const SKILL_GROUPS = [
  {
    tag: "languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    tag: "frontend",
    items: [
      "React.js",
      "Next.js 15 (App Router)",
      "Redux Toolkit",
      "Tailwind CSS",
      "Shadcn UI",
      "HTML5",
      "CSS3",
    ],
  },
  {
    tag: "backend-apis",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "JWT Authentication",
      "NextAuth.js",
      "Zod Validation",
    ],
  },
  {
    tag: "data-caching",
    items: ["MongoDB", "Mongoose (Aggregation Pipelines)", "Redis"],
  },
  {
    tag: "devops-streaming",
    items: [
      "Docker",
      "AWS S3",
      "BullMQ (Async Queues)",
      "FFmpeg",
      "HLS Video Transcoding",
      "Cloudinary",
    ],
  },
  {
    tag: "tools",
    items: ["Git", "GitHub", "Postman", "VS Code", "Linux/Bash", "Vercel", "Render"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-[#0A0E14] px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm text-[#F5A623]">// stack.json</p>
        <h2 className="mt-3 font-[Space_Grotesk,sans-serif] text-4xl font-medium tracking-tight text-[#E7EAEE] sm:text-5xl">
          Tools I reach for
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#8A94A3]">
          Grouped the way I actually use them — from the language layer up
          through the infrastructure that keeps a product running.
        </p>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.tag}
              className="rounded-xl border border-[#1E2733] bg-[#10161D] p-6 transition-colors hover:border-[#F5A623]/40"
            >
              <p className="font-mono text-[12px] text-[#4ADE80]">
                <span className="text-[#4A5568]">//</span> {group.tag}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[#1E2733] bg-[#0A0E14] px-2.5 py-1.5 font-mono text-[12px] text-[#E7EAEE]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}