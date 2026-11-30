import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Portfolio | Jobella Events & More",
  description:
    "Explore weddings, birthdays, corporate events, dinners, retirement celebrations and event backdrops styled by Jobella Events & More in Lagos.",
};

const gallery = [
  {
    title: "Event backdrop 1",
    category: "Backdrops",
    image: "/images/portfolio/backdrop1.webp",
  },
  {
    title: "Birthday celebration 1",
    category: "Birthdays",
    image: "/images/portfolio/birthday1.webp",
  },
  {
    title: "Corporate event 1",
    category: "Corporate",
    image: "/images/portfolio/corporate1.webp",
  },
  {
    title: "Dinner event 1",
    category: "Dinner",
    image: "/images/portfolio/dinner1.webp",
  },
  {
    title: "Retirement celebration 1",
    category: "Retirement",
    image: "/images/portfolio/retirement1.webp",
  },
  {
    title: "Wedding celebration 1",
    category: "Weddings",
    image: "/images/portfolio/wedding1.webp",
  },
  {
    title: "Event backdrop 2",
    category: "Backdrops",
    image: "/images/portfolio/backdrop2.webp",
  },
  {
    title: "Birthday celebration 2",
    category: "Birthdays",
    image: "/images/portfolio/birthday2.webp",
  },
  {
    title: "Corporate event 2",
    category: "Corporate",
    image: "/images/portfolio/corporate2.webp",
  },
  {
    title: "Dinner event 2",
    category: "Dinner",
    image: "/images/portfolio/dinner2.webp",
  },
  {
    title: "Retirement celebration 2",
    category: "Retirement",
    image: "/images/portfolio/retirement2.webp",
  },
  {
    title: "Wedding celebration 2",
    category: "Weddings",
    image: "/images/portfolio/wedding2.webp",
  },
  {
    title: "Event backdrop 3",
    category: "Backdrops",
    image: "/images/portfolio/backdrop3.webp",
  },
  {
    title: "Birthday celebration 3",
    category: "Birthdays",
    image: "/images/portfolio/birthday3.webp",
  },
  {
    title: "Corporate event 3",
    category: "Corporate",
    image: "/images/portfolio/corporate3.webp",
  },
  {
    title: "Dinner event 3",
    category: "Dinner",
    image: "/images/portfolio/dinner3.webp",
  },
  {
    title: "Retirement celebration 3",
    category: "Retirement",
    image: "/images/portfolio/retirement3.webp",
  },
  {
    title: "Wedding celebration 3",
    category: "Weddings",
    image: "/images/portfolio/wedding3.webp",
  },
  {
    title: "Birthday celebration 4",
    category: "Birthdays",
    image: "/images/portfolio/birthday4.webp",
  },
  {
    title: "Corporate event 4",
    category: "Corporate",
    image: "/images/portfolio/corporate4.webp",
  },
  {
    title: "Dinner event 4",
    category: "Dinner",
    image: "/images/portfolio/dinner4.webp",
  },
  {
    title: "Retirement celebration 4",
    category: "Retirement",
    image: "/images/portfolio/retirement4.webp",
  },
  {
    title: "Wedding celebration 4",
    category: "Weddings",
    image: "/images/portfolio/wedding4.webp",
  },
  {
    title: "Birthday celebration 5",
    category: "Birthdays",
    image: "/images/portfolio/birthday5.webp",
  },
  {
    title: "Corporate event 5",
    category: "Corporate",
    image: "/images/portfolio/corporate5.webp",
  },
  {
    title: "Dinner event 5",
    category: "Dinner",
    image: "/images/portfolio/dinner5.webp",
  },
  {
    title: "Retirement celebration 5",
    category: "Retirement",
    image: "/images/portfolio/retirement5.webp",
  },
  {
    title: "Wedding celebration 5",
    category: "Weddings",
    image: "/images/portfolio/wedding5.webp",
  },
  {
    title: "Birthday celebration 6",
    category: "Birthdays",
    image: "/images/portfolio/birthday6.webp",
  },
  {
    title: "Corporate event 6",
    category: "Corporate",
    image: "/images/portfolio/corporate6.webp",
  },
  {
    title: "Retirement celebration 6",
    category: "Retirement",
    image: "/images/portfolio/retirement6.webp",
  },
  {
    title: "Wedding celebration 6",
    category: "Weddings",
    image: "/images/portfolio/wedding6.webp",
  },
  {
    title: "Birthday celebration 7",
    category: "Birthdays",
    image: "/images/portfolio/birthday7.webp",
  },
  {
    title: "Corporate event 7",
    category: "Corporate",
    image: "/images/portfolio/corporate7.webp",
  },
  {
    title: "Retirement celebration 7",
    category: "Retirement",
    image: "/images/portfolio/retirement7.webp",
  },
  {
    title: "Wedding celebration 7",
    category: "Weddings",
    image: "/images/portfolio/wedding7.webp",
  },
  {
    title: "Birthday celebration 8",
    category: "Birthdays",
    image: "/images/portfolio/birthday8.webp",
  },
  {
    title: "Corporate event 8",
    category: "Corporate",
    image: "/images/portfolio/corporate8.webp",
  },
  {
    title: "Retirement celebration 8",
    category: "Retirement",
    image: "/images/portfolio/retirement8.webp",
  },
  {
    title: "Wedding celebration 8",
    category: "Weddings",
    image: "/images/portfolio/wedding8.webp",
  },
  {
    title: "Birthday celebration 9",
    category: "Birthdays",
    image: "/images/portfolio/birthday9.webp",
  },
  {
    title: "Retirement celebration 9",
    category: "Retirement",
    image: "/images/portfolio/retirement9.webp",
  },
  {
    title: "Wedding celebration 9",
    category: "Weddings",
    image: "/images/portfolio/wedding9.webp",
  },
  {
    title: "Wedding celebration 10",
    category: "Weddings",
    image: "/images/portfolio/wedding10.webp",
  },
];

const categoryOrder = [
  "Weddings",
  "Birthdays",
  "Corporate",
  "Dinner",
  "Retirement",
  "Backdrops",
];
const categories = categoryOrder.filter((category) =>
  gallery.some((item) => item.category === category),
);

export default function PortfolioPage() {
  return (
    <main className="portfolio-page">
      <header className="portfolio-page-header">
        <div className="container portfolio-page-nav">
          <a href="/" aria-label="Jobella Events & More home">
            <img
              src="/images/logo/jobella-events-logo.png"
              alt="Jobella Events & More"
            />
          </a>
          <a className="button button-small" href="/#contact">
            Plan your event
          </a>
        </div>
      </header>
      <section className="portfolio-page-hero">
        <div className="container">
          <p className="eyebrow">THE JOBELLA COLLECTION</p>
          <h1>
            Moments worth
            <br />
            <em>looking back on.</em>
          </h1>
          <p>
            Explore our event work by category, from beautiful weddings and
            birthdays to corporate gatherings and thoughtfully styled spaces.
          </p>
          <a className="text-link" href="/">
            Back to homepage
          </a>
        </div>
      </section>
      <div
        className="container portfolio-category-nav"
        aria-label="Portfolio categories"
      >
        {categories.map((category) => (
          <a key={category} href={`#${category.toLowerCase()}`}>
            {category}
          </a>
        ))}
      </div>
      <div className="container portfolio-category-list">
        {categories.map((category) => (
          <section
            className="portfolio-category"
            id={category.toLowerCase()}
            key={category}
          >
            <div className="portfolio-category-heading">
              <p className="eyebrow">OUR WORK</p>
              <h2>{category}</h2>
            </div>
            <div className="portfolio-page-grid">
              {gallery
                .filter((item) => item.category === category)
                .map((item) => (
                  <figure key={item.image}>
                    <img
                      src={item.image}
                      alt={`${category} event by Jobella Events & More`}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
            </div>
          </section>
        ))}
      </div>
      <section className="portfolio-page-cta">
        <div className="container">
          <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
          <h2>
            Let's create something
            <br />
            <em>worth remembering.</em>
          </h2>
          <a className="button button-gold" href="/#contact">
            Plan your event
          </a>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-about">
            <h2>
              Jobella Events <span>&amp; More Ltd.</span>
            </h2>
            <p>
              Thoughtful event planning, elegant decoration and seamless
              coordination for celebrations that feel truly yours.
            </p>
            <p className="footer-location">Lagos, Nigeria</p>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="/">Home</a>
            <a href="/#services">Our services</a>
            <a href="/portfolio">Our work</a>
            <a href="/#contact">Contact</a>
          </div>
          <div className="footer-column">
            <h3>What we do</h3>
            <a href="/#services">Event planning</a>
            <a href="/#services">Event decoration</a>
            <a href="/#services">Day-of coordination</a>
          </div>
          <div className="footer-column footer-contact">
            <h3>Get in touch</h3>
            <a href="tel:+2348053090312">0805 309 0312</a>
            <a href="mailto:jobellaevents.ng@gmail.com">
              jobellaevents.ng@gmail.com
            </a>
            <a href="https://wa.me/2348053090312">WhatsApp</a>
            <a href="https://www.instagram.com/jobellaevents/">Instagram</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © 2026 Jobella Events &amp; More Ltd. All rights reserved.
          </span>
        </div>
      </footer>
    </main>
  );
}
