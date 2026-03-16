import Link from "next/link";

export const metadata = {
  title:
    "Purva Park Royale | Amenities | Club House | Swimming Pool | Indoor & Outdoor Amenities",
  description:
    "Purva Park Royale amenities include a clubhouse, swimming pool, gym, yoga deck, indoor games room, kids' play area, and jogging track. Green zones and community spaces enhance everyday wellness and leisure.",
};

export default function Amenities() {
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
                        <h2 style={{ color: "#fff" }}>Amenities</h2>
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
                            <span itemProp="name">Amenities</span>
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
                <div className="Overview_landarea">
                  <div>
                    <div
                      itemScope
                      itemType="http://schema.org/Place"
                      className="propdetail-top"
                    >
                      <center>
                        <h1 style={{ fontSize: "25px" }}>
                          <span itemProp="name">
                            Purva Park Royale Amenities
                          </span>
                        </h1>
                      </center>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <br />
              </div>
              <div className="col-md-4">
                <div className="left_proJect_warp">
                  <ul>
                    <li
                      style={{
                        listStyle: "none !important",
                        background: "none !important",
                        padding: "0px !important",
                      }}
                    >
                      <a
                        href=""
                       
                        title="Purva Park Royale Brochure"
                        style={{ width: "100%", textAlign: "center" }}
                        data-bs-toggle="modal"
                        data-whatever="Download Brochure"
                        data-bs-target="#embedForm"
                        className="btn_main_brochure"
                      >
                        <i
                          className="fa fa-download"
                          aria-hidden="true"
                        ></i>{" "}
                        Brochure
                      </a>
                    </li>
                    <li
                      style={{
                        listStyle: "none !important",
                        background: "none !important",
                        padding: "0px !important",
                      }}
                    >
                      <a
                        href=""
                       
                        title="Purva Park Royale Cost Sheet"
                        data-bs-toggle="modal"
                        data-whatever="Download Cost Sheet"
                        style={{ width: "100%", textAlign: "center" }}
                        data-bs-target="#embedForm"
                        className="btn_main_brochure"
                      >
                        {" "}
                        <i className="fa fa-tag fa-1x"></i> Floor Plan
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-md-4">
                <br />
              </div>
            </div>

            <section>
              <div className="container">
                <div className="row">
                  <div className="col-md-12">
                    <p>
                      <b>
                        <Link href="/" title="Purva Park Royale">
                          Purva Park Royale
                        </Link>
                      </b>{" "}
                      is not just an apartment project. It is a place where
                      people can live comfortably, peacefully, and happily. The
                      project is planned in a way that daily life becomes easy
                      and enjoyable for everyone. The amenities at{" "}
                      <b>
                        <Link
                          href="/"
                          title="Purva Park Royale Kanakapura Road"
                        >
                          Purva Park Royale Kanakapura Road
                        </Link>
                      </b>{" "}
                      are designed to support modern living while also keeping
                      nature, health, and safety in mind.
                    </p>

                    <p>
                      Purva Park Royale is developed by{" "}
                      <b>
                        <a
                          href="https://www.puravankara.com/"
                          title="Puravankara Limited"
                          target="_blank"
                          rel="nofollow"
                        >
                          Puravankara Limited
                        </a>
                      </b>{" "}
                      , a trusted real estate brand in India. Puravankara Limited
                      is known for building quality homes with good planning,
                      strong construction, and modern living features.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div>
                <div>
                  <div>
                    <div
                      className="amenities_would_love"
                      style={{ margin: "0px !important" }}
                    >
                      <div>
                        <ul>
                          <li>
                            <img
                              src="/images/amenities/kids-play-area.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Kids Play Area"
                            />
                            <span> Kids Play Area </span>
                          </li>
                          <li>
                            <img
                              src="/images/amenities/sport-facility.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Sports Facility"
                            />
                            <span> Sports Facility</span>
                          </li>
                          <li>
                            <img
                              src="/images/amenities/swimming-pool.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Swimming Pool"
                            />
                            <span> Swimming Pool</span>
                          </li>
                          <li>
                            <img
                              src="/images/amenities/maintenance-staff.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Maintenance Staff"
                            />
                            <span> Maintenance Staff</span>
                          </li>
                          <li>
                            <img
                              src="/images/amenities/waste_disposal.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Waste Disposal"
                            />
                            <span> Waste Disposal</span>
                          </li>
                          <li>
                            <img
                              src="/images/amenities/parking.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Car Parking"
                            />
                            <span> Car Parking</span>
                          </li>
                          <li>
                            <img
                              src="/images/amenities/power_back_up.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Power Back-up"
                            />
                            <span> Power Back-up</span>
                          </li>
                          <li>
                            <img
                              src="/images/amenities/water_storage.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Water Storage"
                            />
                            <span> Water Storage </span>
                          </li>
                          <li>
                            <img
                              src="/images/amenities/lift.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Lifts"
                            />
                            <span> Lifts </span>
                          </li>
                          <li>
                            <img
                              src="/images/amenities/wifi.svg"
                              className="img-fluid"
                              loading="lazy"
                              alt="Wi-fi connectivity"
                            />
                            <span> Wi-fi connectivity </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <p>
              The Purva Park Royale is located on Kanakapura Road,{" "}
              <b>
                <a
                  href="https://maps.app.goo.gl/oxEUMpSsLdg4Ufzo7"
                  title="South Bangalore"
                  target="_blank"
                  rel="nofollow"
                >
                  South Bangalore
                </a>
              </b>{" "}
              , a fast-growing residential corridor with{" "}
              <a
                href="https://www.bmrc.co.in/"
                title="Metro"
                target="_blank"
                rel="nofollow"
              >
                Metro
              </a>{" "}
              connectivity and smooth road access. Kanakapura Road is becoming a
              popular choice due to its planned development, improving
              infrastructure, and long-term growth potential.
            </p>

            <p>
              Today, people expect more than just four walls. They want open
              spaces, places to relax, areas to exercise, and safe zones for
              children and senior citizens.{" "}
              <b>
                <Link href="/" title="Purva Park Royale Bangalore">
                  Purva Park Royale Bangalore
                </Link>
              </b>{" "}
              understands these needs very well. That is why the project offers
              more than 45 indoor and outdoor amenities for residents of all age
              groups.
            </p>

            <p>
              Each amenity is carefully planned. Nothing feels forced or
              unnecessary. The builder has focused on comfort and long-term
              value.
            </p>

            <h2>What Amenities Mean in Daily Life?</h2>

            <p>
              Amenities are the features that make everyday life better. They
              help people relax after work. They allow families to spend time
              together. They support health, fitness, and well-being. Good
              amenities also lessen the need to travel outside the community for
              basic needs or entertainment.
            </p>

            <p>
              At Purva Park Royale, amenities are not added just to increase the
              count. They are useful spaces that residents can actually use every
              day. Whether it is a morning walk, an evening swim, or a quiet
              place to sit, everything is available inside the project.
            </p>

            <h2>Swimming Pools for Relaxation and Fitness</h2>

            <p>
              One of the main attractions of Purva Park Royale is the two
              swimming pools. The project has:
            </p>
            <ul>
              <li>One large outdoor swimming pool</li>
              <li>One heated indoor swimming pool</li>
            </ul>

            <p>
              The outdoor pool is perfect for families, children, and leisure
              swimming. The indoor heated pool can be used throughout the year,
              even during cold or rainy weather. This gives residents the freedom
              to swim anytime they want. Swimming is not only fun but also good
              for health. It improves fitness and reduces stress. Having pools
              inside the community makes it easy for residents to include
              swimming in their daily routine.
            </p>

            <h2>Fitness Spaces for a Healthy Life</h2>

            <p>
              Health is very important in today&apos;s busy lifestyle. Purva Park
              Royale provides many fitness options so that residents can stay
              active without pressure.
            </p>

            <ul>
              <li>
                A fully furnished gymnasium is part of the project. The gym has
                free weights, contemporary equipment, and a stretching area. The
                gym is comfortable for people of all fitness levels.
              </li>
              <li>
                Additionally, there is a pavilion specifically for yoga. This
                area is serene and tranquil. It is perfect for breathing
                exercises, yoga, and meditation. Regular yoga practice enhances
                mental and physical well-being.
              </li>
              <li>
                For people who enjoy outdoor activities, there are:
                <ul>
                  <li>Jogging tracks</li>
                  <li>Walking paths</li>
                  <li>Cycling areas</li>
                  <li>Outdoor exercise decks</li>
                </ul>
              </li>
            </ul>

            <p>
              These facilities encourage residents to move more and stay fit in a
              natural environment.
            </p>

            <h2>Safe and Secure Living Environment</h2>

            <p>
              Safety is a basic need for every family. Purva Park Royale takes
              safety seriously and provides strong security features. The project
              includes:
            </p>

            <ul>
              <li>24/7 CCTV monitoring</li>
              <li>Trained security personnel</li>
              <li>Video door phone systems</li>
              <li>Well-lit common areas</li>
            </ul>

            <p>
              Cameras are placed in important locations to monitor movement.
              Security staff are available day and night. Video door phones allow
              residents to see visitors before opening the door. These features
              together create a safe and secure environment for all residents.
            </p>

            <h2>Amenities for Children</h2>

            <p>
              Children need safe places to play and learn. Purva Park Royale
              offers several amenities specially designed for kids. The project
              includes a kids&apos; activity zone where children can play freely.
              There are outdoor play areas with safe equipment. These spaces help
              children stay active and make friends.
            </p>

            <p>There are also indoor areas such as:</p>
            <ul>
              <li>Indoor games room</li>
              <li>Board games area</li>
            </ul>

            <p>
              These spaces are useful during evenings or rainy days. They help
              children enjoy games without spending too much time on screens.
            </p>

            <h2>Nature and Green Spaces</h2>

            <p>
              One of the biggest strengths of Purva Park Royale is its
              connection to nature. The project has many green spaces that create
              a calm and fresh atmosphere. Some of the nature-based amenities
              include:
            </p>
            <ul>
              <li>Herb and spice garden</li>
              <li>Medicinal plant garden</li>
              <li>Mini woodland</li>
              <li>Nature walkway</li>
              <li>Zen garden</li>
            </ul>

            <p>
              These areas allow residents to enjoy greenery every day. Walking
              through these spaces helps reduce stress and improve mood.
            </p>

            <p>There are also relaxing spots such as:</p>
            <ul>
              <li>Hammock garden</li>
              <li>Serenity lounge</li>
              <li>Sunlit meadow</li>
            </ul>

            <p>
              These places are perfect for reading, resting, or spending quiet
              time.
            </p>

            <h2>Beautiful Outdoor Features</h2>

            <p>
              Purva Park Royale also includes visually attractive outdoor
              features that add beauty to the community. These include:
            </p>
            <ul>
              <li>Koi pond</li>
              <li>Water court with sculpture</li>
              <li>Snapshot nook</li>
            </ul>

            <p>
              These spaces make the project look elegant and peaceful. They also
              become favorite spots for photos and casual walks.
            </p>

            <h2>Spaces for Social Life and Outdoor Fun</h2>

            <p>
              Life is better when people connect with others.{" "}
              <b>
                <Link href="/" title="Purva Park Royale South Bangalore">
                  Purva Park Royale South Bangalore
                </Link>
              </b>{" "}
              offers many outdoor spaces where residents can meet, relax, and
              enjoy time together. Some of these spaces include:
            </p>
            <ul>
              <li>Hangout areas</li>
              <li>Picnic lawn with tents</li>
              <li>Camping ground</li>
            </ul>

            <p>
              Families can enjoy small picnics. Children can explore outdoor
              spaces. Neighbors can get to know each other naturally. These
              spaces help build a friendly community feeling.
            </p>

            <h2>Sports Amenities</h2>

            <p>
              For people who enjoy sports, Purva Park Royale offers many options.
              The project includes:
            </p>
            <ul>
              <li>Basketball court</li>
              <li>Tennis court</li>
              <li>Tennis practice wall</li>
              <li>Multi-purpose sports court</li>
            </ul>

            <p>
              There are also outdoor fitness and training areas, such as:
            </p>
            <ul>
              <li>Outdoor CrossFit court</li>
              <li>Athlete practice area</li>
              <li>Monkey bars</li>
            </ul>

            <p>
              These amenities encourage physical activity and support an active
              lifestyle for all age groups.
            </p>

            <h2>Indoor and Lifestyle Amenities</h2>

            <p>
              Purva Park Royale also focuses on indoor comfort and leisure. Some
              of the indoor lifestyle amenities include:
            </p>
            <ul>
              <li>Zumba rooms</li>
              <li>Dance and music rooms</li>
              <li>Billiards and games room</li>
              <li>Table tennis</li>
            </ul>

            <p>The project also has:</p>
            <ul>
              <li>Cafe</li>
              <li>Food court</li>
            </ul>

            <p>
              These areas provide casual spaces for meeting friends and enjoying
              light meals without leaving the community.
            </p>

            <h2>Relaxation and Wellness Facilities</h2>

            <p>
              It becomes crucial to unwind after a long day. Purva Park Royale
              provides inhabitants with relaxing wellness amenities. Among them
              are:
            </p>
            <ul>
              <li>Jacuzzi</li>
              <li>Sauna</li>
              <li>Spa amenities</li>
            </ul>

            <p>
              These facilities lessen stress and offer a resort-like atmosphere.
            </p>

            <h2>Pet-Friendly Living</h2>

            <p>
              Purva Park Royale welcomes pets and provides special amenities for
              them. The project includes:
            </p>
            <ul>
              <li>Pet park</li>
              <li>Pet corner</li>
              <li>Pet washing area</li>
            </ul>

            <p>
              These features make sure that pets are comfortable and cared for,
              while also maintaining cleanliness and safety.
            </p>

            <h2>Recreational Zone</h2>

            <p>
              The recreational zone at Purva Park Royale is designed for comfort
              and well-being. It includes features such as:
            </p>
            <ul>
              <li>Outdoor co-working spaces</li>
              <li>Working garden pods</li>
              <li>Musical garden</li>
              <li>Feng shui parks</li>
            </ul>

            <p>
              These spaces support creativity, focus, and mental peace. There are
              also areas for senior citizens, such as:
            </p>
            <ul>
              <li>Senior Citizen Plaza</li>
              <li>Seating areas with shade</li>
            </ul>

            <p>
              These features ensure that older residents feel comfortable and
              included.
            </p>

            <h2>Fitness Zone with Many Options</h2>

            <p>
              The fitness zone offers many ways to stay healthy. Facilities
              include:
            </p>
            <ul>
              <li>Indoor and outdoor gyms</li>
              <li>Jogging tracks</li>
              <li>Nature trails</li>
              <li>Rock climbing wall</li>
              <li>Yoga rooms</li>
              <li>Indoor badminton court</li>
              <li>Squash court</li>
            </ul>

            <p>
              Residents can choose activities based on their comfort and
              interest.
            </p>

            <h2>The Grand Clubhouse at Purva Park Royale</h2>

            <p>
              The clubhouse is the heart of the community. It spreads across
              75,000 sq. ft. and has G+2 floors. Inside the clubhouse, residents
              will find:
            </p>
            <ul>
              <li>Banquet hall</li>
              <li>Party hall</li>
              <li>Meeting rooms</li>
              <li>Co-working spaces</li>
              <li>Gym</li>
              <li>Salon</li>
              <li>Supermarket</li>
              <li>Mini theatre</li>
              <li>Indoor swimming pool</li>
              <li>Guest rooms</li>
            </ul>

            <p>
              Children also have special indoor spaces inside the clubhouse.
            </p>

            <h2>Terrace Amenities</h2>

            <p>The clubhouse terrace includes:</p>
            <ul>
              <li>Terrace yoga</li>
              <li>Rooftop gym</li>
              <li>Hanging cabanas</li>
              <li>Sunset deck</li>
              <li>Reading lawn</li>
              <li>Camping tents</li>
            </ul>

            <p>These spaces offer fresh air and beautiful views.</p>

            <h2>Eco-Friendly and Sustainable Features</h2>

            <p>
              Living sustainably is encouraged at Purva Park Royale. The project
              consists of:
            </p>
            <ul>
              <li>Rainwater collection</li>
              <li>Rain gardens</li>
              <li>Systems for treating water</li>
              <li>Manure production and composting</li>
            </ul>

            <p>
              These characteristics contribute to environmental protection and
              water conservation.
            </p>

            <h2>Inclusive Design for Everyone</h2>

            <p>The project is planned to be inclusive. Features include:</p>
            <ul>
              <li>Ramps</li>
              <li>Tactile tiles</li>
              <li>Railings</li>
              <li>Proper lighting</li>
            </ul>

            <p>
              These amenities help senior citizens and people with special needs
              move easily.
            </p>

            <h2>Premium Amenity-Facing Homes</h2>

            <p>Some apartments face premium amenities such as:</p>
            <ul>
              <li>Swimming pools</li>
              <li>Landscaped gardens</li>
            </ul>

            <p>
              These homes offer better views and a pleasant living experience.
              They are available at an additional cost.
            </p>

            <h2>Feedback from Buyers</h2>

            <p>
              Early buyers have shared positive reviews about the amenities.
              They enjoy the planning, variety, and modern design. The project
              has obtained a 4.8 out of 5 rating for its amenities. Purva Park
              Royale offers more than just apartments. It offers a complete
              lifestyle. The amenities support health, comfort, safety, and
              happiness. Every space is created with care. This makes Purva Park
              Royale a good choice for families, professionals, senior citizens,
              and pet owners.
            </p>

            <section className="aboutproject" id="faqs-purva-amenities">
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
                      Frequently Asked Questions – Amenities
                    </h2>
                  </div>
                </div>

                <div className="row mobcolcontent_tab">
                  <div className="col-md-12">
                    <div
                      className="accordion"
                      id="accordionPurvaAmenities"
                    >
                      <div className="accordion-item">
                        <h2 className="accordion-header" id="amenityOne">
                          <button
                            className="accordion-button"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#amenityColOne"
                            aria-expanded="true"
                          >
                            Are the amenities suitable for people who work long
                            hours?
                          </button>
                        </h2>
                        <div
                          id="amenityColOne"
                          className="accordion-collapse collapse show"
                          data-bs-parent="#accordionPurvaAmenities"
                        >
                          <div className="accordion-body">
                            Yes. Many amenities like walking tracks, gyms, indoor
                            games, and relaxation areas are open throughout the
                            day. This allows residents to use them early in the
                            morning or late in the evening as per their schedule.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="amenityTwo">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#amenityColTwo"
                          >
                            Can senior citizens comfortably use the amenities in
                            this project?
                          </button>
                        </h2>
                        <div
                          id="amenityColTwo"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaAmenities"
                        >
                          <div className="accordion-body">
                            Yes. The project has ramps, seating areas, proper
                            lighting, and calm zones that are easy and safe for
                            senior citizens to use.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="amenityThree">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#amenityColThree"
                          >
                            Are there quiet spaces for reading or spending time
                            alone?
                          </button>
                        </h2>
                        <div
                          id="amenityColThree"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaAmenities"
                        >
                          <div className="accordion-body">
                            Yes. There are gardens, reading lawns, serenity
                            lounges, and peaceful outdoor spaces where residents
                            can relax quietly.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="amenityFour">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#amenityColFour"
                          >
                            Does the project have amenities that support
                            work-from-home needs?
                          </button>
                        </h2>
                        <div
                          id="amenityColFour"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaAmenities"
                        >
                          <div className="accordion-body">
                            Yes. Outdoor co-working spaces, working garden pods,
                            and meeting rooms inside the clubhouse support
                            work-from-home and remote working needs.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="amenityFive">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#amenityColFive"
                          >
                            Are the amenities usable in all seasons?
                          </button>
                        </h2>
                        <div
                          id="amenityColFive"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaAmenities"
                        >
                          <div className="accordion-body">
                            Yes. The project has both indoor and outdoor
                            amenities, including an indoor heated swimming pool,
                            indoor sports courts, and indoor games rooms, which
                            can be used in any season.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="amenitySix">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#amenityColSix"
                          >
                            Are there spaces for community events and
                            celebrations?
                          </button>
                        </h2>
                        <div
                          id="amenityColSix"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaAmenities"
                        >
                          <div className="accordion-body">
                            Yes. The project has party halls, banquet halls,
                            party lawns, and event spaces where residents can
                            celebrate festivals and family occasions.
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2 className="accordion-header" id="amenitySeven">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#amenityColSeven"
                          >
                            Will children have enough safe space to play every
                            day?
                          </button>
                        </h2>
                        <div
                          id="amenityColSeven"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionPurvaAmenities"
                        >
                          <div className="accordion-body">
                            Yes. There are multiple kids&apos; play areas,
                            activity zones, skating areas, and indoor play spaces
                            designed for safety and daily use.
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
