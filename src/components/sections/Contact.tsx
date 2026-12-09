const links = [
  { label: "GitHub", href: "https://github.com/Boazndubi" },
  { label: "TikTok", href: "https://www.tiktok.com/@boaz_ndubi" },
  { label: "Instagram", href: "https://www.instagram.com/boaz_ndubi" },
  { label: "YouTube", href: "https://www.youtube.com/@boaz_ndubi" },
];

export default function Contact() {
  return (
    <div>
      <h2 className="text-[clamp(48px,10vw,120px)] font-extrabold leading-none tracking-[-0.04em]">
        Let&apos;s build
        <br />
        <span className="font-light">something.</span>
      </h2>

      <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80 md:text-xl">
        I&apos;m open to full-time roles and freelance projects. The fastest way
        to reach me is email.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="mailto:boazbundi1@gmail.com"
          className="rounded-full bg-accent px-7 py-4 text-lg font-semibold text-ink"
        >
          boazbundi1@gmail.com ↗
        </a>
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-ink/30 px-7 py-4 text-lg transition-colors hover:bg-ink hover:text-bg"
          >
            {l.label}
          </a>
        ))}
      </div>

      <p className="mt-20 text-sm text-muted">© 2026 Boaz Ndubi</p>
    </div>
  );
}