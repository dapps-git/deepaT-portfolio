import Link from "next/link";
import { siteConfig } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-14">
      <div className="section-shell grid gap-10 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">Cosmotech Engineering Solutions LLP</h3>
          <p className="mt-3 text-sm text-white/75">{siteConfig.address}</p>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-white/75">
            <Link href="/#about">About Us</Link>
            <Link href="/services">Services</Link>
            <Link href="/#contact">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Connect</h4>
          <div className="mt-3 space-y-2 text-sm text-white/75">
            <p>{siteConfig.phonePrimary}</p>
            <p>{siteConfig.phoneSecondary}</p>
            <p>{siteConfig.email}</p>
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-white/50">
        Copyright {new Date().getFullYear()} Cosmotech Engineering Solutions LLP. All rights reserved.
      </p>
    </footer>
  );
}
