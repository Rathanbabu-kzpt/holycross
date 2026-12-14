import Image from "next/image";
import Link from "next/link";
import { school } from "@/content/site";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${school.name} home`}>
      <Image
        src="/brand/logo-512.png"
        alt=""
        width={96}
        height={96}
        priority
        className="h-16 w-16 shrink-0 drop-shadow-lg transition-transform duration-500 group-hover:rotate-[10deg] sm:h-20 sm:w-20"
      />
      <span className="leading-tight">
        <span
          className={`block whitespace-nowrap font-display text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
            light ? "text-white" : "text-navy"
          }`}
        >
          {school.name}
        </span>
        <span
          className={`block whitespace-nowrap text-sm font-semibold tracking-wide sm:text-[15px] transition-colors ${
            light ? "text-gold" : "text-crimson"
          }`}
        >
          {school.place} · {school.motto}
        </span>
      </span>
    </Link>
  );
}
