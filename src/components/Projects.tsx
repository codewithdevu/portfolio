import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    name: "DivyanshTube",
    status: "LIVE",
    pipeline: "upload → queue (BullMQ/Redis) → transcode (FFmpeg) → HLS → CDN",
    description:
      "A scalable video streaming platform with multi-resolution uploads and adaptive playback. Heavy FFmpeg work runs on async Redis/BullMQ queue workers so the API never blocks, and raw video lands in a hybrid AWS S3 + Cloudinary storage layer.",
    highlights: [
      "Adaptive HLS transcoding pipeline (.m3u8 segments)",
      "JWT dual-token auth with refresh rotation",
      "MongoDB aggregation pipelines for analytics + paginated feeds",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Redis", "BullMQ", "AWS S3", "FFmpeg", "HLS"],
    demo: "https://divyansh-tube.vercel.app/",
    code: "https://github.com/codewithdevu/full-stack-project",
  },
  {
    name: "Mystery Message",
    status: "LIVE",
    pipeline: "auth (NextAuth) → verify (Resend OTP) → validate (Zod) → store (Mongo)",
    description:
      "A full-stack anonymous messaging app built on Next.js 15's App Router with end-to-end TypeScript. Credential auth runs through NextAuth with custom Mongoose schemas, and every request is validated with Zod on both client and server.",
    highlights: [
      "Automated email verification + OTP delivery via Resend",
      "Client + server-side Zod schema validation",
      "Real-time message toggling with dashboard toast notifications",
    ],
    stack: ["Next.js 15", "TypeScript", "NextAuth", "MongoDB", "Tailwind CSS", "Zod", "Resend"],
    demo: "https://mystery-message-chi-tan.vercel.app/",
    code: "https://github.com/codewithdevu/Mystery-Message",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0A0E14] px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm text-[#F5A623]">// build-log</p>
        <h2 className="mt-3 font-[Space_Grotesk,sans-serif] text-4xl font-medium tracking-tight text-[#E7EAEE] sm:text-5xl">
          Things I've shipped
        </h2>

        <div className="mt-14 flex flex-col gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.name}
              className="rounded-xl border border-[#1E2733] bg-[#10161D] p-7 transition-colors hover:border-[#F5A623]/40 sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h3 className="font-[Space_Grotesk,sans-serif] text-2xl font-medium text-[#E7EAEE]">
                    {project.name}
                  </h3>
                  <span className="flex items-center gap-1.5 rounded-full bg-[#4ADE80]/10 px-2.5 py-1 font-mono text-[10px] text-[#4ADE80]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                    {project.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-md bg-[#F5A623] px-3.5 py-2 font-mono text-[12px] font-medium text-[#0A0E14] transition-transform hover:-translate-y-0.5"
                  >
                    live demo
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} source on GitHub`}
                    className="flex items-center gap-1.5 rounded-md border border-[#1E2733] px-3.5 py-2 font-mono text-[12px] text-[#E7EAEE] transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
                  >
                    <FaGithub size={13} />
                    code
                  </a>
                </div>
              </div>

              <p className="mt-4 overflow-x-auto whitespace-nowrap rounded-md bg-[#0A0E14] px-3 py-2 font-mono text-[11px] text-[#4ADE80]">
                {project.pipeline}
              </p>

              <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[#8A94A3]">
                {project.description}
              </p>

              <ul className="mt-5 flex flex-col gap-2">
                {project.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-[#B4BCC7]"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F5A623]" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#1E2733] px-2.5 py-1 font-mono text-[11px] text-[#8A94A3]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}