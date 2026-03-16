import Link from "next/link";

export const metadata = {
  title: "Purva Park Royale | Privacy Policy",
  description:
    "Read Purva Park Royale privacy policy to understand how we collect, use, and protect your personal information. Learn about your rights and how we safeguard your data while improving your experience on our website.",
};

export default function PrivacyPolicyPage() {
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
                        <h2 style={{ color: "#fff" }}>Privacy Policy</h2>
                        <ul className="breadcrumb" itemScope="" itemType="https://schema.org/BreadcrumbList">
                          <li itemProp="itemListElement" itemScope="" itemType="https://schema.org/ListItem">
                            <Link itemProp="item" href="/" style={{ color: "#fff !important" }}>
                              <span itemProp="name">Purva Park Royale</span>
                            </Link>
                            <meta itemProp="position" content="1" />
                          </li>
                          <li itemProp="itemListElement" itemScope="" itemType="https://schema.org/ListItem" style={{ color: "#fff" }}>
                            <span itemProp="name">Privacy Policy</span>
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
                <span itemProp="name">Privacy Policy</span>
              </h1>
            </center>

            <section className="aboutproject">
              <div className="container">
                <div className="row">
                  <div className="col-md-12">

                    <p>At <Link href="/" title="Purva Park Royale">Purva Park Royale</Link>, we respect your privacy and are committed to protecting your personal information. This policy outlines how we collect, use, and safeguard your data when you interact with our landing page.</p>

                    <h2>1. INFORMATION WE COLLECT</h2>
                    <ul>
                      <li><strong>Personal Information:</strong> This includes your name, email address, and phone number provided voluntarily through our inquiry forms.</li>
                      <li><strong>Usage Data:</strong> We may collect information on how the website is accessed and used (e.g., browser type, time spent on pages).</li>
                      <li><strong>Cookies:</strong> We use cookies to track activity on our website and hold certain information to improve your browsing experience.</li>
                    </ul>

                    <h2>2. HOW WE USE YOUR DATA</h2>
                    <ul>
                      <li>To provide you with specific property details, floor plans, and cost sheets.</li>
                      <li>To connect you with authorized sales representatives for the project.</li>
                      <li>To send you updates, newsletters, or marketing materials via Call, SMS, Email, or WhatsApp.</li>
                      <li><strong>Communication Consent:</strong> By submitting your contact details, you expressly authorize us and our partners to contact you, overriding any registration on the National Do Not Call (DND/NDNC) registry.</li>
                    </ul>

                    <h2>3. DATA PROTECTION &amp; SHARING</h2>
                    <ul>
                      <li><strong>Security:</strong> We use industry-standard security measures to prevent unauthorized access to your data.</li>
                      <li><strong>Third-Party Disclosure:</strong> We share your information only with the primary developer (Puravankara Group) or authorized service providers to fulfill your specific request. We do not sell your data to third-party marketing agencies.</li>
                    </ul>

                    <h2>4. YOUR RIGHTS</h2>
                    <p>You have the right to access, update, or request the deletion of your personal data at any time. To opt-out of marketing communications, please contact us via our official website link.</p>

                    <h2>5. CONTACT US</h2>
                    <p>For any questions regarding this Privacy Policy, please visit: <Link href="/contact/">https://www.purvaparksroyale.info/contact/</Link></p>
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
