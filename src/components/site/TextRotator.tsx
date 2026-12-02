import { Localized } from "@/lib/i18n/LanguageProvider";
import { useEffect, useState } from "react";

type TextRotatorProps = {
  statements: { title: string; text: string }[];
  /** milliseconds between statements */
  interval?: number;
};

export function TextRotator({ statements, interval = 10000 }: TextRotatorProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (statements.length < 2) return;
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % statements.length);
    }, interval);
    return () => clearInterval(timer);
  }, [interval, statements.length]);

  return <Localized>{(
    <div>
      <div className="grid">
        {statements.map((statement, i) => (
          <div
            key={statement.title}
            aria-hidden={i !== active}
            className={[
              "col-start-1 row-start-1 transition-all duration-700 ease-out",
              i === active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
            ].join(" ")}
          >
            <p className="font-display text-[1.35rem] leading-snug text-[#004f71]" style={{ fontFamily: "Fraunces, serif" }}>
              {statement.title}
            </p>
            <p className="mt-2 text-[15.5px] leading-relaxed text-[#0b1721]/65">{statement.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2">
        {statements.map((statement, i) => (
          <button
            key={statement.title}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show statement ${i + 1}`}
            aria-current={i === active}
            className={[
              "h-[3px] rounded-full transition-all duration-500",
              i === active ? "w-8 bg-[#d6a93a]" : "w-4 bg-[#004f71]/20 hover:bg-[#004f71]/40",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  )}</Localized>;
}
