import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-200 py-16">
      <div className="container grid gap-10 md:grid-cols-4">
        <div>
          <h3 className="mb-4 text-lg font-bold uppercase tracking-wider text-white">Need Help</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="/" className="hover:text-white">Contact Us</a></li>
            <li><a href="/" className="hover:text-white">Track Order</a></li>
            <li><a href="/" className="hover:text-white">Returns & Refunds</a></li>
            <li><a href="/" className="hover:text-white">FAQs</a></li>
            <li><a href="/" className="hover:text-white">Career</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-bold uppercase tracking-wider text-white">Company</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="/" className="hover:text-white">About Us</a></li>
            <li><a href="/" className="hover:text-white">Our Story</a></li>
            <li><a href="/" className="hover:text-white">Careers</a></li>
            <li><a href="/" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="/" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-bold uppercase tracking-wider text-white">More Info</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="/" className="hover:text-white">Press</a></li>
            <li><a href="/" className="hover:text-white">Gift Cards</a></li>
            <li><a href="/" className="hover:text-white">Affiliate Program</a></li>
            <li><a href="/" className="hover:text-white">Sitemap</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-bold uppercase tracking-wider text-white">Contact</h3>
          <p className="text-sm text-slate-400">
            dnetkaizen@gmail.com
            <br />
            123 Education Street,
            <br />
            Knowledge City, 10010
          </p>
          <div className="mt-6 flex gap-4">
            {/* Social Icons Placeholder */}
            <a href="/" className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="/" className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="/" className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center">
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="container mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 md:flex-row">
        <p>&copy; 2026 DNK Store. All rights reserved.</p>
        <div className="flex gap-4">
          <span>English</span>
          <span>USD</span>
        </div>
      </div>
    </footer>
  );
}
