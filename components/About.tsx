import Image from "next/image";
import { about, site } from "@/lib/data";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
        <div>
          <div className="space-y-4.5 text-[1.05rem]">
            {about.paragraphs.map((p) => (
              <p key={p} className="max-w-[62ch]">
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-6.5 flex flex-wrap gap-2.5">
            {about.likes.map((like) => (
              <li
                key={like}
                className="rounded-full border border-line px-3.5 pb-1.5 pt-2 font-head text-[0.88rem] font-semibold leading-tight text-muted"
              >
                {like}
              </li>
            ))}
          </ul>
        </div>

        <div className="order-first mx-auto w-56 sm:w-64 md:order-last md:w-72 lg:w-80">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_12%,transparent)]">
            <Image
              src="/zawad-portrait.webp"
              alt={`Portrait of ${site.name} Ridwan`}
              width={800}
              height={1000}
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 288px, 256px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
