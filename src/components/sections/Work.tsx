import Image from "next/image";

type Project = {
  name: string;
  description: string;
  stack: string;
  image?: string; // for example "/projects/hardwareos.png"
  live?: string;
  repo?: string;
};

const projects: Project[] = [
  {
    name: "HardwareOS",
    description:
      "Multi-tenant hardware store SaaS with inventory, point of sale with VAT, and customer and supplier records. Built for Dashel Enterprise.",
    stack: "React · Node · Prisma · PostgreSQL",
  },
  {
    name: "MiniMingle BabyWorld",
    description:
      "Baby products store with an admin dashboard, M-Pesa and card payments, and SMS and email notifications.",
    stack: "Next.js · Express · M-Pesa · Pesapal",
  },
  {
    name: "Kilele Technologies",
    description:
      "Animated company website with around 25 pages for a Kenyan enterprise IT firm, driven by one data file.",
    stack: "Next.js 15 · TypeScript · Tailwind",
  },
  {
    name: "JOSKA ALTAR Church System",
    description:
      "Church management with member records, attendance tracking and an admin dashboard.",
    stack: "React · Express · Prisma · PostgreSQL",
  },
  {
    name: "Gaming Zone Billing",
    description:
      "Session billing for my PS5 and Xbox shop, with M-Pesa payments and attendant confirmation.",
    stack: "TypeScript · Next.js · Express · M-Pesa",
  },
  {
    name: "School USSD Dashboard",
    description: "Redesigned admin dashboard for a school USSD service.",
    stack: "React · Dashboard design · USSD",
  },
];

export default function Work() {
  return (
    <div>
      <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-6xl">
        Real systems for real businesses.
      </h2>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.name} className="flex flex-col gap-4">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[20px] bg-[#D8D0C3]">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted">
                  Screenshot coming soon
                </div>
              )}
            </div>
            <h3 className="text-2xl font-semibold">{p.name}</h3>
            <p className="text-base leading-relaxed text-ink/80">
              {p.description}
            </p>
            <p className="font-mono text-xs tracking-[0.04em] text-muted">
              {p.stack}
            </p>
            {(p.live || p.repo) && (
              <div className="flex gap-4 text-[15px] font-medium">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                    Live site ↗
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                    Code ↗
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}