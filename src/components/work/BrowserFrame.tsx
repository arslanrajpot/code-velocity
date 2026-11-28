import Image from "next/image";
import { cn } from "@/lib/cn";

/** A real screenshot presented in a minimal browser window. */
export function BrowserFrame({
  src,
  alt,
  width,
  height,
  url,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Address shown in the bar, without the protocol. */
  url?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/12 bg-graphite shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-charcoal/90 px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        {url && (
          <span className="mx-auto min-w-0 max-w-[70%] truncate rounded-md bg-white/[0.06] px-3 py-0.5 font-mono text-[0.6875rem] text-paper/55">
            {url}
          </span>
        )}
        {url && <span aria-hidden="true" className="w-[3.25rem]" />}
      </div>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className="h-auto w-full" />
    </div>
  );
}
