import { MessageSquare, Phone } from "lucide-react";
import { contactDetails } from "@/data/properties";

const whatsappUrl = `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(
  "Hello Femorade Prestige Properties, I would like to explore verified Abuja properties."
)}`;

export function MobileConversionBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-surface-border bg-white/95 p-3 backdrop-blur-md sm:hidden"
    >
      <div className="mx-auto flex max-w-lg gap-3">
        <a
          href={`tel:${contactDetails.phone.replace(/\s+/g, "")}`}
          className="flex min-h-[44px] min-w-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-brand-forest px-4 py-2 text-sm font-bold text-brand-forest transition-colors hover:bg-brand-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
        >
          <Phone className="h-4 w-4" />
          <span>Call</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] min-w-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-brand-forest px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-forest-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
        >
          <MessageSquare className="h-4 w-4 text-brand-gold" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
