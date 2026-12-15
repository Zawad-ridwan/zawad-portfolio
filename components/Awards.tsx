import { awards } from "@/lib/data";
import { btnGhost } from "@/lib/styles";
import { ExternalIcon } from "./Icons";
import Section from "./Section";

export default function Awards() {
  return (
    <Section id="awards" title="Certifications & Awards">
      <ul className="grid gap-6">
        {awards.map((award) => (
          <li
            key={award.title}
            className="grid items-center gap-7 rounded-xl border border-line bg-surface p-5 sm:p-7 md:grid-cols-[1.15fr_1fr]"
          >
            <a
              href={award.pdf}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open the ${award.title} certificate (PDF)`}
              className="block overflow-hidden rounded-lg border border-line transition-colors hover:border-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={award.image}
                alt={`Certificate: ${award.title}, ${award.event}`}
                width={1430}
                height={1105}
                loading="lazy"
                className="block h-auto w-full"
              />
            </a>
            <div>
              <p className="font-mono text-[0.82rem] text-muted">{award.date}</p>
              <h3 className="mb-1.5 mt-2 font-head text-[1.5rem] font-bold leading-tight text-accent">
                {award.title}
              </h3>
              <p className="mb-4 font-head text-[1.05rem] font-semibold">{award.event}</p>
              <p className="mb-6 text-muted">{award.description}</p>
              <a href={award.pdf} target="_blank" rel="noreferrer" className={btnGhost}>
                View certificate (PDF)
                <ExternalIcon className="-mt-0.5 size-4.5" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
