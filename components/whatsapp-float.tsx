import Link from "next/link";

export function WhatsAppFloat() {
  return (
    <Link
      href="https://wa.me/918089401777"
      target="_blank"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-black shadow-xl transition hover:scale-105"
    >
      WhatsApp: +91 8089401777
    </Link>
  );
}
