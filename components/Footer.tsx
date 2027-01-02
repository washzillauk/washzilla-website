import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t-4 border-primary bg-ink pb-20 lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4">
        <div>
          <Image src="/media/washzilla-logo.png" alt="Washzilla Exterior Pressure Washing" width="180" height="60" className="h-12 w-auto md:h-14" />
          <p className="mt-4 text-muted-foreground">Bold, no-nonsense exterior cleaning for homes and businesses. We don't do average — we do Washzilla clean.</p>
        </div>
        <div>
          <h3 className="mb-4 text-2xl text-primary">Services</h3>
          <ul className="space-y-2">
            <li>
              <Link className="hover:text-accent" href="/services/pressure-washing">Pressure Washing</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services/patio-cleaning">Patio Cleaning</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services/driveway-cleaning">Driveway Cleaning</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services/roof-cleaning">Roof Cleaning</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services/gutter-cleaning">Gutter Cleaning</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services/commercial-exterior-cleaning">Commercial Exterior Cleaning</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services/commercial-roof-cleaning">Commercial Roof Cleaning</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services/commercial-gutter-cleaning">Commercial Gutter Cleaning</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services/render-cleaning">Render Cleaning</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services/graffiti-removal">Graffiti Removal</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-2xl text-primary">Explore</h3>
          <ul className="space-y-2">
            <li>
              <Link className="hover:text-accent" href="/">Home</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/about">About</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/services">Services</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/areas">Areas</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/case-studies">Case Studies</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/gallery">Gallery</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/blog">Blogs</Link>
            </li>
            <li>
              <Link className="hover:text-accent" href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-2xl text-primary">Get in touch</h3>
          <ul className="space-y-3">
            <li>
              <a href="tel:+447745424130" className="flex items-center gap-2 hover:text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-4 w-4" aria-hidden="true">
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
                07745 424130
              </a>
            </li>
            <li>
              <a href="mailto:hello@washzilla.co.uk" className="flex items-center gap-2 hover:text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail h-4 w-4" aria-hidden="true">
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
                hello@washzilla.co.uk
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/WashzillaUK" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook h-4 w-4" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                Washzilla on Facebook
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/washzilla_uk/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram h-4 w-4" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                @washzilla_uk
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        {"© "}
        2026
        {" Washzilla Exterior Pressure Washing. All rights reserved."}
      </div>
    </footer>  );
}
