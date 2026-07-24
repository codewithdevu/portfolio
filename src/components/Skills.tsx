"use client"

const ROW_1 = [
  "JavaScript (ES6+)",
  "TypeScript",
  "Python",
  "React.js",
  "Next.js 15",
  "Redux Toolkit",
  "Tailwind CSS",
  "Shadcn UI",
];

const ROW_2 = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS S3",
  "BullMQ",
  "FFmpeg / HLS",
  "Cloudinary",
];

function MarqueeRow({
  items,
  direction,
}: {
  items: string[];
  direction: "left" | "right";
}) {
  const loop = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-2">
      <div
        className={`flex w-max gap-4 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-2 rounded-full border border-[#1E2733] bg-[#10161D] px-5 py-2.5 font-mono text-[13px] text-[#E7EAEE]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="overflow-hidden bg-[#0A0E14] px-6 py-28">
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-mono text-sm text-[#F5A623]">// stack.json</p>
        <h2 className="mt-3 font-[Space_Grotesk,sans-serif] text-4xl font-medium tracking-tight text-[#E7EAEE] sm:text-5xl">
          Technology &amp; Tools
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#8A94A3]">
          Grouped the way I actually use them — from the language layer up
          through the infrastructure that keeps a product running.
        </p>
      </div>

      <div
        className="relative mt-14 flex flex-col gap-4"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <MarqueeRow items={ROW_1} direction="left" />
        <MarqueeRow items={ROW_2} direction="right" />
      </div>

      <style jsx global>{`
        @keyframes marquee-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @keyframes marquee-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-marquee-left {
          animation: marquee-left 28s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 32s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left,
          .animate-marquee-right {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}