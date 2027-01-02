export const site = {
  name: "Washzilla",
  url: "https://washzilla.co.uk",
  phone: "07745 424130",
  phoneHref: "tel:+447745424130",
  email: "hello@washzilla.co.uk",
  facebook: "https://www.facebook.com/WashzillaUK",
  instagram: "https://www.instagram.com/washzilla_uk/",
};

export const services = [
  { slug: "pressure-washing", name: "Pressure Washing" },
  { slug: "patio-cleaning", name: "Patio Cleaning" },
  { slug: "driveway-cleaning", name: "Driveway Cleaning" },
  { slug: "roof-cleaning", name: "Roof Cleaning" },
  { slug: "gutter-cleaning", name: "Gutter Cleaning" },
  { slug: "commercial-exterior-cleaning", name: "Commercial Exterior Cleaning" },
];

// Shown beside the main services in menus. Kept separate from `services`, which also drives the quote form and sitemap.
export const moreServices = [
  { slug: "commercial-roof-cleaning", name: "Commercial Roof Cleaning" },
  { slug: "commercial-gutter-cleaning", name: "Commercial Gutter Cleaning" },
  { slug: "render-cleaning", name: "Render Cleaning" },
  { slug: "graffiti-removal", name: "Graffiti Removal" },
];

// The header's Services menu.
export const menuGroups = [
  {
    heading: "Residential",
    items: [
      { slug: "roof-cleaning", name: "Roof Cleaning" },
      { slug: "gutter-cleaning", name: "Gutter Cleaning" },
      { slug: "driveway-cleaning", name: "Driveway Cleaning" },
      { slug: "patio-cleaning", name: "Patio Cleaning" },
      { slug: "pressure-washing", name: "Pressure Washing" },
      { slug: "render-cleaning", name: "Render Cleaning" },
    ],
  },
  {
    heading: "Commercial",
    items: [
      { slug: "commercial-exterior-cleaning", name: "Commercial Exterior" },
      { slug: "commercial-roof-cleaning", name: "Commercial Roof" },
      { slug: "commercial-gutter-cleaning", name: "Commercial Gutter" },
      { slug: "cladding-cleaning", name: "Cladding Cleaning" },
      { slug: "graffiti-removal", name: "Graffiti Removal" },
      { slug: "render-cleaning", name: "Render Cleaning" },
    ],
  },
];

export const roofAreas = [
  { href: "/services/roof-cleaning", town: "Birmingham" },
  { href: "/services/roof-cleaning/bromsgrove", town: "Bromsgrove" },
  { href: "/services/roof-cleaning/cannock", town: "Cannock" },
  { href: "/services/roof-cleaning/coventry", town: "Coventry" },
  { href: "/services/roof-cleaning/dudley", town: "Dudley" },
  { href: "/services/roof-cleaning/lichfield", town: "Lichfield" },
  { href: "/services/roof-cleaning/nuneaton", town: "Nuneaton" },
  { href: "/services/roof-cleaning/redditch", town: "Redditch" },
  { href: "/services/roof-cleaning/rugby", town: "Rugby" },
  { href: "/services/roof-cleaning/solihull", town: "Solihull" },
  { href: "/services/roof-cleaning/stourbridge", town: "Stourbridge" },
  { href: "/services/roof-cleaning/sutton-coldfield", town: "Sutton Coldfield" },
  { href: "/services/roof-cleaning/tamworth", town: "Tamworth" },
  { href: "/services/roof-cleaning/walsall", town: "Walsall" },
  { href: "/services/roof-cleaning/wolverhampton", town: "Wolverhampton" },
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/areas", label: "Areas" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Blogs" },
  { to: "/contact", label: "Contact" },
];
