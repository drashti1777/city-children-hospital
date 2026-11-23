import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-4xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-ink-700">The page you are looking for does not exist.</p>
      <div className="mt-6"><Button href="/">Back to home</Button></div>
    </section>
  );
}
