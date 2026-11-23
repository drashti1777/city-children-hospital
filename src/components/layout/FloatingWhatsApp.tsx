import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#1d8a4c] text-white shadow-card transition hover:scale-105"
    >
      <MessageCircle aria-hidden className="h-7 w-7" />
    </a>
  );
}
