import Link from "next/link";
import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-block ${className}`} aria-label="Functor Studio — inicio">
      <Image
        src="/logo-functor.webp"
        alt="Functor Studio"
        width={161}
        height={40}
        priority
        className="h-9 w-auto"
      />
    </Link>
  );
}
