import appScreen from "@/assets/app-screen.jpg.asset.json";
import { cn } from "@/lib/utils";

type PhoneFrameProps = {
  className?: string;
  alt?: string;
};

/**
 * The real Alpha Wolf Goals app screen (captured from the app) presented inside
 * a phone bezel, so the tall screenshot reads as a device rather than a raw image.
 */
export function PhoneFrame({ className, alt = "Alpha Wolf Goals app screen" }: PhoneFrameProps) {
  return (
    <div className={cn("relative", className)}>
      {/* side buttons */}
      <span className="absolute -left-[3px] top-[16%] h-[7%] w-[3px] rounded-l-full bg-[#0b3245]" />
      <span className="absolute -left-[3px] top-[26%] h-[11%] w-[3px] rounded-l-full bg-[#0b3245]" />
      <span className="absolute -left-[3px] top-[40%] h-[11%] w-[3px] rounded-l-full bg-[#0b3245]" />
      <span className="absolute -right-[3px] top-[30%] h-[15%] w-[3px] rounded-r-full bg-[#0b3245]" />

      {/* bezel */}
      <div className="relative rounded-[46px] bg-gradient-to-b from-[#0d3245] via-[#062535] to-[#00151f] p-[10px] shadow-[var(--awm-shadow-lg)] ring-1 ring-[#d6a93a]/25">
        {/* screen */}
        <div className="relative overflow-hidden rounded-[38px] bg-[#f2f6f8]">
          <img
            src={appScreen.url}
            alt={alt}
            width={800}
            height={1677}
            loading="lazy"
            className="block h-auto w-full"
          />
          {/* glass sheen */}
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/12" />
        </div>
      </div>
    </div>
  );
}
