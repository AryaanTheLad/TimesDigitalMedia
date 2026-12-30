"use client";

import { usePathname } from "next/navigation";
import { whatsappHref } from "@/data/site";
import { whatsappMessage } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";

/**
 * WhatsApp click-to-chat link with tracking. Usable from server components.
 * Without `text`, the message names the page the visitor is on.
 */
export default function WhatsAppLink({
  location,
  text,
  className,
  children,
}: {
  location: string;
  text?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <a
      href={whatsappHref(text ?? whatsappMessage(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(location)}
      className={className}
    >
      {children}
    </a>
  );
}
