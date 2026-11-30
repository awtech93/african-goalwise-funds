import { useEffect, useState } from "react";

type TextRotatorProps = {
  statements: string[];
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

  return (
    <div>
      <div className="grid">
        {statements.map((statement, i) => (
          <p
            key={statement}
            aria-hidden={i !== active}
            className={[
              "col-start-1 row-start-1 text-[15.5px] leading-relaxed text-[#0b1721]/65 transition-all duration-700 ease-out",
              i === active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
            ].join(" ")}
          >
            {statement}
          </p>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2">
        {statements.map((statement, i) => (
          <button
            key={statement}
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
  );
}
