import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "Purva Park Royale | Kanakapura Road | Bangalore | New Launch",
  description:
    "Purva Park Royale is a futuristic new launch on Kanakapura Road, South Bangalore, spread across 6 acres offering 1–4 BHK homes from ₹1.35 crore.",
  icons: {
    icon: "/images/icons/favicon.ico",
    apple: "/images/icons/favicon.ico",
  },
  verification: {
    google: "ynsRXeBrar2dmdEgV28nZJzc6ETfYMZ6_wt3K6Km3C4",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/css/rubik/v30/iJWKBXyIfDnIV7nBrXw.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/css/rubik/v30/iJWKBXyIfDnIV7nPrXyi0A.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Library CSS loaded from public */}
        <link rel="stylesheet" href="/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/font-awesome.css" />
        <link rel="stylesheet" href="/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/css/jquery-fancybox.css" />
        <link rel="stylesheet" href="/css/assets/owlcarousel/assets/owl.carousel.min.css" />
        <link rel="stylesheet" href="/css/assets/owlcarousel/assets/owl.theme.default.min.css" />
        {/* Custom CSS loaded from public */}
        <link rel="stylesheet" href="/css/css2.css" />
        <link rel="stylesheet" href="/css/loadcss.css" />
        <link rel="stylesheet" href="/css/style-new-uptd.css" />
      </head>
      <body role="main">
        {/* Header */}
        <header className="main_header">
          <div className="container">
            <div className="hdr_main d-flex justify-content-between align-items-center">
              {/* Logo */}
              <div className="logo_main">
                <a href="/">
                  <img
                    src="/images/puravankara/icons/purva-park-royale-logo.webp"
                    fetchPriority="high"
                    style={{ aspectRatio: "2/1" }}
                    alt="Purva Park Royale"
                    title="Purva Park Royale Logo"
                    className="main_logo"
                  />
                </a>
              </div>
              {/* Menu */}
              <div className="main_menu">
                <div className="menuML">
                  <ul>
                    <li>
                      <a href="/" title="Purva Park Royale">
                        Home
                      </a>
                    </li>
                    <li>
                      <a href="/location" title="Purva Park Royale Location">
                        Location
                      </a>
                    </li>
                    <li>
                      <a href="/master-plan" title="Purva Park Royale Master Plan">
                        Master Plan
                      </a>
                    </li>
                    <li>
                      <a href="/floor-plan" title="Purva Park Royale Floor Plan">
                        Floor Plan
                      </a>
                    </li>
                    <li>
                      <a href="/price" title="Purva Park Royale Price">
                        Price
                      </a>
                    </li>
                    <li>
                      <a href="/amenities" title="Purva Park Royale Amenities">
                        Amenities
                      </a>
                    </li>
                    <li>
                      <a href="/specifications" title="Purva Park Royale Specifications">
                        Specifications
                      </a>
                    </li>
                    <li>
                      <a href="/gallery" title="Purva Park Royale Gallery">
                        Gallery
                      </a>
                    </li>
                    <li>
                      <a href="/contact" title="Purva Park Royale Contact">
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
                {/* Enquiry Button */}
                <a
                  href="#"
                  data-bs-toggle="modal"
                  data-bs-target="#embedForm"
                  data-whatever="Get Instant Call Back"
                  className="Book_Consultation btn_main"
                  title="Purva Park Royale Enquiry"
                >
                  <i className="fa fa-envelope-o"></i> Enquire Now
                </a>
                {/* Mobile Menu */}
                <div className="mobile_menu">
                  <div id="hamburger">
                    <svg width="100" height="100" viewBox="0 0 100 100">
                      <path
                        className="line line1"
                        d="M 20,29.000046 H 80.000231 C 80.000231,29.000046 94.498839,28.817352 94.532987,66.711331 94.543142,77.980673 90.966081,81.670246 85.259173,81.668997 79.552261,81.667751 75.000211,74.999942 75.000211,74.999942 L 25.000021,25.000058"
                      />
                      <path className="line line2" d="M 20,50 H 80" />
                      <path
                        className="line line3"
                        d="M 20,70.999954 H 80.000231 C 80.000231,70.999954 94.498839,71.182648 94.532987,33.288669 94.543142,22.019327 90.966081,18.329754 85.259173,18.331003 79.552261,18.332249 75.000211,25.000058 75.000211,25.000058 L 25.000021,74.999942"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
        {/* End Header */}

        {children}

        {/* Footer */}
        <footer>
          <p>
            &copy; 2026 All rights reserved |{" "}
            <a href="/privacy-policy" style={{ color: "#fff" }}>
              Privacy Policy
            </a>{" "}
            |{" "}
            <a href="/disclaimer" style={{ color: "#fff" }}>
              Disclaimer
            </a>
          </p>
        </footer>

        {/* Mobile Footer CTA */}
        <div className="city-filter-fixedMobile">
          <ul>
            <li>
              <a
                href="#"
                data-bs-toggle="modal"
                data-bs-target="#embedForm"
                data-whatever="Enquire Now"
              >
                <i className="fa fa-envelope"></i> Enquire
              </a>
            </li>
            <li>
              <a
                href="#"
                data-bs-toggle="modal"
                data-bs-target="#embedForm"
                data-whatever="Get Instant Call Back"
              >
                <i className="fa fa-phone"></i> Call
              </a>
            </li>
            <li>
              <a
                href="#"
                data-bs-toggle="modal"
                data-bs-target="#embedForm"
                data-whatever="Download Brochure"
              >
                <i className="fa fa-download"></i> Brochure
              </a>
            </li>
          </ul>
        </div>

        {/* Scripts */}
        <Script src="/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
        <Script src="/js/swiper-bundle.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery-fancybox.min.js" strategy="afterInteractive" />
        <Script
          src="/css/assets/owlcarousel/owl.carousel.min.js"
          strategy="afterInteractive"
        />
        <Script src="/js/custom.js" strategy="afterInteractive" />
        <Script src="/js/footerjs.js" strategy="lazyOnload" />
        <Script src="/js/ajax.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
