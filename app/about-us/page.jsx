import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Purva Park Royale | Top Real Estate Builder | Bangalore",
  description:
    "Learn about Puravankara Limited, India's trusted real estate builder known for quality homes, strong design, and top projects across major cities.",
};

export default function AboutUs() {
  return (
    <div>
      <div id="home" className="w3ls-banner">
        {/* banner-text */}
        <div className="slider">
          <div style={{ boxShadow: "inset 0 0 0 1000px rgba(0, 0, 0, .8)" }}>
            <div className="container">
              <div className="bradcam_area breadcam_bg">
                <div className="container">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="bradcam_text">
                        <h2 style={{ color: "#fff" }}>Puravankara Limited</h2>
                        <ul
                          className="breadcrumb"
                          itemScope=""
                          itemType="https://schema.org/BreadcrumbList"
                        >
                          <li
                            itemProp="itemListElement"
                            itemScope=""
                            itemType="https://schema.org/ListItem"
                          >
                            <Link
                              itemProp="item"
                              href="/"
                              style={{ color: "#fff !important" }}
                            >
                              <span itemProp="name">Purva Park Royale</span>
                            </Link>
                            <meta itemProp="position" content="1" />
                          </li>
                          <li
                            itemProp="itemListElement"
                            itemScope=""
                            itemType="https://schema.org/ListItem"
                            style={{ color: "#fff" }}
                          >
                            <span itemProp="name">About Us</span>
                            <meta itemProp="position" content="2" />
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* bradcam_area_end */}
            </div>
          </div>
        </div>
      </div>

      <main id="main-content">
        <div className="main_warpper">
          <div className="container">
            <div className="row msecond_warp">
              <div className="col-md-12">
                <div className="Overview_landarea text-center">
                  <div
                    itemScope
                    itemType="http://schema.org/Place"
                    className="propdetail-top"
                  >
                    <h2>
                      <span itemProp="name">Puravankara Limited</span>
                    </h2>

                    <div className="services-grids">
                      <center>
                        <div className="col-md-3">
                          <br />
                        </div>
                        <div
                          className="col-md-6 services-grids-info sgi"
                          style={{ textAlign: "center" }}
                        >
                          <img
                            src="/images/puravankara/puravankara-limited.webp"
                            loading="lazy"
                            alt="Puravankara Limited"
                            title="Puravankara Limited"
                            style={{
                              width: "100%",
                              align: "center !important",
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
                  </div>
                </div>
              </div>
            </div>

            <section className="aboutproject">
              <div className="container">
                <div className="row">
                  <div className="col-md-12">
                    <div className="clearfix"></div>

                    <p>
                      Welcome to your simple and reliable information hub for{" "}
                      <b>
                        <Link href="/" title="Purva Park Royale">
                          Purva Park Royale
                        </Link>
                      </b>
                      , located on{" "}
                      <b>
                        <Link
                          href="/"
                          title="Purva Park Royale Kanakapura Road"
                        >
                          Purva Park Royale Kanakapura Road
                        </Link>
                      </b>{" "}
                      in{" "}
                      <b>
                        <Link
                          href="/"
                          title="Purva Park Royale South Bangalore"
                        >
                          Purva Park Royale South Bangalore
                        </Link>
                      </b>
                      . This page is created to help buyers learn about{" "}
                      <b>
                        <Link href="/" title="Purva Park Royale Bangalore">
                          Purva Park Royale Bangalore
                        </Link>
                      </b>{" "}
                      in an easy way. We work as professional property advisors
                      and authorized partners for premium residential projects.
                    </p>

                    <p>
                      Our purpose is clear. We help people find the right home
                      without any kind of confusion. We explain every detail in
                      simple words. We focus on location, pricing, lifestyle, and
                      future value. We believe buying a home should feel
                      exciting, not stressful.
                    </p>

                    <p>
                      We study the Bangalore property market deeply. We share
                      only correct and updated information. Our aim is to help
                      you make a smart and safe decision.
                    </p>

                    <h2>Why Choose Professional Property Advisors?</h2>

                    <p>
                      Buying a home is not just about choosing a flat. It is
                      about choosing your future. As your loyal support team, we
                      try to guide you at every step.
                    </p>

                    <h3>Priority Access to Units</h3>
                    <ul>
                      <li>We share the latest availability.</li>
                      <li>You get options with good views.</li>
                      <li>We help you choose Vaastu-friendly homes.</li>
                    </ul>

                    <h3>Honest Project Guidance</h3>
                    <ul>
                      <li>We explain real project benefits.</li>
                      <li>We talk about future growth.</li>
                      <li>We also mention important things to know.</li>
                    </ul>

                    <h3>Complete Support from Start to End</h3>
                    <ul>
                      <li>We arrange site visits.</li>
                      <li>We help with booking forms.</li>
                      <li>We guide you through the loan process.</li>
                    </ul>

                    <h3>No Extra Charges for Buyers</h3>
                    <ul>
                      <li>Our service is free.</li>
                      <li>You pay only the builder&apos;s price.</li>
                      <li>No hidden fees are involved.</li>
                    </ul>

                    <h2>Our Promise to Buyers</h2>

                    <p>
                      We follow strong values. These are trust, clarity, and
                      quality. Buyers at Purva Park Royale look for a lavish and
                      rich living. Thus, our job is to fulfill that with clear
                      and honest guidance.
                    </p>
                    <p>
                      We do not rush buyers. We give time to think. We focus on
                      long-term satisfaction, not quick sales.
                    </p>

                    <h2>Trust, Safety, and Legal Support</h2>

                    <ul>
                      <li>We work only with approved projects.</li>
                      <li>
                        We follow{" "}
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
                        guidelines.
                      </li>
                      <li>We share verified information.</li>
                      <li>Your investment remains protected.</li>
                      <li>All documents are transparent.</li>
                      <li>Everything follows legal rules.</li>
                    </ul>

                    <p>
                      Working with registered advisors gives full peace of mind.
                    </p>

                    <h2>About the Developer – Puravankara Group</h2>

                    <p>
                      <b>
                        <a
                          href="https://www.puravankara.com/"
                          title="Puravankara Group"
                          target="_blank"
                          rel="nofollow"
                        >
                          Puravankara Group
                        </a>
                      </b>{" "}
                      is one of the most respected real estate companies in
                      India. The company is known for strong buildings, modern
                      homes, and timely delivery. For many years, Puravankara has
                      developed quality residential projects across major cities.
                    </p>

                    <p>
                      The company started in 1975. It was founded by Ravi
                      Puravankara. His goal was simple. He wanted to build homes
                      that last long and make people happy. Even today, the same
                      vision continues.
                    </p>

                    <p>
                      Puravankara is a Bangalore-based builder. The company has
                      built thousands of homes. Because of its strong background,
                      buyers trust Puravankara projects like Purva Park Royale.
                    </p>

                    <h2>How Puravankara Group Started</h2>

                    <p>
                      Ravi Puravankara believed that homes should be built with
                      care. He wanted Indian homes to match global standards. He
                      focused on design, structure, and customer satisfaction.
                    </p>

                    <p>
                      From the beginning, the company avoided shortcuts. It
                      invested in skilled workers and better materials. This
                      helped Puravankara grow slowly but strongly. Over time, the
                      brand earned the trust of many families.
                    </p>

                    <p>
                      Today, Puravankara is known for reliability and quality.
                    </p>

                    <h2>What Makes Puravankara Stand Out?</h2>

                    <ul>
                      <li>Puravankara follows strict building methods.</li>
                      <li>Every project is planned in detail.</li>
                      <li>Construction is monitored carefully.</li>
                      <li>The company uses modern tools.</li>
                      <li>It hires trained engineers.</li>
                      <li>It maintains high quality at every stage.</li>
                    </ul>

                    <p>
                      This ensures that homes are strong, safe, and well
                      finished.
                    </p>

                    <h2>Strong Building Standards</h2>

                    <p>
                      Puravankara pays great attention to construction. Each
                      stage is checked by experts. Quality teams inspect:
                    </p>

                    <ul>
                      <li>Building materials</li>
                      <li>Foundation and structure</li>
                      <li>Electrical and water systems</li>
                      <li>Interior finishing</li>
                    </ul>

                    <p>
                      Because of these checks, buyers feel secure. The homes are
                      durable and well-made.
                    </p>

                    <h2>Puravankara&apos;s Presence in Bangalore</h2>

                    <p>
                      <b>
                        <a
                          href="https://en.wikipedia.org/wiki/Bengaluru"
                          title="Bangalore"
                          target="_blank"
                          rel="nofollow"
                        >
                          Bangalore
                        </a>
                      </b>{" "}
                      is the core market for Puravankara. The company understands
                      city growth patterns. It selects locations with strong
                      future demand.
                    </p>

                    <p>
                      Projects like{" "}
                      <b>
                        <Link
                          href="/"
                          title="Purva Park Royale South Bangalore"
                        >
                          Purva Park Royale South Bangalore
                        </Link>
                      </b>{" "}
                      are placed in fast-developing areas. Kanakapura Road is
                      improving with new roads and infrastructure. The upcoming{" "}
                      <a
                        href="https://www.bmrc.co.in/"
                        title="Metro"
                        target="_blank"
                        rel="nofollow"
                      >
                        Metro
                      </a>{" "}
                      will make travel easier and faster.
                    </p>

                    <p>
                      This location planning increases both lifestyle comfort
                      and property value.
                    </p>

                    <h2>Clear and Honest Business Practices</h2>

                    <p>
                      Puravankara believes in transparency. All projects follow
                      RERA rules. Buyers get access to:
                    </p>

                    <ul>
                      <li>Approval details</li>
                      <li>Construction updates</li>
                      <li>Expected possession timelines</li>
                    </ul>

                    <p>This honesty builds strong trust with customers.</p>

                    <h2>Timely Project Completion</h2>

                    <p>
                      Puravankara is known for on-time delivery. This happens
                      because:
                    </p>

                    <ul>
                      <li>Planning starts early</li>
                      <li>Construction is controlled in-house</li>
                      <li>Regular progress reviews take place</li>
                    </ul>

                    <p>
                      Large townships like Purva Park Royale need careful
                      execution. Puravankara has the systems and experience to
                      manage them smoothly.
                    </p>

                    <h2>Green and Responsible Living</h2>

                    <p>
                      Puravankara supports eco-friendly housing. Many projects
                      include:
                    </p>

                    <ul>
                      <li>Rainwater collection systems</li>
                      <li>Energy-efficient lighting</li>
                      <li>Waste recycling systems</li>
                      <li>Large, lush green areas</li>
                    </ul>

                    <p>
                      Purva Park Royale also follows this green approach. It
                      promotes healthier living.
                    </p>

                    <h2>Homes Designed for Daily Comfort</h2>

                    <p>
                      Puravankara designs homes for real life. Layouts are simple
                      and practical. Homes receive natural light and fresh air.
                    </p>

                    <p>Design focus includes:</p>

                    <ul>
                      <li>Spacious rooms</li>
                      <li>Easy movement</li>
                      <li>Low-maintenance living</li>
                    </ul>

                    <p>
                      This makes homes comfortable for all age groups.
                    </p>

                    <h2>Puravankara as a Smart Investment Option</h2>

                    <p>
                      Properties by Puravankara are considered safe investments.
                      The brand itself increases trust.
                    </p>

                    <p>Key benefits include:</p>

                    <ul>
                      <li>Good resale value</li>
                      <li>High rental demand</li>
                      <li>Steady appreciation</li>
                    </ul>

                    <p>
                      Projects near upcoming Metro lines usually grow faster.
                      This makes Purva Park Royale attractive for long-term
                      investors.
                    </p>

                    <h2>Customer-First Philosophy</h2>

                    <p>
                      Puravankara believes that customers come first. The company
                      focuses on smooth communication and clear processes.
                    </p>

                    <p>
                      From enquiry to possession, buyers receive professional
                      support. This builds long-term relationships.
                    </p>

                    <h2>Industry Recognition</h2>

                    <p>
                      Puravankara Group has received several awards for:
                    </p>

                    <ul>
                      <li>Construction quality</li>
                      <li>Design innovation</li>
                      <li>Customer satisfaction</li>
                      <li>Green building practices</li>
                    </ul>

                    <p>
                      These awards reflect the company&apos;s strong reputation.
                    </p>

                    <h2>Final Thoughts</h2>

                    <p>
                      <b>
                        <Link href="/" title="Purva Park Royale">
                          Purva Park Royale
                        </Link>
                      </b>{" "}
                      is not just a place to live, but a complete lifestyle
                      community in{" "}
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
                      . It is designed for people who want a peaceful,
                      comfortable, and modern life. The project is developed by a
                      trusted builder, which gives buyers confidence and peace of
                      mind.
                    </p>

                    <p>
                      The location on Kanakapura Road is a big advantage. It is a
                      fast-growing area with good roads and new developments. The
                      upcoming Metro will make daily travel easier and faster. It
                      will help residents reach important parts of Bangalore with
                      less effort.
                    </p>

                    <p>
                      The homes are well planned with good space, fresh air, and
                      natural light.
                    </p>

                    <p>
                      So, with quality construction and strong future growth,
                      Purva Park Royale is a great choice for families,
                      professionals, and investors.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section
              className="aboutproject"
              id="faqs-purva-royale-location"
            >
              <div className="container">
                <div className="row mobcollapsible">
                  <div className="col-md-12">
                    <h2 className="coldivm">
                      <span className="rotcoldivm">
                        <img
                          data-src="/css/assets/arrow.svg"
                          className="lazyload"
                          alt=""
                        />
                      </span>
                      Frequently Asked Questions
                    </h2>
                  </div>
                </div>

                <div className="row mobcolcontent_tab">
                  <div className="col-md-12">
                    <div
                      className="accordion"
                      id="accordionPurvaRoyaleLocation"
                    >
                      <div className="accordion-item">
                        <h2 className="accordion-header" id="faqLocOne">
                          <button
                            className="accordion-button"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#faqLocColOne"
                            aria-expanded="true"
                          >
                            Where is Purva Park Royale located?
                          </button>
                        </h2>
                        <div
                          id="faqLocColOne"
                          className="accordion-collapse collapse show"
                          data-bs-parent="#accordionPurvaRoyaleLocation"
                        >
                          <div className="accordion-body">
                            Purva Park Royale is on Kanakapura Road.
                            <br />
                            It is in South Bangalore.
                            <br />
                            The area is known to be calm and fast-growing.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="faqLocTwo">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#faqLocColTwo"
                          >
                            Who is the Builder of Purva Park Royale?
                          </button>
                        </h2>
                        <div
                          id="faqLocColTwo"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaRoyaleLocation"
                        >
                          <div className="accordion-body">
                            The Builder is Puravankara Group.
                            <br />
                            They are a trusted company in India and are well
                            known for designing quality homes.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="faqLocThree">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#faqLocColThree"
                          >
                            What types of homes are available?
                          </button>
                        </h2>
                        <div
                          id="faqLocColThree"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaRoyaleLocation"
                        >
                          <div className="accordion-body">
                            The project offers 2 BHK and 3 BHK homes.
                            <br />
                            The apartments are spacious and modern.
                            <br />
                            They are good for small and big families.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="faqLocFour">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#faqLocColFour"
                          >
                            Is there Metro connectivity nearby?
                          </button>
                        </h2>
                        <div
                          id="faqLocColFour"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaRoyaleLocation"
                        >
                          <div className="accordion-body">
                            Yes, the upcoming Metro line is close.
                            <br />
                            It will make travel easy in the future.
                            <br />
                            Office travel will become faster.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="faqLocFive">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#faqLocColFive"
                          >
                            Is Purva Park Royale good for families?
                          </button>
                        </h2>
                        <div
                          id="faqLocColFive"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaRoyaleLocation"
                        >
                          <div className="accordion-body">
                            Yes, it is very family-friendly.
                            <br />
                            There are green spaces and play areas.
                            <br />
                            The environment is safe and peaceful.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="faqLocSix">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#faqLocColSix"
                          >
                            Is this project good for investment?
                          </button>
                        </h2>
                        <div
                          id="faqLocColSix"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaRoyaleLocation"
                        >
                          <div className="accordion-body">
                            Yes, it is in a growing location.
                            <br />
                            The Metro will increase property value.
                            <br />
                            Rental demand is also strong.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="faqLocSeven">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#faqLocColSeven"
                          >
                            Does the project have good amenities?
                          </button>
                        </h2>
                        <div
                          id="faqLocColSeven"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaRoyaleLocation"
                        >
                          <div className="accordion-body">
                            Yes, it has a gym and swimming pool.
                            <br />
                            There is a clubhouse and gardens.
                            <br />
                            Kids also have play zones.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="faqLocEight">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#faqLocColEight"
                          >
                            When is the possession expected?
                          </button>
                        </h2>
                        <div
                          id="faqLocColEight"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaRoyaleLocation"
                        >
                          <div className="accordion-body">
                            Possession is expected around 2029.
                            <br />
                            The project is in the pre-launch stage now.
                            <br />
                            Construction will start after approvals.
                          </div>
                        </div>
                      </div>
                    </div>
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
