import { UserX } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function DoctorNotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <UserX aria-hidden className="mx-auto h-12 w-12 text-brand-300" />
      <h1 className="mt-4 text-3xl font-extrabold">Doctor profile not found</h1>
      <p className="mt-3 text-ink-700">This profile does not exist or may have been moved.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button href="/doctors">Back to Doctors</Button>
        <Button href="/appointment" variant="outline">Book Appointment</Button>
      </div>
    </section>
  );
}
