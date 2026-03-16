import Link from "next/link";

export const metadata = {
  title: "www.purvaparksroyale.info Site Map",
  description:
    "Complete HTML sitemap for Purva Park Royale website listing all pages including location, master plan, floor plan, price, amenities, specifications, gallery, contact, and more.",
};

export default function SitemapPage() {
  return (
    <div>
      <div id="top" style={{ backgroundColor: "#b1d1e8", fontSize: "16px", paddingBottom: "40px" }}>
        <nav style={{ fontSize: "24px", margin: "0px 30px 0px", borderBottomLeftRadius: "6px", borderBottomRightRadius: "6px", backgroundColor: "#f3f3f3", color: "#666", boxShadow: "0 10px 20px -12px rgba(0, 0, 0, 0.42), 0 3px 20px 0px rgba(0, 0, 0, 0.12), 0 8px 10px -5px rgba(0, 0, 0, 0.2)", padding: "10px 0", textAlign: "center", zIndex: 1 }}>
          www.purvaparksroyale.info HTML Site Map
        </nav>
        <h3 style={{ margin: "auto", padding: "10px", maxWidth: "600px", color: "#666" }}>
          <span style={{ float: "right" }}>
            Last updated: 2026, February 6<br />
            Total pages: 42
          </span>
          <a href="https://www.purvaparksroyale.info">www.purvaparksroyale.info Homepage</a>
        </h3>
      </div>

      <div id="cont" style={{ position: "relative", borderRadius: "6px", boxShadow: "0 16px 24px 2px rgba(0, 0, 0, 0.14), 0 6px 30px 5px rgba(0, 0, 0, 0.12), 0 8px 10px -5px rgba(0, 0, 0, 0.2)", background: "#f3f3f3", margin: "-20px 30px 0px 30px", padding: "20px" }}>
        <ul className="level-0" style={{ margin: "0px", padding: "0px", listStyle: "none" }}>
          <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
            / <span className="lcount" style={{ padding: "0px 10px" }}>3 pages</span>
          </li>
          <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
            <Link href="/" title="Purva Park Royale | Brochure | Price | Reviews | Kanakapura Road | Bangalore | New Launch | Location">
              Purva Park Royale | Brochure | Price | Reviews | Kanakapura Road | Bangalore | New Launch | Location
            </Link>
          </li>
          <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
            <Link href="/privacy-policy" title="Purva Park Royale | Privacy Policy">
              Purva Park Royale | Privacy Policy
            </Link>
          </li>
          <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
            <Link href="/disclaimer" title="Purva Park Royale | Disclaimer">
              Purva Park Royale | Disclaimer
            </Link>
          </li>

          <li>
            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                amenities/ <span className="lcount" style={{ padding: "0px 10px" }}>1 pages</span>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <Link href="/amenities/" title="Purva Park Royale | Amenities | Club House | Swimming Pool | Indoor & Outdoor Amenities">
                  Purva Park Royale | Amenities | Club House | Swimming Pool | Indoor &amp; Outdoor Amenities
                </Link>
              </li>
            </ul>

            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                construction-status/ <span className="lcount" style={{ padding: "0px 10px" }}>8 pages</span>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/construction-status/pre-launch.html" title="Purva Park Royale Pre-Launch | Early Booking, Price & Offers">Purva Park Royale Pre-Launch | Early Booking, Price &amp; Offers</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/construction-status/possession-date.html" title="Purva Park Royale Possession Date | Ready Timeline & Handover Updates">Purva Park Royale Possession Date | Ready Timeline &amp; Handover Updates</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/construction-status/" title="Purva Park Royale | Construction Status | Launch | Possesion | Completion">Purva Park Royale | Construction Status | Launch | Possesion | Completion</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/construction-status/project-status.html" title="Purva Park Royale Project Status | Construction Updates & Timeline">Purva Park Royale Project Status | Construction Updates &amp; Timeline</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/construction-status/new-launch.html" title="Purva Park Royale New Launch | Price, Floor Plans & Offers">Purva Park Royale New Launch | Price, Floor Plans &amp; Offers</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/construction-status/launch-date.html" title="Purva Park Royale Launch Date | Booking & Project Details">Purva Park Royale Launch Date | Booking &amp; Project Details</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/construction-status/completion-date.html" title="Purva Park Royale Completion Date | Possession & Construction Updates">Purva Park Royale Completion Date | Possession &amp; Construction Updates</a>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/construction-status/latest-photos.html" title="Purva Park Royale Latest Photos | Interiors, Exteriors & Amenities">Purva Park Royale Latest Photos | Interiors, Exteriors &amp; Amenities</a>
              </li>
            </ul>

            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                contact/ <span className="lcount" style={{ padding: "0px 10px" }}>1 pages</span>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <Link href="/contact/" title="Purva Park Royale Contact | Sarjapur Road Office & Booking Info 2025">Purva Park Royale Contact | Sarjapur Road Office &amp; Booking Info 2025</Link>
              </li>
            </ul>

            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                floor-plan/ <span className="lcount" style={{ padding: "0px 10px" }}>1 pages</span>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <Link href="/floor-plan/" title="Purva Park Royale | Floor Plan | 1, 2 & 3 BHK Floor Plan | Layout Plan">Purva Park Royale | Floor Plan | 1, 2 &amp; 3 BHK Floor Plan | Layout Plan</Link>
              </li>
            </ul>

            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                gallery/ <span className="lcount" style={{ padding: "0px 10px" }}>3 pages</span>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <Link href="/gallery/" title="Purva Park Royale Gallery 2025 | Virtual 360 Tour | HD Photos">Purva Park Royale Gallery 2025 | Virtual 360&deg; Tour | HD Photos</Link>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/gallery/photos.html" title="Purva Park Royale Photos | Gallery, Amenities & Interiors">Purva Park Royale Photos | Gallery, Amenities &amp; Interiors</a>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/gallery/video.html" title="Purva Park Royale Video | Walkthrough, Amenities & Location">Purva Park Royale Video | Walkthrough, Amenities &amp; Location</a>
              </li>
            </ul>

            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                location/ <span className="lcount" style={{ padding: "0px 10px" }}>12 pages</span>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <Link href="/location/" title="Purva Park Royale Location | Kanakapura Road Bangalore">Purva Park Royale Location | Kanakapura Road Bangalore</Link>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/connectivity.html" title="Purva Park Royale Connectivity | Metro, Road Access & Nearby Hubs">Purva Park Royale Connectivity | Metro, Road Access &amp; Nearby Hubs</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/metro.html" title="Purva Park Royale Metro Connectivity | Nearest Metro Station">Purva Park Royale Metro Connectivity | Nearest Metro Station</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/airport.html" title="Purva Park Royale Airport | Location, Amenities & Investment Benefits">Purva Park Royale Airport | Location, Amenities &amp; Investment Benefits</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/map.html" title="Purva Park Royale Map | Location, Layout & Nearby Landmarks">Purva Park Royale Map | Location, Layout &amp; Nearby Landmarks</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/key-distance-of-purva-park-royale.html" title="Key Distances of Purva Park Royale | Metro, IT Hubs & Essentials">Key Distances of Purva Park Royale | Metro, IT Hubs &amp; Essentials</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/advantages.html" title="Purva Park Royale advantages | Metro, Road Access & Nearby Hubs">Purva Park Royale advantages | Metro, Road Access &amp; Nearby Hubs</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/malls-near-purva-park-royale.html" title="Malls Near Purva Park Royale| Shopping Malls, Multiplexes & Retail Hubs">Malls Near Purva Park Royale| Shopping Malls, Multiplexes &amp; Retail Hubs</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/hospitals-near-purva-park-royale.html" title="Hospitals Near Purva Park Royale | Top Medical Centers in Bangalore">Hospitals Near Purva Park Royale | Top Medical Centers in Bangalore</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/schools-near-purva-park-royale.html" title="Schools Near Purva Park Royale| Shopping schools, Multiplexes & Retail Hubs">Schools Near Purva Park Royale| Shopping schools, Multiplexes &amp; Retail Hubs</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/nearby-landmarks.html" title="Purva Park Royale Nearby Landmarks | Schools, Malls & Hospitals">Purva Park Royale Nearby Landmarks | Schools, Malls &amp; Hospitals</a>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/location/directions-to-purva-park-royale.html" title="Directions to Purva Park Royale | Kanakapura Road, Bangalore">Directions to Purva Park Royale | Kanakapura Road, Bangalore</a>
              </li>
            </ul>

            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                master-plan/ <span className="lcount" style={{ padding: "0px 10px" }}>3 pages</span>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <Link href="/master-plan/" title="Purva Park Royale | Master Plan | Club House | Model Flat | Tower Plan">Purva Park Royale | Master Plan | Club House | Model Flat | Tower Plan</Link>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/master-plan/apartments.html" title="Purva Park Royale Apartments | 2, 3 & 4 BHK Homes in Bangalore">Purva Park Royale Apartments | 2, 3 &amp; 4 BHK Homes in Bangalore</a>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/master-plan/model-apartment.html" title="Purva Park Royale Model Apartments | Layouts & Features">Purva Park Royale Model Apartments | Layouts &amp; Features</a>
              </li>
            </ul>

            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                price/ <span className="lcount" style={{ padding: "0px 10px" }}>8 pages</span>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <Link href="/price/" title="Purva Park Royale | Price | Cost Sheet | Payment Plan | Offers | Discounts">Purva Park Royale | Price | Cost Sheet | Payment Plan | Offers | Discounts</Link>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/price/pre-launch-price.html" title="Purva Park Royale Pre-Launch Price | Early Booking Benefits">Purva Park Royale Pre-Launch Price | Early Booking Benefits</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/price/launch-price.html" title="Purva Park Royale Launch Price | Offers, Cost & Payment Plan">Purva Park Royale Launch Price | Offers, Cost &amp; Payment Plan</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/price/cost-sheet.html" title="Purva Park Royale Cost Sheet | Schools, Malls & Hospitals">Purva Park Royale Cost Sheet | Schools, Malls &amp; Hospitals</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/price/payment-plan.html" title="Purva Park Royale Payment Plan | Price Breakup & Offers">Purva Park Royale Payment Plan | Price Breakup &amp; Offers</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/price/offers.html" title="Purva Park Royale Offers | Latest Deals, Discounts & Benefits">Purva Park Royale Offers | Latest Deals, Discounts &amp; Benefits</a>
              </li>
              <li className="lpage" style={{ borderBottom: "#ddd 1px solid", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/price/maintenance-charge.html" title="Purva Park Royale Maintenance Charges | Monthly Cost Details">Purva Park Royale Maintenance Charges | Monthly Cost Details</a>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <a href="https://www.purvaparksroyale.info/price/price-list.html" title="Purva Park Royale Price List | Configuration & Price Breakup">Purva Park Royale Price List | Configuration &amp; Price Breakup</a>
              </li>
            </ul>

            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                rera/ <span className="lcount" style={{ padding: "0px 10px" }}>1 pages</span>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <Link href="/rera/" title="Purva Park Royale | Rera | Approvals | BBMP | Bank Loan">Purva Park Royale | Rera | Approvals | BBMP | Bank Loan</Link>
              </li>
            </ul>

            <ul className="level-1" style={{ marginLeft: "20px", padding: "0px", listStyle: "none" }}>
              <li className="lhead" style={{ background: "#ddd", padding: "10px", margin: "10px 0px" }}>
                specifications/ <span className="lcount" style={{ padding: "0px 10px" }}>1 pages</span>
              </li>
              <li className="lpage last-page" style={{ border: "none", padding: "5px" }}>
                <Link href="/specifications/" title="Purva Park Royale Building Specifications | Facilities | Materials">Purva Park Royale Building Specifications | Facilities | Materials</Link>
              </li>
            </ul>
          </li>
        </ul>
      </div>

      <div id="footer" style={{ padding: "10px", textAlign: "center" }}>
        Page created with <a target="_blank" href="https://www.xml-sitemaps.com" rel="noopener noreferrer">Google XML sitemap and html sitemaps generator</a> | Copyright &copy; 2005-2026 XML-Sitemaps.com
      </div>
    </div>
  );
}
