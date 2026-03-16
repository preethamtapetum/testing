import Link from "next/link";

export const metadata = {
  title: "Purva Park Royale | Disclaimer",
  description:
    "Read the disclaimer for Purva Park Royale property listings. While we provide accurate details for informational purposes, we recommend verifying information with developers and seeking independent advice before making investment decisions",
};

export default function DisclaimerPage() {
  return (
    <div>
      <div id="home" className="w3ls-banner">
        <div className="slider">
          <div style={{ boxShadow: "inset 0 0 0 1000px rgba(0, 0, 0, .8)" }}>
            <div className="container">
              <div className="bradcam_area breadcam_bg">
                <div className="container">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="bradcam_text">
                        <h2 style={{ color: "#fff" }}>Disclaimer</h2>
                        <ul className="breadcrumb" itemScope="" itemType="https://schema.org/BreadcrumbList">
                          <li itemProp="itemListElement" itemScope="" itemType="https://schema.org/ListItem">
                            <Link itemProp="item" href="/" style={{ color: "#fff !important" }}>
                              <span itemProp="name">Purva Park Royale</span>
                            </Link>
                            <meta itemProp="position" content="1" />
                          </li>
                          <li itemProp="itemListElement" itemScope="" itemType="https://schema.org/ListItem" style={{ color: "#fff" }}>
                            <span itemProp="name">Disclaimer</span>
                            <meta itemProp="position" content="2" />
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main id="main-content">
        <div className="main_warpper">
          <div className="container">
            <center>
              <h1 style={{ fontSize: "25px" }}>
                <span itemProp="name">Disclaimer</span>
              </h1>
            </center>

            <section className="aboutproject">
              <div className="container">
                <div className="row">
                  <div className="col-md-12">

                    <h2>1. GENERAL INFORMATION</h2>
                    <p>As official channel partners, we provide property listings for informational purposes. While we strive for accuracy, all details—including pricing, availability, and specifications—may change without notice.</p>

                    <h2>2. VISUAL REPRESENTATIONS</h2>
                    <p>All images, 3D renderings, and floor plans shown on this website are artist&apos;s impressions and are for representational purposes only. They may not accurately reflect the actual final properties. The final features and specifications shall be as per the agreement between the buyer and the developer.</p>

                    <h2>3. NO LEGAL BINDING</h2>
                    <p>The information provided on this website does not constitute a legal offer or a contract. Your use of our site does not create a legal relationship with any property developer. We recommend that users verify all information directly with the developer or seller and seek independent legal and financial advice before making investment decisions.</p>

                    <h2>4. LIMITATION OF LIABILITY</h2>
                    <p>We are not liable for any investment outcomes, losses, or damages (direct or indirect) arising from the use of the information provided on this website.</p>

                    <h2>5. BRANDING &amp; TRADEMARKS</h2>
                    <p>All project names, logos, and trademarks (such as &quot;Puravankara Group&quot; or &quot;Purva Park Royale&quot;) are the property of their respective owners. We use these for informational purposes to identify the project to potential buyers.</p>

                    <h2>6. CONTACT INFORMATION</h2>
                    <p>For accurate and up-to-date information regarding services and pricing, please contact us directly through the provided channels on this website.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
