import Link from "next/link";
import { site } from "@/site.config";

export function Logo() {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-2.5 rounded-sm font-display font-bold tracking-[-0.025em]" aria-label={`${site.name} by ${site.maker}, home`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a small icon; next/image adds nothing */}
      <img src="/logo.png" alt="" width={32} height={32} className="-mx-0.5" />
      <span className="text-[1.125rem]">
        {site.name}
        <span className="ml-1.5 font-sans text-[0.8125rem] font-normal tracking-normal text-muted">by {site.maker}</span>
      </span>
    </Link>
  );
}
