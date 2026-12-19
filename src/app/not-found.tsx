import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#111215] px-6 text-center text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#e0b95a]">
        404
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-medium text-white sm:text-5xl">
        Page Not Found
      </h1>
      <Link
        href="/"
        className="bg-gold-metallic mt-8 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#111215]"
      >
        Return Home
      </Link>
    </main>
  );
}
