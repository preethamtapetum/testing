export const metadata = {
  title:
    "Purva Park Royale | Brochure | Price | Reviews | Kanakapura Road | Bangalore | New Launch | Location",
  description:
    "Purva Park Royale is a futuristic new launch on Kanakapura Road, South Bangalore, spread across 6 acres offering 1–4 BHK homes from ₹1.35 crore.",
  alternates: { canonical: "https://www.purvaparksroyale.info/" },
  openGraph: {
    type: "website",
    title: "Purva Park Royale | Kanakapura Road  | New Launch Bangalore",
    description:
      "Purva Park Royale is an elegant pre-launch apartment project on Kanakapura Road, East Bangalore. Covers more than 3 acres of land it offers 350 apartments in 2 and 3 BHK layouts.",
    url: "https://www.purvaparksroyale.info/",
    images: [
      "https://www.purvaparksroyale.info/images/puravankara/banner/purva-park-royale.webp",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Purva Park Royale | Kanakapura Road  | New Launch Bangalore",
    description:
      "Purva Park Royale is an elegant pre-launch apartment project on Kanakapura Road, East Bangalore. Covers more than 3 acres of land it offers 350 apartments in 2 and 3 BHK layouts.",
    images: [
      "https://www.purvaparksroyale.info/images/puravankara/banner/purva-park-royale.webp",
    ],
    site: "@Puravankara",
  },
};

export default function HomePage() {
  const jsonLdHead = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.purvaparksroyale.info/#website",
        url: "https://www.purvaparksroyale.info/",
        name: "Purva Park Royale",
        inLanguage: "en-US",
      },
      {
        "@type": "RealEstateListing",
        "@id": "https://www.purvaparksroyale.info/#listing",
        url: "https://www.purvaparksroyale.info/",
        name: "Purva Park Royale by Puravankara",
        description:
          "Purva Park Royale is a premium 6-acre luxury high-rise apartment project on Kanakapura Road, South Bangalore. Offering 450 units of 2, 3, and 4 BHK homes across G+27 floors with world-class amenities.",
        image:
          "https://www.purvaparksroyale.info/images/purva-park-royale-banner.webp",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Kanakapura Road",
          addressLocality: "South Bangalore",
          addressRegion: "Karnataka",
          postalCode: "560062",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 12.8725,
          longitude: 77.5467,
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: 13500000,
          offerCount: "450",
        },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "RERA Status",
            value: "In Process",
          },
          {
            "@type": "PropertyValue",
            name: "Project Status",
            value: "Pre Launch",
          },
          {
            "@type": "PropertyValue",
            name: "Total Land Area",
            value: "6 Acres",
          },
          {
            "@type": "PropertyValue",
            name: "Configurations",
            value: "2, 3 & 4 BHK Apartments",
          },
          {
            "@type": "PropertyValue",
            name: "Launch Date",
            value: "15-February-2026",
          },
          {
            "@type": "PropertyValue",
            name: "Possession Date",
            value: "April-2029",
          },
        ],
      },
    ],
  };

  const jsonLdApartmentComplex = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: "Purva Park Royale",
    alternateName: [
      "Purva Park Royale Kanakapura Road",
      "Purva Park Royale Bangalore",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kanakapura Road",
      addressLocality: "Judicial Layout",
      addressRegion: "South Bangalore",
      addressCountry: "IN",
    },
    description:
      "Purva Park Royale. New-launch 6-acre residential project offering 450 modern 2–4 BHK apartments. Launch Dec 2025.",
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Land area (acres)",
        value: "6",
      },
      { "@type": "PropertyValue", name: "Total units", value: "450" },
      { "@type": "PropertyValue", name: "Towers", value: "3" },
      { "@type": "PropertyValue", name: "Configurations", value: "2-4 BHK" },
      {
        "@type": "PropertyValue",
        name: "Size range (sq ft)",
        value: "1200-2400",
      },
      { "@type": "PropertyValue", name: "Launch date", value: "2025-12" },
    ],
  };

  const jsonLdWebSiteOrg = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.purvaparksroyale.info/#website",
        url: "https://www.purvaparksroyale.info/",
        name: "Purva Park Royale",
        description:
          "Purva Park Royale is an upcoming premium residential project by Puravankara, strategically located on Kanakapura Road in South Bangalore. Spanning across 6+ acres of prime land, the development offers 450+ exclusive apartments spread across two elegant high-rise towers. ",
        potentialAction: {
          "@type": "SearchAction",
          target:
            "https://www.purvaparksroyale.info/?s={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://www.purvaparksroyale.info/#organization",
        name: "Puravankara",
        url: "https://www.purvaparksroyale.info/",
        sameAs: ["https://www.puravankara.com"],
      },
      {
        "@type": "ApartmentComplex",
        "@id": "https://www.purvaparksroyale.info/#project",
        name: "Purva Park Royale",
        url: "https://www.purvaparksroyale.info/",
        description:
          "Purva Park Royale — premium township on Kanakapura Road, East, Bangalore. 2, 3 & 4 BHK units on 6 acres",
        numberOfAccommodationUnits: 350,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Kanakapura Road,",
          addressLocality: "Judicial Layout,",
          addressRegion: "Karnataka",
          postalCode: "560062",
          addressCountry: "IN",
        },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Land Area",
            value: "6 acres",
          },
          {
            "@type": "PropertyValue",
            name: "Unit Size Range",
            value: "1200 - 2400 sq ft",
          },
          {
            "@type": "PropertyValue",
            name: "Project Status",
            value: "Pre-launch",
          },
          {
            "@type": "PropertyValue",
            name: "Possession Date",
            value: "2029-12-31",
          },
        ],
        sameAs: ["https://www.puravankara.com"],
      },
      {
        "@type": "SiteNavigationElement",
        "@id": "https://www.purvaparksroyale.info/#nav",
        name: "Main navigation",
        about:
          "Primary site navigation links for Purva Park Royale",
        url: "https://www.purvaparksroyale.info/",
        hasPart: [
          {
            "@type": "SiteNavigationElement",
            name: "Home",
            url: "https://www.purvaparksroyale.info/",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Location Map",
            url: "https://www.purvaparksroyale.info/location-map.html",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Master Plan",
            url: "https://www.purvaparksroyale.info/masterplan.html",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Floor Plan",
            url: "https://www.purvaparksroyale.info/floorplan.html",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Price",
            url: "https://www.purvaparksroyale.info/price.html",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Amenities",
            url: "https://www.purvaparksroyale.info/amenities.html",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Specifications",
            url: "https://www.purvaparksroyale.info/specifications.html",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Gallery",
            url: "https://www.purvaparksroyale.info/gallery.html",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Contact",
            url: "https://www.purvaparksroyale.info/contact.html",
          },
        ],
      },
    ],
  };

  const jsonLdSiteNav = [
    {
      "@context": "https://schema.org",
      "@type": "SiteNavigationElement",
      "@id": "#header",
      name: "Home",
      url: "https://www.purvaparksroyale.info",
    },
    {
      "@context": "https://schema.org",
      "@type": "SiteNavigationElement",
      "@id": "#header",
      name: "Index",
      url: "https://www.purvaparksroyale.info/index.html",
    },
  ];

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@graph": {
      "@type": "WebSite",
      "@id": "https://www.purvaparksroyale.info/#website",
      url: "https://www.purvaparksroyale.info/",
      name: "Purva Park Royale",
      description:
        "Purva Park Royale is a luxury apartment township by Puravankara Group on Kanakapura Road, South Bangalore, featuring 2, 3, & 4 BHK premium homes.",
      potentialAction: {
        "@type": "SearchAction",
        target:
          "https://www.purvaparksroyale.info/?s={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Where is Purva Park Royale located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Purva Park Royale is located on Kanakapura Road in South Bangalore. This area is one of the fastest-growing residential zones in the city. It has wide roads, good infrastructure, and a peaceful environment. Important places like schools, hospitals, offices, and shopping areas are nearby.",
        },
      },
      {
        "@type": "Question",
        name: "Who is the builder of Purva Park Royale?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Purva Park Royale is developed by Puravankara Group, a reputed Bangalore builder. The group has many years of experience in real estate. They are known for quality construction and reliable delivery. Many homebuyers trust this brand for safe and well-planned projects.",
        },
      },
      {
        "@type": "Question",
        name: "What types of apartments are available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The project offers 2 and 3 BHK premium and lavish apartments. These homes are designed for modern family living. Each apartment has a smart layout and good space. The rooms are bright, well-ventilated, and easy to maintain.",
        },
      },
      {
        "@type": "Question",
        name: "Is there Metro connectivity nearby?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the upcoming Metro line is located close to the project. This will make daily travel easier and faster. Residents can reach major areas of Bangalore without traffic stress. Metro access also improves the future value of the property.",
        },
      },
      {
        "@type": "Question",
        name: "Is Purva Park Royale good for families?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Purva Park Royale is ideal for families of all sizes. The project offers a safe and secure place for peaceful living. There are green open spaces for children to play. Elders can enjoy peaceful walking paths and seating areas.",
        },
      },
      {
        "@type": "Question",
        name: "Is this a good investment option?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Purva Park Royale is a strong investment choice. Kanakapura Road is a rapidly developing location. The upcoming Metro and new infrastructure will increase demand. This can lead to good resale value and rental income in the future.",
        },
      },
      {
        "@type": "Question",
        name: "When is the possession expected?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The expected possession is around 2029. The project is in the prelaunch stage. Construction will begin after all approvals are completed. Buyers will receive regular updates from the builder.",
        },
      },
      {
        "@type": "Question",
        name: "Does the project have good amenities?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Purva Park Royale offers many modern amenities. These include a gym, swimming pool, and clubhouse. There are green gardens and walking tracks. Children also get dedicated play areas for safe outdoor fun.",
        },
      },
    ],
  };

  const jsonLdListing = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.purvaparksroyale.info/#website",
        url: "https://www.purvaparksroyale.info/",
        name: "Purva Park Royale",
        inLanguage: "en-US",
        potentialAction: {
          "@type": "SearchAction",
          target:
            "https://www.purvaparksroyale.info/?s={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "RealEstateListing",
        "@id": "https://www.purvaparksroyale.info/#listing",
        url: "https://www.purvaparksroyale.info/",
        name: "Purva Park Royale Kanakapura Road",
        description:
          "Purva Park Royale by Puravankara is a luxury residential project on Kanakapura Road, South Bangalore. Offering 450 premium 2, 3, & 4 BHK apartments across 6 acres with G+27 storeys and world-class amenities.",
        image:
          "https://www.purvaparksroyale.info/images/purva-group/icons/purva-park-royale-logo.webp",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Judicial Layout Phase 2, Kanakapura Road",
          addressLocality: "South Bangalore",
          addressRegion: "Karnataka",
          postalCode: "560062",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 12.7455,
          longitude: 77.4878,
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: 13500000,
          highPrice: 27000000,
          offerCount: "450",
        },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Total Land Area",
            value: "6 Acres",
          },
          {
            "@type": "PropertyValue",
            name: "Configurations",
            value: "2, 3 & 4 BHK Apartments",
          },
          {
            "@type": "PropertyValue",
            name: "Project Status",
            value: "Pre Launch",
          },
          {
            "@type": "PropertyValue",
            name: "RERA Status",
            value: "Awaiting Approval",
          },
        ],
      },
      {
        "@type": "SiteNavigationElement",
        "@id": "https://www.purvaparksroyale.info/#nav",
        name: "Main navigation",
        hasPart: [
          {
            "@type": "SiteNavigationElement",
            name: "Location",
            url: "https://www.purvaparksroyale.info/location/",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Master Plan",
            url: "https://www.purvaparksroyale.info/master-plan/",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Floor Plan",
            url: "https://www.purvaparksroyale.info/floor-plan/",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Price List",
            url: "https://www.purvaparksroyale.info/price/",
          },
          {
            "@type": "SiteNavigationElement",
            name: "Amenities",
            url: "https://www.purvaparksroyale.info/amenities/",
          },
          {
            "@type": "SiteNavigationElement",
            name: "specifications",
            url: "https://www.purvaparksroyale.info/specifications/",
          },
          {
            "@type": "SiteNavigationElement",
            name: "gallery",
            url: "https://www.purvaparksroyale.info/gallery/",
          },
          {
            "@type": "SiteNavigationElement",
            name: "contact",
            url: "https://www.purvaparksroyale.info/contact/",
          },
        ],
      },
    ],
  };

  return (
    <main id="main-content">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdHead) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdApartmentComplex),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdWebSiteOrg),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSiteNav),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdListing),
        }}
      />

      <div className="main_warpper">
        <div className="banner_slider" style={{ width: "100%" }}>
          <div className="galleryImageBox">
            <div className="swiper mySwiper">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="imagelist">
                    <a
                      href=""
                      data-fancybox="demo"
                      data-src="/images/puravankara/banner/purva-park-royale.webp"
                    >
                      <img
                        fetchPriority="high"
                        src="/images/puravankara/banner/purva-park-royale.webp"
                        srcSet="/images/puravankara/banner/purva-park-royale_600px.webp 600w, /images/puravankara/banner/purva-park-royale_800px.webp 1000w, /images/puravankara/banner/purva-park-royale_1400px.webp 1400w"
                        style={{ aspectRatio: "53/25" }}
                        title="Purva Park Royale"
                        alt="Purva Park Royale"
                      />
                    </a>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="imagelist">
                    <a
                      href=""
                      data-fancybox="demo"
                      data-src="/images/puravankara/banner/purva-park-royale-night-view.webp"
                    >
                      <img
                        src="/images/puravankara/banner/purva-park-royale-night-view.webp"
                        style={{ aspectRatio: "53/25" }}
                        loading="lazy"
                        title="Purva Park Royale Night View"
                        alt="Purva Park Royale Night View"
                      />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="imagelist">
                    <a
                      href=""
                      data-fancybox="demo"
                      data-src="/images/puravankara/banner/purva-park-royale-swimmimg-pool-view.webp"
                    >
                      <img
                        src="/images/puravankara/banner/purva-park-royale-swimmimg-pool-view.webp"
                        style={{ aspectRatio: "53/25" }}
                        loading="lazy"
                        title="Purva Park Royale Swimming Pool View "
                        alt="Purva Park Royale Swimming Pool View"
                      />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="imagelist">
                    <a
                      href=""
                      data-fancybox="demo"
                      data-src="/images/puravankara/banner/purva-park-royale-tower-view.webp"
                    >
                      <img
                        src="/images/puravankara/banner/purva-park-royale-tower-view.webp"
                        style={{ aspectRatio: "53/25" }}
                        loading="lazy"
                        title="Purva Park Royale Tower View"
                        alt="Purva Park Royale Tower View"
                      />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="imagelist">
                    <a
                      href=""
                      data-fancybox="demo"
                      data-src="/images/puravankara/banner/purva-park-royale.webp"
                    >
                      <img
                        fetchPriority="high"
                        src="/images/puravankara/banner/purva-park-royale.webp"
                        srcSet="/images/puravankara/banner/purva-park-royale_600px.webp 600w, /images/puravankara/banner/purva-park-royale_800px.webp 1000w, /images/puravankara/banner/purva-park-royale_1400px.webp 1400w"
                        style={{ aspectRatio: "53/25" }}
                        title="Purva Park Royale"
                        alt="Purva Park Royale"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="swiper-pagination"></div>
            </div>
          </div>
        </div>
        {/* About Project */}

        <div className="container">
          <section className="aboutproject-main">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <h1 className="text-center">About Purva Park Royale</h1>
                </div>
              </div>
              <div className="row">
                <div className="col-md-3"></div>
                <div className="col-md-3">
                  <a
                    href=""
                    title="Purva Park Royale Brochure"
                    style={{ width: "100%", textAlign: "center" }}
                    data-whatever="Download Brochure"
                    data-bs-toggle="modal"
                    data-bs-target="#embedForm"
                    className="btn_main_brochure"
                  >
                    <i className="fa fa-download" aria-hidden="true"></i>{" "}
                    Download Brochure
                  </a>
                  <div className="title_message">
                    <br />
                  </div>
                </div>
                <div className="col-md-3">
                  <a
                    href=""
                    title="Purva Park Royale Cost Sheet"
                    data-bs-toggle="modal"
                    style={{ width: "100%", textAlign: "center" }}
                    data-bs-target="#embedForm"
                    data-whatever="Request Cost Sheet"
                    className="btn_main_brochure"
                  >
                    {" "}
                    <i className="fa fa-tag fa-1x"></i> Download Cost Sheet
                  </a>
                </div>
                <div className="col-md-3"></div>
              </div>
            </div>
          </section>

          <section className="aboutproject">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <p>
                    <b>
                      <a
                        href="https://www.purvaparksroyale.info/"
                        title="Purva Park Royale"
                      >
                        Purva Park Royale
                      </a>
                    </b>{" "}
                    is a new luxury apartment project by a very popular{" "}
                    <b>
                      <a
                        href="https://en.wikipedia.org/wiki/Bengaluru"
                        title=" Bangalore"
                        target="_blank"
                        rel="nofollow"
                      >
                        Bangalore
                      </a>
                    </b>{" "}
                    builder, Purvankara Group. It is located on Kanakapura Road
                    in{" "}
                    <b>
                      <a
                        href="https://maps.app.goo.gl/oxEUMpSsLdg4Ufzo7"
                        title="South Bangalore"
                        target="_blank"
                        rel="nofollow"
                      >
                        South Bangalore
                      </a>
                    </b>
                    . The total land area of the project is spread across a
                    large green campus with modern towers and open spaces. The
                    project offers premium and lavish 2 and 3 BHK apartments.
                    Each of these apartments have smart designs and modern
                    features. The homes are designed for families who want
                    comfort, peace, and good city connectivity.
                  </p>

                  <p>
                    Purva Park Royale Bangalore is located in one of the
                    fastest-growing residential zones. This area is well known
                    for its clean surroundings, wide roads, and upcoming
                    infrastructure. The project is close to schools, colleges,
                    hospitals, malls, and work hubs. It also has good access to
                    the upcoming{" "}
                    <a
                      href="https://www.bmrc.co.in/"
                      title="Metro"
                      target="_blank"
                      rel="nofollow"
                    >
                      Metro
                    </a>
                    , which makes daily travel easy and smooth.
                  </p>

                  <p>
                    Purva Park Royale is built for modern urban living. It
                    combines nature, comfort, and smart planning. The project is
                    a very good option for families as well as office workers.
                  </p>

                  <h3>Key Facts:</h3>
                  <ul>
                    <li>
                      Project Type: Luxury Apartment Township in Bangalore
                      (South)
                    </li>
                    <li>Size: Large integrated residential campus</li>
                    <li>Current Status: Prelaunch</li>
                    <li>Unit Types: 2 &amp; 3 BHK Apartments</li>
                    <li>Builder: Puravankara Group</li>
                    <li>
                      Location:{" "}
                      <b>
                        <a
                          href="https://www.purvaparksroyale.info/"
                          title="Purva Park Royale Kanakapura Road"
                        >
                          Purva Park Royale Kanakapura Road
                        </a>
                      </b>
                      ,{" "}
                      <b>
                        <a
                          href="https://www.purvaparksroyale.info/"
                          title="Purva Park Royale South Bangalore"
                        >
                          Purva Park Royale South Bangalore
                        </a>
                      </b>
                    </li>
                    <li>
                      <b>
                        <a
                          href="https://rera.karnataka.gov.in/viewAllProjects?language=en"
                          title="RERA"
                          target="_blank"
                          rel="nofollow"
                        >
                          RERA
                        </a>
                      </b>{" "}
                      : In process
                    </li>
                  </ul>

                  <p>
                    Purva Park Royale has well-designed tall buildings. Each of
                    this have a modern look. The project is not crowded and has
                    many open green areas. Each apartment follows Vaastu and
                    allows good airflow. The homes get plenty of sunlight and
                    fresh air every day.
                  </p>

                  <h3>Key Dates:</h3>
                  <ul>
                    <li>Prelaunch Date: January 15, 2026</li>
                    <li>Launch Date: February 15, 2026</li>
                    <li>Completion Time: 4 years</li>
                    <li>Possession Date: April 2029 (Expected)</li>
                  </ul>

                  <h3>Reviews, Ratings, and Brochure:</h3>

                  <p>
                    Purva Park Royale reviews are expected to be mostly positive.
                    The project is popular because of its location, builder
                    reputation, modern amenities, and peaceful environment.
                    Buyers are showing strong interest due to the upcoming Metro
                    connectivity and the brand value of the builder.
                  </p>

                  <p>
                    The Purva Park Royale Brochure gives complete information
                    about the project. It includes details like master plan,
                    floor plans, amenities, specifications, connectivity, and
                    apartment layouts. The brochure PDF can be downloaded for
                    free from the official website.
                  </p>

                  <h3>RERA and EOI Details:</h3>

                  <p>
                    Purva Park Royale is currently awaiting RERA approval from
                    the Karnataka Real Estate Regulatory Authority. The RERA
                    number will be released soon after approval. Once approved,
                    the project will become one of the most trusted prelaunch
                    investments in South Bangalore.
                  </p>

                  <h4>EOI (Expression of Interest):</h4>

                  <p>
                    EOI for Purva Park Royale will start soon. Buyers who submit
                    EOI will get early access to bookings and special prelaunch
                    offers. EOI helps buyers choose their preferred unit before
                    the official launch.
                  </p>

                  <p>
                    The EOI process is simple and can be done online. Buyers need
                    to fill out an application form and select their preferred
                    apartment type.
                  </p>

                  <h4>EOI Payment Amount</h4>
                  <ul>
                    <li>2 BHK – Rs. 1 Lakhs</li>
                    <li>3 BHK - Rs. 2 Lakhs</li>
                    <li>4 BHK - Rs. 3 Lakhs</li>
                  </ul>

                  <h3>Payment Plan Structure:</h3>
                  <ul>
                    <li>10% at the time of booking</li>
                    <li>10% during the agreement stage</li>
                    <li>
                      Remaining amount in easy construction-linked instalments
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="aboutproject">
            <div className="row">
              <div className="col-md-12">
                <h2 className="coldivm">Project Highlights</h2>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="left_proJect_warp">
                  <div className="Overview_landarea">
                    <ul>
                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/project-type.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Project Type"
                            title="Purva Park Royale Project Type"
                          />
                          <span>Project Type</span>
                        </div>
                        <span>Apartment</span>
                      </li>

                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/price.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Price"
                            title="Purva Park Royale Starting Price"
                          />
                          <span>Starting Price</span>
                        </div>
                        <span>₹1.35 Cr* Onwards</span>
                      </li>

                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/project-status.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Project Status"
                            title="Purva Park Royale Project Status"
                          />
                          <span>Project Status</span>
                        </div>
                        <span>Pre Launch</span>
                      </li>

                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/land-area.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Land Area"
                            title="Purva Park Royale Land Area"
                          />
                          <span>Land Area</span>
                        </div>
                        <span>6 Acres</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="left_proJect_warp">
                  <div className="Overview_landarea">
                    <ul>
                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/total-units.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Purva Park Royale Total Units"
                            title="Purva Park Royale Total Units"
                          />
                          <span>Total Units</span>
                        </div>
                        <span>450 Units</span>
                      </li>
                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/unit-sizes.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Purva Park Royale Unit Sizes"
                            title="Purva Park Royale Unit Size"
                          />
                          <span>Unit Sizes</span>
                        </div>
                        <span>1,200 – 2,400 sq. ft.</span>
                      </li>

                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/floors.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Number of Floors"
                            title="Purva Park Royale No Of Floors"
                          />
                          <span>No of Floors</span>
                        </div>
                        <span>G+27</span>
                      </li>

                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/possession.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Possession Date"
                            title="Purva Park Royale Possession Time"
                          />
                          <span>Possession Time</span>
                        </div>
                        <span>April 2029</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="left_proJect_warp">
                  <div className="Overview_landarea">
                    <ul>
                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/builder.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Builder"
                            title="Purva Park Royale Builder"
                          />
                          <span>Builder</span>
                        </div>
                        <span>Puravankara</span>
                      </li>

                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/unit-type.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Unit Types"
                            title="Purva Park Royale Unit Type"
                          />
                          <span>Unit Type</span>
                        </div>
                        <span>2, 3&amp; 4 BHK</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="left_proJect_warp">
                  <div className="Overview_landarea">
                    <ul>
                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/towers.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="Number of Towers"
                            title="Purva Park Royale No Of Towers"
                          />
                          <span>No of Towers</span>
                        </div>
                        <span>3 Towers</span>
                      </li>

                      <li>
                        <div className="Glanc_box">
                          <img
                            src="/images/icons/rera.svg"
                            loading="lazy"
                            style={{ aspectRatio: "1/1" }}
                            className="img-fluid"
                            alt="RERA Number"
                            title="Purva Park Royale RERA No"
                          />
                          <span>Rera No</span>
                        </div>
                        <span>On Request</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="aboutproject" id="floorplan">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <h2 className="coldivm"> Master &amp; Floor Plans</h2>
                </div>
              </div>
              <div>
                <div className="row">
                  <div className="col-md-12">
                    <h3>Master Plan</h3>
                    <p>
                      <b>Purva Park Royale Master Plan</b> is spread across a
                      large area with multiple residential towers. The project
                      has wide internal roads, green and beautiful gardens, and
                      specific areas for many facilities.
                    </p>

                    <p>
                      The master plan focuses on open spaces. A large portion of
                      the land is reserved for greenery. There are walking
                      tracks, seating areas, and children&apos;s play zones.
                    </p>

                    <p>
                      The towers are placed in a way that allows fresh air and
                      privacy. Each block has easy access to lifts and common
                      areas.
                    </p>
                  </div>

                  <div className="col-md-3">
                    <br />
                  </div>
                  <div className="col-md-6">
                    <div className="floor_plan_Sec">
                      <img
                        src="/images/plans/purva-park-royale-master-plan.webp"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Master Plan for Purva Park Royale"
                        title="Purva Park Royale Master Plan"
                      />

                      <button
                        type="button"
                        className="bg-green Common_btn enquery_now btn_master"
                        data-bs-toggle="modal"
                        data-whatever="Download Master Plan"
                        data-bs-target="#embedForm"
                      >
                        <i
                          className="fa fa-download"
                          aria-hidden="true"
                          style={{ fontSize: "18px" }}
                        ></i>
                        Master Plan
                      </button>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <br />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-12">
                    <h3> Floor Plan</h3>
                    <p>
                      <b>Purva Park Royale Floor Plan</b> offers well-designed 2
                      and 3 BHK apartments. The layouts are made for practical
                      family living. Each unit has a large living room, modern
                      kitchen, comfortable bedrooms, and airy balconies.
                    </p>

                    <p>
                      The floor plans are created to maximize space usage. Every
                      home feels open and bright. There are no wasted corners or
                      dark areas.
                    </p>

                    <p>
                      The pricing will be announced during the launch. Because it
                      is a prelaunch project, early buyers can expect good
                      affordable prices.
                    </p>
                  </div>
                </div>
                <div className="row">
                  <div className="tab">
                    <button
                      className="tablinks active"
                      id="defaultOpen"
                    >
                      2 BHK
                    </button>
                    <button
                      className="tablinks"
                      id="4bhkOpen"
                    >
                      3 BHK
                    </button>
                  </div>

                  <div
                    id="2bhk"
                    className="tabcontent"
                    style={{ display: "none" }}
                  >
                    <div className="owl-carouseltabs owl-carousel owl-theme owl-loaded owl-drag">
                      <div className="owl-stage-outer">
                        <div
                          className="owl-stage"
                          style={{
                            transform: "translate3d(0px, 0px, 0px)",
                            transition: "all",
                            width: "1138px",
                          }}
                        >
                          <div
                            className="owl-item owl-active"
                            style={{
                              width: "369.333px",
                              marginRight: "10px",
                            }}
                          >
                            <div className="item">
                              <div className="floor_plan_Sec">
                                <img
                                  src="/images/plans/2-bhk-floor-plan.webp"
                                  alt="Purva Park Royale Floor Plan"
                                  loading="lazy"
                                  style={{
                                    width: "100%",
                                    aspectRatio: "12/7",
                                  }}
                                />

                                <button
                                  type="button"
                                  className="bg-green Common_btn enquery_now btn_master"
                                  data-bs-toggle="modal"
                                  data-whatever="Download 2 BHK Floor Plan"
                                  data-bs-target="#embedForm"
                                >
                                  <i
                                    className="fa fa-download"
                                    aria-hidden="true"
                                    style={{ fontSize: "18px" }}
                                  ></i>{" "}
                                  Floor Plan
                                </button>
                              </div>
                              <table className="back-onew">
                                <tbody>
                                  <tr>
                                    <td
                                      style={{
                                        borderRight: "1px solid #fff",
                                      }}
                                    >
                                      <label
                                        style={{ cursor: "pointer" }}
                                      >
                                        <a
                                          href=""
                                          data-bs-toggle="modal"
                                          data-bs-target="#embedForm"
                                          data-whatever="Download 2 BHK Floor Plan"
                                          style={{ color: "#fff" }}
                                        >
                                          2 BHK Floor Plan
                                        </a>
                                      </label>
                                    </td>
                                    <td>
                                      <label>
                                        <a
                                          href=""
                                          data-bs-toggle="modal"
                                          data-bs-target="#embedForm"
                                          data-whatever="Request 2 BHK Price"
                                          style={{ color: "#fff" }}
                                        >
                                          <i
                                            className="fa fa-rupee"
                                            aria-hidden="true"
                                            style={{ fontSize: "18px" }}
                                          ></i>{" "}
                                          Request Price
                                        </a>
                                      </label>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    id="3bhk"
                    className="tabcontent"
                    style={{ display: "none" }}
                  >
                    <div className="owl-carouseltabs owl-carousel owl-theme owl-loaded owl-drag">
                      <div className="owl-stage-outer">
                        <div
                          className="owl-stage"
                          style={{
                            transform: "translate3d(0px, 0px, 0px)",
                            transition: "all",
                            width: "1138px",
                          }}
                        >
                          <div
                            className="owl-item owl-active"
                            style={{
                              width: "369.333px",
                              marginRight: "10px",
                            }}
                          >
                            <div className="item">
                              <div className="floor_plan_Sec">
                                <img
                                  src="/images/plans/3-bhk-floor-plan.webp"
                                  alt="Purva Park Royale Floor Plan"
                                  loading="lazy"
                                  style={{
                                    width: "100%",
                                    aspectRatio: "12/7",
                                  }}
                                />

                                <button
                                  type="button"
                                  className="bg-green Common_btn enquery_now btn_master"
                                  data-bs-toggle="modal"
                                  data-whatever="Download 3 BHK Floor Plan"
                                  data-bs-target="#embedForm"
                                >
                                  <i
                                    className="fa fa-download"
                                    aria-hidden="true"
                                    style={{ fontSize: "18px" }}
                                  ></i>{" "}
                                  Floor Plan
                                </button>
                              </div>
                              <table className="back-onew">
                                <tbody>
                                  <tr>
                                    <td
                                      style={{
                                        borderRight: "1px solid #fff",
                                      }}
                                    >
                                      <label
                                        style={{ cursor: "pointer" }}
                                      >
                                        <a
                                          href=""
                                          data-bs-toggle="modal"
                                          data-bs-target="#embedForm"
                                          data-whatever="Download 3 BHK Floor Plan"
                                          style={{ color: "#fff" }}
                                        >
                                          3 BHK Floor Plan
                                        </a>
                                      </label>
                                    </td>
                                    <td>
                                      <label>
                                        <a
                                          href=""
                                          data-bs-toggle="modal"
                                          data-bs-target="#embedForm"
                                          data-whatever="Request 3 BHK Price"
                                          style={{ color: "#fff" }}
                                        >
                                          <i
                                            className="fa fa-rupee"
                                            aria-hidden="true"
                                            style={{ fontSize: "18px" }}
                                          ></i>{" "}
                                          Request Price
                                        </a>
                                      </label>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <br />
                </div>
              </div>
            </div>
          </section>

          <section className="aboutproject">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <h2 className="coldivm">Location &amp; Connectivity</h2>
                </div>
              </div>

              <div className="row">
                <h3>Location</h3>

                <div className="row">
                  <div className="col-md-3">
                    <br />
                  </div>
                  <div className="col-md-6">
                    <div className="floor_plan_Sec">
                      <img
                        src="/images/plans/purva-park-royale-location.webp"
                        alt="Purva Park Royale Master Plan"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                      />
                      <button
                        type="button"
                        className="bg-green Common_btn enquery_now btn_master"
                        data-bs-toggle="modal"
                        data-whatever="Send GPS Location"
                        data-bs-target="#embedForm"
                      >
                        <i
                          className="fa fa-map"
                          aria-hidden="true"
                          style={{ fontSize: "18px" }}
                        ></i>{" "}
                        Get GPS Location
                      </button>
                    </div>
                    <div className="back-onew">
                      <a
                        href=""
                        data-bs-toggle="modal"
                        data-bs-target="#embedForm"
                        data-whatever="Send GPS Location"
                        style={{ color: "#fff" }}
                      >
                        <p
                          className="bck-p"
                          style={{ color: "#fff !important" }}
                        >
                          <i
                            className="fa fa-map"
                            aria-hidden="true"
                            style={{ fontSize: "18px" }}
                          ></i>{" "}
                          Get GPS Location
                        </p>
                      </a>
                    </div>
                  </div>

                  <div className="col-md-3">
                    <br />
                  </div>
                </div>

                <p>
                  <b>Purva Park Royale Location</b> is on Kanakapura Road. It is
                  one of the most popular residential areas in South Bangalore.
                  The project has an excellent connectivity to important parts of
                  the city.
                </p>

                <p>
                  The nearest Metro station is close to the project. The upcoming
                  Metro line will make daily commuting fast and stress-free.
                </p>

                <p>
                  Major IT hubs like Electronic City, JP Nagar, Bannerghatta
                  Road, and NICE Road can be reached easily.
                </p>

                <p>
                  The airport can be reached smoothly via major highways.
                </p>

                <h3>Purva Park Royale Address</h3>
                <ul
                  style={{
                    paddingInlineStart: "40px",
                    lineHeight: "30px",
                  }}
                >
                  <li>Area: Kanakapura Road</li>
                  <li>City: South Bangalore</li>
                  <li>State: Karnataka</li>
                  <li>Country: India</li>
                  <li>
                    Landmark: Near major schools, hospitals, and Metro corridor
                  </li>
                </ul>

                <p>
                  <b>
                    <a
                      href="https://www.purvaparksroyale.info/"
                      title="Purva Park Royale Bangalore"
                    >
                      Purva Park Royale Bangalore
                    </a>
                  </b>{" "}
                  is located in a peaceful environment with low pollution and
                  clean surroundings. The area is perfect for families who want a
                  calm lifestyle but still want city access.
                </p>

                <h3>About Purva Park Royale</h3>

                <p>
                  Purva Park Royale South Bangalore is a premium residential
                  project. It offers modern homes in a green surrounding. The
                  project focuses on quality living and open spaces, along with
                  community lifestyle.
                </p>

                <p>
                  The name &quot;Park Royale&quot; reflects luxury and nature.
                  The project combines royal living with park-like surroundings.
                </p>

                <h4>The project offers:</h4>
                <ul
                  style={{
                    paddingInlineStart: "40px",
                    lineHeight: "30px",
                  }}
                >
                  <li>Vaastu-compliant homes</li>
                  <li>Modern architecture</li>
                  <li>Green landscapes</li>
                  <li>Resort-style amenities</li>
                  <li>Strong security systems</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="aboutproject">
            <div className="container">
              <div className="row">
                <div className="col-md-6">
                  <div className="gm_emi_calculator"></div>
                </div>
                <div className="col-md-6">
                  <br />
                  <p>
                    Easily estimate your monthly home loan payments for this
                    Purva Kanakapura Road new launch housing project by
                    Puravankara, Purva Park Royale in Bengaluru, using our EMI
                    Calculator. Just enter your loan amount, annual interest
                    rate, and loan tenure to plan your budget.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="aboutproject" id="about">
            <div className="container">
              <div className="row mobcollapsible">
                <div className="col-md-12">
                  <h2 className="coldivm">
                    <span className="rotcoldivm">
                      <img
                        src="/css/assets/arrow.svg"
                        loading="lazy"
                        alt=""
                        style={{ aspectRatio: "1/1" }}
                      />
                    </span>{" "}
                    About
                  </h2>
                </div>
              </div>
              <div className="row mobcolcontent_tab">
                <div className="col-md-12">
                  <div className="services-grids">
                    <center>
                      <div className="col-md-3">
                        <br />
                      </div>
                      <div
                        className="col-md-6"
                        style={{ textAlign: "center" }}
                      >
                        <img
                          src="/images/puravankara/about-purva-park-royale.webp"
                          loading="lazy"
                          alt="Featured Image of About Purva Park Royale"
                          title="About Purva Park Royale"
                          style={{
                            width: "100%",
                            aspectRatio: "12/7",
                          }}
                        />
                      </div>
                      <div className="col-md-3">
                        <br />
                      </div>
                    </center>
                    <div className="clearfix"> </div>
                  </div>

                  <p>
                    Purva Park Royale is developed by Puravankara Group, one of
                    India&apos;s most trusted real estate builders. The group has
                    over 45 years of experience in the property market.
                  </p>

                  <p>
                    They have delivered many landmark projects across Bangalore,
                    Chennai, Pune, Mumbai, and other major cities.
                  </p>

                  <h4>Why choose Puravankara?</h4>
                  <ul>
                    <li>High construction quality</li>
                    <li>Timely project delivery</li>
                    <li>Transparent dealings</li>
                    <li>Strong brand reputation</li>
                    <li>Customer-focused approach</li>
                  </ul>

                  <h3>
                    About State-of-the-art Lifestyle at Purva Park Royale
                  </h3>

                  <p>
                    Purva Park Royale offers a complete lifestyle inside the
                    community. Residents do not need to go outside for daily
                    recreation and fitness.
                  </p>

                  <ul>
                    <li>Grand clubhouse</li>
                    <li>Walking and cycling tracks</li>
                    <li>Kids play zones</li>
                    <li>Party halls</li>
                    <li>Fitness center</li>
                    <li>Swimming pool</li>
                    <li>Themed gardens</li>
                    <li>Security systems</li>
                    <li>Rainwater harvesting</li>
                    <li>Waste management systems</li>
                  </ul>

                  <p>
                    This ensures a sustainable and healthy lifestyle.
                  </p>

                  <h3>
                    What makes Purva Park Royale a good investment?
                  </h3>

                  <p>
                    Purva Park Royale is located in a fast-developing area of
                    Bangalore.
                  </p>
                  <p>
                    Kanakapura Road is improving with new roads and better
                    facilities.
                  </p>

                  <ul>
                    <li>The upcoming Metro will make travel easy.</li>
                    <li>More people want to live in this area.</li>
                    <li>There is good demand for rental homes.</li>
                    <li>Property prices can increase in the future.</li>
                    <li>
                      It is built by a trusted Bangalore builder, Purvankara
                      Group
                    </li>
                    <li>The area offers a calm and green lifestyle.</li>
                    <li>
                      The project is suitable for working professionals and
                      families.
                    </li>
                    <li>
                      It offers comfort, convenience, and long-term value.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="aboutproject" id="kanakapuraroad">
            <div className="container">
              <div className="row mobcollapsible">
                <div className="col-md-12">
                  <h2 className="coldivm">
                    <span className="rotcoldivm">
                      <img
                        src="/css/assets/arrow.svg"
                        loading="lazy"
                        alt=""
                        style={{ aspectRatio: "1/1" }}
                      />
                    </span>{" "}
                    Kanakapura Road
                  </h2>
                </div>
              </div>

              <div className="row mobcolcontent_tab">
                <div className="col-md-12">
                  <center>
                    <div className="col-md-3">
                      <br />
                    </div>
                    <div className="col-md-6">
                      <img
                        src="/images/puravankara/purva-park-royale-kanakapura-road.webp"
                        loading="lazy"
                        alt="Featured Image of Purva Park Royale Kanakapura Road"
                        title="Purva Park Royale Kanakapura Road"
                        style={{
                          width: "100%",
                          aspectRatio: "12/7",
                        }}
                      />
                    </div>
                    <div className="col-md-3">
                      <br />
                    </div>
                  </center>

                  <div className="clearfix"></div>
                  <p>
                    Kanakapura Road is one of South Bangalore&apos;s most
                    preferred residential zones. It is known for wide roads,
                    greenery, and clean surroundings.
                  </p>

                  <p>
                    The area has good social infrastructure. Many international
                    schools, colleges, hospitals, malls, and supermarkets are
                    nearby.
                  </p>

                  <h4>Kanakapura Road is well connected to:</h4>
                  <ul>
                    <li>JP Nagar</li>
                    <li>Banashankari</li>
                    <li>Jayanagar</li>
                    <li>Electronic City</li>
                    <li>Bannerghatta Road</li>
                    <li>NICE Road</li>
                  </ul>

                  <p>
                    The upcoming Metro line will further boost property value.
                  </p>

                  <h3>
                    Why is buying a home on Kanakapura Road a good decision?
                  </h3>

                  <ul>
                    <li>Lower pollution compared to central Bangalore</li>
                    <li>Wide roads and less traffic</li>
                    <li>Good future development</li>
                    <li>Affordable entry prices</li>
                    <li>Strong appreciation potential</li>
                    <li>High rental demand</li>
                  </ul>

                  <p>
                    This makes it an ideal place for long-term living.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="aboutproject" id="bangalore">
            <div className="container">
              <div className="row mobcollapsible">
                <div className="col-md-12">
                  <h2 className="coldivm">
                    <span className="rotcoldivm">
                      <img
                        src="/css/assets/arrow.svg"
                        loading="lazy"
                        alt=""
                        style={{ aspectRatio: "1/1" }}
                      />
                    </span>{" "}
                    Bangalore
                  </h2>
                </div>
              </div>

              <div className="row mobcolcontent_tab">
                <div className="col-md-12">
                  <center>
                    <div className="col-md-3">
                      <br />
                    </div>
                    <div className="col-md-6">
                      <img
                        src="/images/puravankara/purva-park-royale-bangalore.webp"
                        loading="lazy"
                        alt="Featured Image of Purva Park Royale Bangalore"
                        title="Purva Park Royale Bangalore"
                        style={{
                          width: "100%",
                          aspectRatio: "12/7",
                        }}
                      />
                    </div>
                    <div className="col-md-3">
                      <br />
                    </div>
                  </center>

                  <div className="clearfix"></div>
                </div>

                <div className="col-md-12">
                  <h3>About Bangalore</h3>

                  <p>
                    Bangalore is one of India&apos;s top cities for jobs and
                    lifestyle. It is known as the IT capital of India. The city
                    attracts professionals from all over the country.
                  </p>

                  <ul>
                    <li>Strong job market</li>
                    <li>Good education system</li>
                    <li>Modern healthcare</li>
                    <li>Metro connectivity</li>
                    <li>International airport</li>
                    <li>Growing real estate market</li>
                  </ul>

                  <p>
                    South Bangalore is especially popular for families because of
                    its greenery and calm environment.
                  </p>

                  <h3>Apartment Living</h3>

                  <p>
                    Apartments are the most preferred homes in big cities. They
                    offer safety, convenience, and modern facilities.
                  </p>

                  <p>
                    Purva Park Royale apartments are designed for comfortable
                    living. They offer privacy, security, and a community
                    lifestyle.
                  </p>

                  <h4>Advantages of apartment living:</h4>
                  <ul>
                    <li>24/7 security</li>
                    <li>Modern amenities</li>
                    <li>Low maintenance</li>
                    <li>Community environment</li>
                    <li>Better resale value</li>
                  </ul>

                  <h3>News Bulletin</h3>

                  <p>Purva Park Royale latest news:</p>

                  <p>
                    The project is expected to launch in 2026. The builder is
                    preparing all legal approvals and the RERA registration is in
                    progress.
                  </p>

                  <p>
                    The project is gaining strong interest from buyers due to its
                    prime location and upcoming Metro access.
                  </p>

                  <h3>Approvals &amp; Legal Status</h3>

                  <p>
                    Purva Park Royale will have all necessary approvals from
                    local authorities. The builder ensures that all legal
                    documents are in place.
                  </p>

                  <ul>
                    <li>Land approval</li>
                    <li>Building plan approval</li>
                    <li>Environmental clearance</li>
                    <li>RERA registration</li>
                  </ul>

                  <h3>Taxes &amp; Standards</h3>

                  <p>
                    Buying an apartment at Purva Park Royale involves standard
                    charges:
                  </p>

                  <ul>
                    <li>GST as per government rules</li>
                    <li>Stamp duty as per Karnataka norms</li>
                    <li>Registration charges</li>
                    <li>Property tax after possession</li>
                  </ul>

                  <p>
                    These charges make sure there is legal ownership and
                    compliance.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="aboutproject" id="apartments">
            <div className="container">
              <div className="row mobcollapsible">
                <div className="col-md-12">
                  <h2 className="coldivm">
                    <span className="rotcoldivm">
                      <img
                        src="/css/assets/arrow.svg"
                        loading="lazy"
                        alt=""
                        style={{ aspectRatio: "1/1" }}
                      />
                    </span>
                    RERA
                  </h2>
                </div>
              </div>
              <div className="row mobcolcontent_tab">
                <div className="col-md-12">
                  <div className="services-grids">
                    <center>
                      <div className="col-md-3">
                        <br />
                      </div>
                      <div
                        className="col-md-6"
                        style={{ textAlign: "center" }}
                      >
                        <img
                          src="/images/puravankara/purva-park-royale-rera.webp"
                          loading="lazy"
                          alt="Purva Park Royale RERA"
                          title="Purva Park Royale RERA"
                          style={{
                            width: "100%",
                            aspectRatio: "12/7",
                          }}
                        />
                      </div>
                      <div className="col-md-3">
                        <br />
                      </div>
                    </center>
                    <div className="clearfix"> </div>
                  </div>

                  <p>
                    RERA, also known as the Real Estate Regulation &amp;
                    Development Act, was enacted by the Indian government in 2016
                    to protect buyers&apos; rights. The Act came into effect in
                    May 2017 to regulate the full real estate industry. After
                    RERA, there was a fair and transparent set of rules for both
                    buyers and developers. Buyers will receive all project
                    information and can verify related documents at any time.
                  </p>

                  <p>
                    Developers must hand over booked houses on time or face
                    penalties for delays. Any real estate project with an area of
                    more than 500 square meters or more than 8 flats must be
                    registered with RERA. It is not allowed to market a project
                    without getting RERA approval.
                  </p>

                  <p>
                    <strong>
                      Why Invest in RERA-Approved Projects?
                    </strong>
                  </p>

                  <ul>
                    <li>
                      Projects will be given for ownership at the correct time.
                    </li>
                    <li>
                      It places great responsibilities on buyers and builders.
                    </li>
                    <li>
                      It protects the interests of buyers in India.
                    </li>
                    <li>
                      It ensures that only accurate information flows between
                      buyers and developers.
                    </li>
                    <li>
                      It improves the trustworthiness of the real estate sector
                      and attracts buyers.
                    </li>
                    <li>
                      It increases transparency in real estate dealings.
                    </li>
                  </ul>

                  <p>
                    The Purva Park Royale RERA is awaiting approval, and the
                    project will be registered with RERA. The pre-launch booking
                    is open, and buyers can start booking their homes with
                    pre-launch offers that provide discounts of up to 20% off
                    launch prices.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="aboutproject" id="apartments">
            <div className="container">
              <div className="row mobcollapsible">
                <div className="col-md-12">
                  <h2 className="coldivm">
                    <span className="rotcoldivm">
                      <img
                        src="/css/assets/arrow.svg"
                        loading="lazy"
                        alt=""
                        style={{ aspectRatio: "1/1" }}
                      />
                    </span>
                    Apartments
                  </h2>
                </div>
              </div>
              <div className="row mobcolcontent_tab">
                <div className="col-md-12">
                  <div className="services-grids">
                    <center>
                      <div className="col-md-3">
                        <br />
                      </div>
                      <div
                        className="col-md-6"
                        style={{ textAlign: "center" }}
                      >
                        <img
                          src="/images/puravankara/purva-park-royale-apartments.webp"
                          loading="lazy"
                          alt="Featured Image of Purva Park Royale Apartments"
                          title="Purva Park Royale Apartments"
                          style={{
                            width: "100%",
                            aspectRatio: "12/7",
                          }}
                        />
                      </div>
                      <div className="col-md-3">
                        <br />
                      </div>
                    </center>
                    <div className="clearfix"> </div>
                  </div>

                  <p>
                    The apartment layouts at Purva Park Royale are designed to
                    offer great comfort. The homes are spacious and have good
                    lighting Large windows let natural light into every room.
                  </p>

                  <h4>The layouts include:</h4>
                  <ul>
                    <li>
                      2 BHK Apartments – Ideal for small families
                    </li>
                    <li>
                      3 BHK Apartments – Perfect for bigger families
                    </li>
                  </ul>

                  <h4>Each layout includes:</h4>
                  <ul>
                    <li>Living and dining area</li>
                    <li>Modern kitchen</li>
                    <li>Bedrooms with storage space</li>
                    <li>Attached bathrooms</li>
                    <li>Balconies with open views</li>
                  </ul>

                  <p>
                    These homes are easy to maintain and perfect for daily
                    living.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Reviews section commented out in original */}

          <section className="aboutproject" id="amenities">
            <div className="container">
              <div className="row mobcollapsible">
                <div className="col-md-12">
                  <h2 className="coldivm">
                    <span className="rotcoldivm">
                      <img
                        src="/css/assets/arrow.svg"
                        loading="lazy"
                        style={{ aspectRatio: "1/1" }}
                        alt=""
                      />
                    </span>{" "}
                    Amenities &amp; Features
                  </h2>
                </div>
              </div>

              <div className="mobcolcontent_tab">
                <div className="col-md-12">
                  <h3>Amenities</h3>
                </div>

                <div
                  className="amenities_would_love"
                  style={{ margin: "0px !important" }}
                >
                  <div>
                    <ul>
                      <li>
                        <img
                          src="/images/amenities/kids-play-area.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Kids Play Area in Kanakapura Road"
                        />
                        <span> Kids Play Area </span>
                      </li>
                      <li>
                        <img
                          src="/images/amenities/sport-facility.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Sports Facility in Purva Park Royale Kanakapura Road"
                        />
                        <span> Sports Facility</span>
                      </li>
                      <li>
                        <img
                          src="/images/amenities/swimming-pool.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Swimming Pool in Purva Park Royale Kanakapura Road"
                        />
                        <span> Swimming Pool</span>
                      </li>
                      <li>
                        <img
                          src="/images/amenities/maintenance-staff.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Maintenance Staff in Park Royale by Puravankara"
                        />
                        <span> Maintenance Staff</span>
                      </li>
                      <li>
                        <img
                          src="/images/amenities/waste_disposal.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Waste Disposal System in Purva Park Royale"
                        />
                        <span> Waste Disposal</span>
                      </li>
                      <li>
                        <img
                          src="/images/amenities/parking.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Car Parking facilities in Puravankara New Launch Kanakapura Road"
                        />
                        <span> Car Parking</span>
                      </li>
                      <li>
                        <img
                          src="/images/amenities/power_back_up.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Power Back-up in Puravankara New apartment"
                        />
                        <span> Power Back-up</span>
                      </li>
                      <li>
                        <img
                          src="/images/amenities/water_storage.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Water Storage facilities in Puravankara new launch"
                        />
                        <span> Water Storage </span>
                      </li>
                      <li>
                        <img
                          src="/images/amenities/lift.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Lifts in Purva Park Royale "
                        />
                        <span> Lifts </span>
                      </li>
                      <li>
                        <img
                          src="/images/amenities/wifi.svg"
                          style={{ aspectRatio: "1/1" }}
                          className="img-fluid"
                          loading="lazy"
                          alt="Wi-fi connectivity at Purva Park Royale"
                        />
                        <span> Wi-fi connectivity </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <p>
                Purva Park Royale amenities include a lot of lifestyle and
                fitness features. These facilities are designed for people of all
                age groups.
              </p>

              <ul>
                <li>Gymnasium</li>
                <li>Swimming Pool</li>
                <li>Yoga Pavilion</li>
                <li>Children&apos;s Play Area</li>
                <li>Indoor Games Room</li>
                <li>Clubhouse</li>
                <li>Jogging Track</li>
                <li>Multipurpose Hall</li>
                <li>24/7 CCTV Security</li>
                <li>Landscaped Gardens</li>
              </ul>

              <p>
                These amenities help residents stay healthy, active, and socially
                connected.
              </p>
            </div>
          </section>

          <section className="aboutproject" id="builder">
            <div className="container">
              <div className="row mobcollapsible">
                <div className="col-md-12">
                  <h2 className="coldivm">
                    <span className="rotcoldivm">
                      <img
                        src="/css/assets/arrow.svg"
                        loading="lazy"
                        style={{ aspectRatio: "1/1" }}
                        alt=""
                      />
                    </span>{" "}
                    Puravankara
                  </h2>
                </div>
              </div>
              <div className="row mobcolcontent_tab">
                <div className="col-md-12">
                  <div className="services-grids">
                    <center>
                      <div className="col-md-3">
                        <br />
                      </div>
                      <div
                        className="col-md-6"
                        style={{ textAlign: "center" }}
                      >
                        <img
                          src="/images/puravankara/puravankara-limited.webp"
                          loading="lazy"
                          alt="Featured Image of Puravankara the Top Real Estate Builder in Bangalore"
                          title="Puravankara"
                          style={{
                            width: "100%",
                            aspectRatio: "12/7",
                          }}
                        />
                      </div>

                      <div className="col-md-3">
                        <br />
                      </div>
                    </center>

                    <div className="clearfix"> </div>
                  </div>

                  <p>
                    Puravankara Limited is one of India&apos;s most trusted and
                    established real estate developers. Founded in 1975 by Ravi
                    Puravankara, the company is headquartered in Bangalore and is
                    known for developing some of the best housing projects in the
                    city.
                  </p>

                  <p>
                    With a strong legacy of nearly five decades, Puravankara has
                    successfully completed 80+ landmark projects across India.
                    Their developments are known for quality, innovation, and
                    long-term value. From premium apartments to luxury
                    communities, the brand continues to create homes that improve
                    lifestyles and offer long-lasting comfort.
                  </p>

                  <p>
                    <strong>
                      Why Puravankara Limited Is a Trusted Real Estate Brand
                    </strong>
                  </p>

                  <ul>
                    <li>
                      <strong>Unmatched Construction Quality:</strong> The
                      company follows strict standards and never compromises on
                      materials or workmanship.
                    </li>
                    <li>
                      <strong>
                        Clear Legal Titles &amp; Approvals:
                      </strong>{" "}
                      All projects maintain transparency with proper
                      documentation and approvals.
                    </li>
                    <li>
                      <strong>
                        Modern &amp; Innovative Designs:
                      </strong>{" "}
                      Homes are designed with modern architecture to meet
                      changing customer expectations.
                    </li>
                    <li>
                      <strong>
                        High Resale &amp; Rental Value:
                      </strong>{" "}
                      Puravankara homes consistently perform well in the resale
                      and rental markets.
                    </li>
                    <li>
                      <strong>Customer-First Approach:</strong> The company
                      focuses on understanding buyer needs and delivering
                      durable, long-lasting homes.
                    </li>
                  </ul>

                  <p>
                    Puravankara&apos;s consistent performance, customer
                    satisfaction, and strong market presence make it one of the
                    leading real estate developers in India—trusted by lakhs of
                    homebuyers and investors.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            className="aboutproject"
            id="faqs-purva-park-royale"
          >
            <div className="container">
              <div className="row mobcollapsible">
                <div className="col-md-12">
                  <h2 className="coldivm">
                    <span className="rotcoldivm">
                      <img
                        data-src="../css/assets/arrow.svg"
                        className="lazyload"
                        alt=""
                      />
                    </span>{" "}
                    Frequently Asked Questions
                  </h2>
                </div>
              </div>

              <div className="row mobcolcontent_tab">
                <div className="col-md-12">
                  <div className="accordion" id="accordionPurva">
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="purvaOne">
                        <button
                          className="accordion-button"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#purvaColOne"
                          aria-expanded="true"
                        >
                          Where is Purva Park Royale located?
                        </button>
                      </h2>
                      <div
                        id="purvaColOne"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#accordionPurva"
                      >
                        <div className="accordion-body">
                          Purva Park Royale is located on Kanakapura Road in
                          South Bangalore.
                          <br />
                          This area is one of the fastest-growing residential
                          zones in the city.
                          <br />
                          It has wide roads, good infrastructure, and a peaceful
                          environment.
                          <br />
                          Important places like schools, hospitals, offices, and
                          shopping areas are nearby.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item">
                      <h2 className="accordion-header" id="purvaTwo">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#purvaColTwo"
                        >
                          Who is the builder of Purva Park Royale?
                        </button>
                      </h2>
                      <div
                        id="purvaColTwo"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionPurva"
                      >
                        <div className="accordion-body">
                          Purva Park Royale is developed by Puravankara Group, a
                          reputed Bangalore builder.
                          <br />
                          The group has many years of experience in real estate.
                          <br />
                          They are known for quality construction and reliable
                          delivery.
                          <br />
                          Many homebuyers trust this brand for safe and
                          well-planned projects.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item">
                      <h2 className="accordion-header" id="purvaThree">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#purvaColThree"
                        >
                          What types of apartments are available?
                        </button>
                      </h2>
                      <div
                        id="purvaColThree"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionPurva"
                      >
                        <div className="accordion-body">
                          The project offers 2 and 3 BHK premium and lavish
                          apartments.
                          <br />
                          These homes are designed for modern family living.
                          <br />
                          Each apartment has a smart layout and good space.
                          <br />
                          The rooms are bright, well-ventilated, and easy to
                          maintain.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item">
                      <h2 className="accordion-header" id="purvaFour">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#purvaColFour"
                        >
                          Is there Metro connectivity nearby?
                        </button>
                      </h2>
                      <div
                        id="purvaColFour"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionPurva"
                      >
                        <div className="accordion-body">
                          Yes, the upcoming Metro line is located close to the
                          project.
                          <br />
                          This will make daily travel easier and faster.
                          <br />
                          Residents can reach major areas of Bangalore without
                          traffic stress.
                          <br />
                          Metro access also improves the future value of the
                          property.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item">
                      <h2 className="accordion-header" id="purvaFive">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#purvaColFive"
                        >
                          Is Purva Park Royale good for families?
                        </button>
                      </h2>
                      <div
                        id="purvaColFive"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionPurva"
                      >
                        <div className="accordion-body">
                          Yes, Purva Park Royale is ideal for families of all
                          sizes.
                          <br />
                          The project offers a safe and secure place for peaceful
                          living.
                          <br />
                          There are green open spaces for children to play.
                          <br />
                          Elders can enjoy peaceful walking paths and seating
                          areas.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item">
                      <h2 className="accordion-header" id="purvaSix">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#purvaColSix"
                        >
                          Is this a good investment option?
                        </button>
                      </h2>
                      <div
                        id="purvaColSix"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionPurva"
                      >
                        <div className="accordion-body">
                          Yes, Purva Park Royale is a strong investment choice.
                          <br />
                          Kanakapura Road is a rapidly developing location.
                          <br />
                          The upcoming Metro and new infrastructure will increase
                          demand.
                          <br />
                          This can lead to good resale value and rental income in
                          the future.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item">
                      <h2 className="accordion-header" id="purvaSeven">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#purvaColSeven"
                        >
                          When is the possession expected?
                        </button>
                      </h2>
                      <div
                        id="purvaColSeven"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionPurva"
                      >
                        <div className="accordion-body">
                          The expected possession is around 2029.
                          <br />
                          The project is in the prelaunch stage.
                          <br />
                          Construction will begin after all approvals are
                          completed.
                          <br />
                          Buyers will receive regular updates from the builder.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item">
                      <h2 className="accordion-header" id="purvaEight">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#purvaColEight"
                        >
                          Does the project have good amenities?
                        </button>
                      </h2>
                      <div
                        id="purvaColEight"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionPurva"
                      >
                        <div className="accordion-body">
                          Yes, Purva Park Royale offers many modern amenities.
                          <br />
                          These include a gym, swimming pool, and clubhouse.
                          <br />
                          There are green gardens and walking tracks.
                          <br />
                          Children also get dedicated play areas for safe outdoor
                          fun.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        {/* end main container */}

        {/* Blog Section */}
        <section className="aboutproject" id="blog">
          <div className="container">
            <div className="row">
              <div className="col-12 text-center">
                <h2 className="coldivm">
                  <span>
                    <img
                      data-src="/css/assets/arrow.svg"
                      className="lazyload"
                      alt=""
                    />
                  </span>{" "}
                  Blog{" "}
                </h2>
                <p className="mt-2">
                  {" "}
                  Explore all updates, guides, price details, location advantages
                  and related Puravankara projects.{" "}
                </p>
              </div>
            </div>
            <div className="row">
              <div className="row">
                <br />
              </div>

              <div className="row">
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.puravankara.com/residential/bengaluru"
                    target="_blank"
                    title="Puravankara Projects in Bangalore"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/puravankara-projects-in-bangalore.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Puravankara Projects in Bangalore"
                        title="Puravankara Projects in Bangalore"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Puravankara Projects in Bangalore
                      </p>
                    </div>
                  </a>
                </div>

                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.puravankara.com/residential/chennai"
                    target="_blank"
                    title="Puravankara Projects in Chennai"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/puravankara-projects-in-chennai.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Puravankara Projects in Chennai"
                        title="Puravankara Projects in Chennai"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Puravankara Projects in Chennai
                      </p>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.magicbricks.com/property-for-sale-in-kanakapura-road-bangalore-pppfs"
                    target="_blank"
                    title="Properties in Kanakapura Road"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/properties-in-kanakapura-road.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Properties in Kanakapura Road"
                        title="Properties in Kanakapura Road"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Properties in Kanakapura Road
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="row">
                <br />
              </div>

              <div className="row">
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.puravankara.com/"
                    target="_blank"
                    title="Puravankara Limited Website"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/puravankara-limited-website.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Puravankara Limited Website"
                        title="Puravankara Limited Website"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Puravankara Limited Website
                      </p>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.puravankara.com/leadership/mr-ravi-puravankara"
                    target="_blank"
                    title="Puravankara Limited Owner"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/puravankara-limited-owner.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Puravankara Limited Owner"
                        title="Puravankara Limited Owner"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Puravankara Limited Owner
                      </p>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.99acres.com/property-in-bangalore-south-ffid"
                    target="_blank"
                    title="Properties in South Bangalore"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/properties-in-south-bangalore.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Properties in South Bangalore"
                        title="Properties in South Bangalore"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Properties in South Bangalore
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="row">
                <br />
              </div>

              <div className="row">
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.linkedin.com/in/sasalumallanna/"
                    target="_blank"
                    title="CEO of Puravankara Limited"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/ceo-of-puravankara-limited.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="CEO of Puravankara Limited"
                        title="CEO of Puravankara Limited"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        CEO of Puravankara Limited
                      </p>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://rera.karnataka.gov.in/viewAllProjects?language=en"
                    target="_blank"
                    title="RERA Projects in Bangalore"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/rera-projects-in-bangalore.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="RERA Projects in Bangalore"
                        title="RERA Projects in Bangalore"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        RERA Projects in Bangalore
                      </p>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.puravankara.com/commercial/bengaluru/purva-business-park"
                    target="_blank"
                    title="Purva Business Park"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/purva-business-park.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Purva Business Park"
                        title="Purva Business Park"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Purva Business Park
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="row">
                <br />
              </div>

              <div className="row">
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.magicbricks.com/new-projects-Bangalore"
                    target="_blank"
                    title="Developments in Bangalore"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/developments-in-bangalore.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Developments in Bangalore"
                        title="Developments in Bangalore"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Developments in Bangalore
                      </p>
                    </div>
                  </a>
                </div>

                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.puravankara.com/residential"
                    target="_blank"
                    title="Puravankara Upcoming Projects in Bangalore"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/puravankara-upcoming-projects-in-bangalore.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Puravankara Upcoming Projects in Bangalore"
                        title="Puravankara Upcoming Projects in Bangalore"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Puravankara Upcoming Projects in Bangalore
                      </p>
                    </div>
                  </a>
                </div>

                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://en.wikipedia.org/wiki/Kanakapura"
                    target="_blank"
                    title="Kanakapura Road South Bangalore"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/kanakapura-road-south-bangalore.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Kanakapura Road South Bangalore"
                        title="Kanakapura Road South Bangalore"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Kanakapura Road South Bangalore
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="row">
                <br />
              </div>

              <div className="row">
                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.puravankara.com/residential/chennai/purva-windermere"
                    target="_blank"
                    title="Purva Windermere"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/purva-windermere.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Purva Windermere"
                        title="Purva Windermere"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">
                        Purva Windermere
                      </p>
                    </div>
                  </a>
                </div>

                <div className="col-lg-4 col-md-6 mb-3">
                  <a
                    className="blog-card"
                    href="https://www.puravankara.com/commercial/bengaluru/purva-gainz"
                    target="_blank"
                    title="Purva Gainz"
                  >
                    <div className="blog-card__media">
                      <img
                        src="/images/puravankara/purva-gainz.webp"
                        className="lazyload img-fluid"
                        loading="lazy"
                        style={{ width: "100%", aspectRatio: "12/7" }}
                        alt="Purva Gainz"
                        title="Purva Gainz"
                      />
                    </div>
                    <div className="blog-card__body">
                      <p className="blog-card__title">Purva Gainz</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Navigation Carousel */}
        <section className="aboutproject" id="title_message1">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div id="owl_nav_bar" className="carousel-wrap">
                  <div
                    id="stickyowl"
                    className="owl-carousel owl-theme"
                    style={{ width: "96% !important" }}
                  >
                    <div className="item">
                      <a href="#about" title="About Purva Park Royale">
                        <span>
                          <img
                            src="/images/icons/approvals.svg"
                            style={{
                              aspectRatio: "1/1",
                              maxWidth: "40px",
                            }}
                            className="img-fluid"
                            loading="lazy"
                            alt="About Purva Park Royale"
                          />
                        </span>
                        <p style={{ fontSize: "13px" }}>About</p>
                      </a>
                    </div>

                    <div className="item active-menu">
                      <a
                        href="#kanakapuraroad"
                        title="Purva Park Royale Kanakapura Road"
                      >
                        <span>
                          <img
                            src="/images/icons/location.svg"
                            style={{
                              aspectRatio: "1/1",
                              maxWidth: "40px",
                            }}
                            className="img-fluid"
                            loading="lazy"
                            alt="Purva Park Royale Kanakapura Road"
                          />
                        </span>
                        <p style={{ fontSize: "13px" }}>
                          Kanakapura Road
                        </p>
                      </a>
                    </div>

                    <div className="item active-menu">
                      <a
                        href="#bangalore"
                        title="Purva Park Royale Bangalore"
                      >
                        <span>
                          <img
                            src="/images/icons/location.svg"
                            style={{
                              aspectRatio: "1/1",
                              maxWidth: "40px",
                            }}
                            className="img-fluid"
                            loading="lazy"
                            alt="Purva Park Royale Bangalore"
                          />
                        </span>
                        <p style={{ fontSize: "13px" }}>Bangalore</p>
                      </a>
                    </div>

                    <div className="item">
                      <a
                        href="#apartments"
                        title="Purva Park Royale Apartments"
                      >
                        <span>
                          <img
                            src="/images/icons/apartment.svg"
                            style={{
                              aspectRatio: "1/1",
                              maxWidth: "40px",
                            }}
                            className="img-fluid"
                            loading="lazy"
                            alt="Purva Park Royale Apartments"
                          />
                        </span>
                        <p style={{ fontSize: "13px" }}>Apartments</p>
                      </a>
                    </div>

                    <div className="item">
                      <a href="#reviews" title="Reviews">
                        <span>
                          <img
                            src="/images/icons/reviews.svg"
                            style={{
                              aspectRatio: "1/1",
                              maxWidth: "40px",
                            }}
                            className="img-fluid"
                            loading="lazy"
                            alt="Purva Park Royale Kanakapura Road Reviews"
                          />
                        </span>
                        <p style={{ fontSize: "13px" }}>Reviews</p>
                      </a>
                    </div>
                    <div className="item">
                      <a href="#amenities" title="Amenities">
                        <span>
                          <img
                            src="/images/icons/amenities.svg"
                            style={{
                              aspectRatio: "1/1",
                              maxWidth: "40px",
                            }}
                            className="img-fluid"
                            loading="lazy"
                            alt="Purva Park Royale Entrance View"
                          />
                        </span>
                        <p style={{ fontSize: "13px" }}>Amenities</p>
                      </a>
                    </div>
                    <div className="item">
                      <a href="#builder" title="Puravankara">
                        <span>
                          <img
                            src="/images/icons/builders.svg"
                            style={{
                              aspectRatio: "1/1",
                              maxWidth: "40px",
                            }}
                            className="img-fluid"
                            loading="lazy"
                            alt="Puravankara developer of Purva Park Royale"
                          />
                        </span>
                        <p style={{ fontSize: "13px" }}>Puravankara</p>
                      </a>
                    </div>

                    <div className="item">
                      <a
                        href="#faqs"
                        title="Purva Park Royale FAQS"
                        style={{
                          color: "#858181 !important",
                          fontSize: "16px",
                        }}
                      >
                        <span>
                          <img
                            src="/images/icons/faqs.svg"
                            style={{
                              aspectRatio: "1/1",
                              maxWidth: "40px",
                              width: "40px",
                              whiteSpace: "nowrap",
                            }}
                            className="img-fluid"
                            loading="lazy"
                            alt="Purva Park Royale FAQS"
                          />
                        </span>
                        <p style={{ fontSize: "13px" }}>FAQS</p>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* end main_warpper */}

      {/* Enquire Footer Table */}
      <table
        className="foote"
        id="title_message"
        style={{ background: "#3764e3", color: "#fff" }}
      >
        <tbody>
          <tr>
            <td
              style={{
                borderLeft: "1px solid #ccc",
                width: "32%",
                textAlign: "center",
                background: "#3764e3",
              }}
            >
              <a
                href=""
                data-bs-toggle="modal"
                data-bs-target="#embedForm"
                data-whatever="Enquire Now"
                className="mobile-footer-text"
              >
                <i className="fa fa-envelope" aria-hidden="true"></i>
                <p className="mobile-footer-text">Enquire </p>
              </a>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Slider Enquire Form */}
      <div id="title_message1">
        <div className="form-section" id="hide-panal">
          <div id="frmContactus">
            <button
              data-bs-toggle="modal"
              style={{ width: "100%", textAlign: "center" }}
              data-bs-target="#embedForm"
              data-whatever="Enquire Now"
              aria-label="search"
            >
              <span className="enq-toggle active-first active-last active" id="toggle-btn"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Modal */}
      <div id="bottommodel" className="btmmodal">
        <div className="btmmodal-content">
          <div className="btmmodal-header">
            <span className="btmclose">&times;</span>
            <div id="btminfo"></div>
          </div>
        </div>
      </div>

      {/* Info Divs */}
      <div className="info1" style={{ display: "none" }}>
        Purva Park Royale Park is also known as Puravankara Kanakapura Road as
        this new launch project is located on Kanakapura Road, one of the best
        locations of South Bangalore.
      </div>
      <div className="info2" style={{ display: "none" }}>
        Puravankara Builders or Puravankara Limited or Puravankara is the Name
        of the builder for Park Royale project on Kanakapura Road.
      </div>
      <div className="info3" style={{ display: "none" }}>
        Purva Park Royale project RERA approval is under way.
      </div>
      <div className="info4" style={{ display: "none" }}>
        Purva Park Royale in Kanakapura Road is a 6-acre Apartment in South
        Bangalore, offering luxury 2, 3, and 4 BHK homes with Puravankara
        quality, lifestyle amenities, ultra-luxury finishes, and curated
        landscapes.
      </div>
      <div className="info5" style={{ display: "none" }}>
        Purva Park Royale in Kanakapura Road is a 6 acre high-end apartment
        complex located on Kanakapura Road in South Bangalore. The project
        features 3 high-rise towers with 450 luxury 2, 3, and 4 BHK residences,
        complemented by world-class amenities.
      </div>
      <div className="info6" style={{ display: "none" }}>
        Purva Park Royale in Bangalore is a 6 acre Residential project in East
        Bangalore, offering luxury 2, 3, and 4 BHK homes with clubhouses and
        over 50 amenities near Kanakapura Road.
      </div>
    </main>
  );
}
