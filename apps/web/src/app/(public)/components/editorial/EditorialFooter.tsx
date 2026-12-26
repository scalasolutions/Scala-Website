import Link from 'next/link';
import { CONTACT } from './primitives';

/**
 * Dark closing band with a giant, cropped "scala" wordmark — the auren move.
 */
export default function EditorialFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-[#0E0E0E] text-[#FFFFFF]">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 px-5 pt-16 md:grid-cols-12 md:px-8 md:pt-24">
        <div className="col-span-2 md:col-span-5">
          <p className="text-[11px] text-white/45">(&nbsp;Scala Solutions&nbsp;)</p>
          <p className="mt-4 max-w-md text-xl leading-snug tracking-tight md:text-2xl">
            Brands, websites and stores for businesses that want to look as good as they are.
          </p>
        </div>

        <div className="md:col-span-2 md:col-start-7">
          <p className="text-[11px] text-white/45">Index</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li><Link href="/#work" className="hover:opacity-60">Work</Link></li>
            <li><Link href="/services" className="hover:opacity-60">Services</Link></li>
            <li><Link href="/about" className="hover:opacity-60">About</Link></li>
            <li><Link href="/brand" className="hover:opacity-60">Brand</Link></li>
            <li><Link href="/login" className="hover:opacity-60">Client login</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-[11px] text-white/45">Contact</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:opacity-60">
                WhatsApp {CONTACT.whatsappLabel}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="hover:opacity-60">
                {CONTACT.email}
              </a>
            </li>
            <li className="text-white/45">Jakarta, Indonesia</li>
          </ul>
        </div>

        <div className="col-span-2 flex items-start justify-between text-[11px] text-white/45 md:col-span-1 md:col-start-12 md:block md:text-right">
          <p>({year})</p>
          <p className="md:mt-4">© Scala Solutions</p>
        </div>
      </div>

      <div aria-hidden className="mt-16 select-none overflow-hidden md:mt-24">
        <div className="display-tight -mb-[0.2em] text-center text-[46vw] font-semibold leading-[0.8] tracking-[-0.07em]">
          scala
        </div>
      </div>
    </footer>
  );
}
