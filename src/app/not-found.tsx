import Link from "next/link";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="bg-white">
      <div className="container-px mx-auto flex max-w-7xl flex-col items-center gap-6 py-28 text-center">
        <span className="text-sm font-bold uppercase tracking-wide text-green-dark">404</span>
        <h1 className="text-h1 font-bold text-ink">Page not found.</h1>
        <p className="max-w-md text-[17px] leading-relaxed text-ink/65">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Button href="/">Back to home</Button>
        <Link href="/contact" className="text-sm font-bold text-ink/50 hover:text-green-dark">
          Or contact us directly
        </Link>
      </div>
    </section>
  );
}
