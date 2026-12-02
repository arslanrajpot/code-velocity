"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

type Props = {
  name: string;
  /** Where to send the visitor once the server answers. */
  href: string;
  /** A cheap endpoint on the same server, used only to wake it. */
  wakeUrl: string;
  caseStudyHref: string;
};

const ATTEMPT_TIMEOUT_MS = 20_000;
const RETRY_DELAY_MS = 2_000;
const GIVE_UP_AFTER_MS = 150_000;
/** Typical wake time on the free host; drives the progress bar only. */
const EXPECTED_SECONDS = 60;

/**
 * Wakes a free-hosted demo that sleeps when idle, then redirects to it.
 * The request is sent once per attempt, only because a visitor asked to open
 * the demo. Nothing here pings the server on a schedule.
 */
export function LiveWake({ name, href, wakeUrl, caseStudyHref }: Props) {
  const [seconds, setSeconds] = useState(0);
  const [status, setStatus] = useState<"waking" | "ready" | "failed">("waking");
  const started = useRef(0);

  useEffect(() => {
    let cancelled = false;
    started.current = Date.now();
    const tick = setInterval(() => setSeconds(Math.round((Date.now() - started.current) / 1000)), 1000);

    const attempt = async (): Promise<boolean> => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS);
      try {
        // no-cors: we only need to know the server answered, not read the reply
        await fetch(`${wakeUrl}${wakeUrl.includes("?") ? "&" : "?"}t=${Date.now()}`, {
          mode: "no-cors",
          cache: "no-store",
          signal: controller.signal,
        });
        return true;
      } catch {
        return false;
      } finally {
        clearTimeout(timer);
      }
    };

    (async () => {
      while (!cancelled && Date.now() - started.current < GIVE_UP_AFTER_MS) {
        if (await attempt()) {
          if (cancelled) return;
          setStatus("ready");
          window.location.replace(href);
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      }
      if (!cancelled) setStatus("failed");
    })();

    return () => {
      cancelled = true;
      clearInterval(tick);
    };
  }, [href, wakeUrl]);

  const progress = status === "ready" ? 100 : Math.min(95, Math.round((seconds / EXPECTED_SECONDS) * 100));

  return (
    <section className="surface-dark relative overflow-hidden bg-ink">
      <div aria-hidden="true" className="bg-blueprint absolute inset-0" />
      <div className="container-site relative flex min-h-[80dvh] flex-col justify-center py-24">
        <p className="font-mono text-sm text-lime">Live demo · {name}</p>
        <h1 className="type-h1 mt-6 max-w-[18ch] text-balance">
          {status === "failed" ? "The demo isn't responding." : `Starting ${name}…`}
        </h1>

        {status === "failed" ? (
          <p className="mt-6 max-w-xl text-lg text-paper/65">
            The free server didn&apos;t wake in time. You can try opening it directly, or read the case study instead.
          </p>
        ) : (
          <>
            <p className="mt-6 max-w-xl text-lg text-paper/65">
              It runs on a free host that sleeps when nobody is using it, and usually takes about a minute to wake.
              We&apos;ll open it as soon as it&apos;s ready.
            </p>
            <div className="mt-10 max-w-xl" role="status" aria-live="polite">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-lime transition-[width] duration-1000 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-3 font-mono text-sm text-paper/55">
                {status === "ready" ? "Ready, opening now…" : `Waking the server · ${seconds}s`}
              </p>
            </div>
          </>
        )}

        <div className="mt-10 flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:gap-8">
          <a href={href} className="inline-flex items-center gap-2 text-paper/80 hover:text-paper">
            Open it now without waiting <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
          <Link href={caseStudyHref} className="inline-flex items-center gap-2 text-paper/60 hover:text-paper">
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to the case study
          </Link>
        </div>
      </div>
    </section>
  );
}
