const skills = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion"] },
  { label: "Backend", items: ["Node.js", "Express", "Prisma"] },
  { label: "Data", items: ["PostgreSQL", "Neon"] },
  { label: "Payments", items: ["M-Pesa Daraja", "Pesapal", "Africa's Talking SMS"] },
  { label: "Deploy", items: ["Vercel", "Render", "Docker"] },
];

export default function About() {
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-6xl">
          I build the whole product, from screen to database.
        </h2>
        <p className="mt-7 text-lg leading-relaxed text-ink/80 md:text-xl">
          I&apos;m a software developer in Kiambu, Kenya, finishing a BSc in
          Software Development. I design and code complete web systems: the
          interface, the API, the database and the payments.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-ink/80 md:text-xl">
          I speak English and Swahili, and I like building tools that fit how
          Kenyan businesses really work, with M-Pesa, SMS and USSD in mind.
        </p>
      </div>

      <div className="border-b border-[#CFC7BA]">
        {skills.map((group) => (
          <div
            key={group.label}
            className="flex flex-wrap gap-x-6 gap-y-3 border-t border-[#CFC7BA] py-5"
          >
            <div className="w-32 font-mono text-xs uppercase tracking-[0.08em]">
              {group.label}
            </div>
            <div className="flex flex-1 flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#D9D2C7] bg-white px-4 py-2 text-[15px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}