const entries = [
  {
    when: "Finishing Dec 2027",
    title: "BSc Software Development",
    where: "Bachelor's degree, in progress",
  },
  {
    when: "Oct – Dec 2024",
    title: "Junior Software Engineer (intern)",
    where: "Tilil Technologies",
  },
  {
    when: "Aug 2024",
    title: "System Administrator (intern)",
    where: "Jacaranda Hotels Kenya",
  },
  {
    when: "Sep – Dec 2023",
    title: "IT Intern",
    where: "Fairmont The Norfolk",
  },
  {
    when: "3-year diploma",
    title: "Diploma completed",
    where: "Three internships done during the course",
  },
];

export default function Experience() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-6xl">
        Where I&apos;ve worked and studied.
      </h2>

      <div className="border-b border-[#CFC7BA]">
        {entries.map((e) => (
          <div
            key={e.title}
            className="flex flex-wrap gap-x-8 gap-y-2 border-t border-[#CFC7BA] py-7"
          >
            <div className="w-44 font-mono text-xs uppercase tracking-[0.06em] text-muted">
              {e.when}
            </div>
            <div className="min-w-[240px] flex-1">
              <div className="text-2xl font-semibold">{e.title}</div>
              <div className="mt-1 text-base text-muted">{e.where}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}